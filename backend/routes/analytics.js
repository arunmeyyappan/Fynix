const router = require('express').Router();
const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
router.use(auth);

const match = (req) => {
  const m = { user: new mongoose.Types.ObjectId(req.userId) };
  const { from, to } = req.query;
  if (from || to) m.date = { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(to) }) };
  return m;
};

// Income, expense, balance and savings rate for a range
router.get('/summary', async (req, res) => {
  const rows = await Transaction.aggregate([{ $match: match(req) }, { $group: { _id: '$type', total: { $sum: '$amount' }, count: { $sum: 1 } } }]);
  const get = (t) => rows.find((r) => r._id === t) || { total: 0, count: 0 };
  const income = get('income').total, expense = get('expense').total;
  res.json({ income, expense, balance: income - expense, savingsRate: income ? Math.round(((income - expense) / income) * 100) : 0, count: get('income').count + get('expense').count });
});

// Income vs expense over time. granularity: day | week | month | year
router.get('/trend', async (req, res) => {
  const unit = ['day', 'week', 'month', 'year'].includes(req.query.granularity) ? req.query.granularity : 'day';
  const rows = await Transaction.aggregate([
    { $match: match(req) },
    { $group: { _id: { d: { $dateTrunc: { date: '$date', unit, startOfWeek: 'monday' } }, t: '$type' }, total: { $sum: '$amount' } } },
    { $sort: { '_id.d': 1 } },
  ]);
  const map = new Map();
  rows.forEach((r) => {
    const k = r._id.d.toISOString();
    if (!map.has(k)) map.set(k, { date: k, income: 0, expense: 0 });
    map.get(k)[r._id.t] = r.total;
  });
  res.json([...map.values()]);
});

// Spending (or income) by category
router.get('/categories', async (req, res) => {
  const m = { ...match(req), type: req.query.type === 'income' ? 'income' : 'expense' };
  const rows = await Transaction.aggregate([
    { $match: m },
    { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);
  const sum = rows.reduce((s, r) => s + r.total, 0) || 1;
  res.json(rows.map((r) => ({ category: r._id, total: r.total, count: r.count, share: Math.round((r.total / sum) * 100) })));
});

module.exports = router;
