const express = require("express");
const router = express.Router();
const multer = require("multer");
const Stripe = require("stripe");
const Payment = require("../models/Payment");

const stripe = Stripe(process.env.STRIPE_SECRET);

// Multer setup for file uploads
const upload = multer({ dest: "uploads/" });

// POST /pay — submit payment with files
router.post("/pay", upload.array("files"), async (req, res) => {
  try {
    const amount = req.body.amount;

    // Create a Stripe PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // convert to cents
      currency: "usd",
    });

    // Save payment info to MongoDB
    const newPayment = await Payment.create({
      amount,
      files: req.files.map((f) => f.filename),
      paymentIntentId: paymentIntent.id,
    });

    res.status(200).json({ success: true, paymentIntent });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
