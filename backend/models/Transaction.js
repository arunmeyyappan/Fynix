const { Schema, model } = require('mongoose');
const txSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  amount: { type: Number, required: true, min: 0.01 },
  category: { type: String, required: true, trim: true },
  note: { type: String, trim: true, maxlength: 200 },
  method: { type: String, default: 'card' },
  date: { type: Date, required: true, default: Date.now },
}, { timestamps: true });
txSchema.index({ user: 1, date: -1 });
txSchema.index({ user: 1, type: 1, category: 1 });
module.exports = model('Transaction', txSchema);
