const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  amount: Number,
  files: [String],
  paymentIntentId: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Payment", PaymentSchema);
