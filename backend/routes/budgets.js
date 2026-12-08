const router = require('express').Router();
const mongoose = require('mongoose');
const Budget = require('../models/Budget');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
router.use(auth);

// Monthly budgets with how much has been spent this month
router.get('/', async (req, res) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const [budgets, spent] = await Promise.all([
    Budget.find({ user: req.userId }).sort({ category: 1 }),
    Transaction.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(req.userId), type: 'expense', date: { $gte: start } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
    ]),
  ]);
  const spentMap = Object.fromEntries(spent.map((s) => [s._id, s.total]));
  res.json(budgets.map((b) => ({ _id: b._id, category: b.category, limit: b.limit, spent: spentMap[b.category] || 0 })));
});

router.put('/', async (req, res) => {
  const { category, limit } = req.body;
  if (!category || !(Number(limit) >= 0)) return res.status(400).json({ message: 'Pick a category and enter a limit.' });
  const b = await Budget.findOneAndUpdate({ user: req.userId, category }, { limit: Number(limit) }, { upsert: true, new: true });
  res.json(b);
});

router.delete('/:id', async (req, res) => {
  await Budget.findOneAndDelete({ _id: req.params.id, user: req.userId });
  res.json({ ok: true });
});

module.exports = router;
