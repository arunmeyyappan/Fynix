const router = require('express').Router();
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
router.use(auth);

const clean = (b) => ({ type: b.type, amount: Number(b.amount), category: b.category, note: b.note, method: b.method, date: b.date });

router.get('/', async (req, res) => {
  const { type, category, from, to, q, page = 1, limit = 30 } = req.query;
  const f = { user: req.userId };
  if (type) f.type = type;
  if (category) f.category = category;
  if (from || to) f.date = { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(to) }) };
  if (q) f.note = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  const lim = Math.min(Number(limit) || 30, 500);
  const [items, total] = await Promise.all([
    Transaction.find(f).sort({ date: -1, _id: -1 }).skip((Number(page) - 1) * lim).limit(lim),
    Transaction.countDocuments(f),
  ]);
  res.json({ items, total, pages: Math.ceil(total / lim) });
});

router.post('/', async (req, res) => {
  try { res.status(201).json(await Transaction.create({ ...clean(req.body), user: req.userId })); }
  catch { res.status(400).json({ message: 'Check the amount, category and date.' }); }
});

router.put('/:id', async (req, res) => {
  try {
    const t = await Transaction.findOneAndUpdate({ _id: req.params.id, user: req.userId }, clean(req.body), { new: true, runValidators: true });
    t ? res.json(t) : res.status(404).json({ message: 'Transaction not found.' });
  } catch { res.status(400).json({ message: 'Check the amount, category and date.' }); }
});

router.delete('/:id', async (req, res) => {
  const t = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.userId });
  t ? res.json({ ok: true }) : res.status(404).json({ message: 'Transaction not found.' });
});

module.exports = router;
