const { Schema, model } = require('mongoose');
const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, select: false },
  googleId: { type: String, index: true, sparse: true },
  avatar: String,
  currency: { type: String, default: 'INR' },
}, { timestamps: true });
module.exports = model('User', userSchema);
