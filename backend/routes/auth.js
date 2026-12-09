const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const auth = require('../middleware/auth');

const google = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const sign = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, avatar: u.avatar, currency: u.currency });

router.post('/register', async (req, res) => {
  const { name, email, password, currency } = req.body;
  if (!name || !email || !password || password.length < 8)
    return res.status(400).json({ message: 'Enter a name, email and a password of 8+ characters.' });
  if (await User.findOne({ email: email.toLowerCase() }))
    return res.status(409).json({ message: 'That email already has an account. Try signing in.' });
  const user = await User.create({ name, email, currency: currency || 'INR', password: await bcrypt.hash(password, 12) });
  res.status(201).json({ token: sign(user), user: pub(user) });
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || '').toLowerCase() }).select('+password');
  if (!user || !user.password || !(await bcrypt.compare(req.body.password || '', user.password)))
    return res.status(401).json({ message: 'Email or password is incorrect.' });
  res.json({ token: sign(user), user: pub(user) });
});

router.post('/google', async (req, res) => {
  try {
    const ticket = await google.verifyIdToken({ idToken: req.body.credential, audience: process.env.GOOGLE_CLIENT_ID });
    const p = ticket.getPayload();
    let user = await User.findOne({ $or: [{ googleId: p.sub }, { email: p.email }] });
    if (!user) user = await User.create({ name: p.name, email: p.email, googleId: p.sub, avatar: p.picture, currency: /^[A-Z]{3}$/.test(req.body.currency || '') ? req.body.currency : 'USD' });
    else if (!user.googleId) { user.googleId = p.sub; user.avatar = user.avatar || p.picture; await user.save(); }
    res.json({ token: sign(user), user: pub(user) });
  } catch {
    res.status(401).json({ message: 'Google sign-in failed. Please try again.' });
  }
});

router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Account not found.' });
  res.json(pub(user));
});

router.patch('/me', auth, async (req, res) => {
  const { name, currency } = req.body;
  const user = await User.findByIdAndUpdate(req.userId, { ...(name && { name }), ...(currency && { currency }) }, { new: true });
  res.json(pub(user));
});

module.exports = router;
