const { Schema, model } = require('mongoose');
const budgetSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true },
  limit: { type: Number, required: true, min: 0 },
}, { timestamps: true });
budgetSchema.index({ user: 1, category: 1 }, { unique: true });
module.exports = model('Budget', budgetSchema);
