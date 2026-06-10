const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    item: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Item',
      required: true,
    },
    claimantName: {
      type: String,
      required: [true, 'Your name is required'],
      trim: true,
    },
    claimantEmail: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
    },
    claimantPhone: {
      type: String,
      required: [true, 'Phone is required'],
    },
    proofDescription: {
      type: String,
      required: [true, 'Please describe how you can prove ownership'],
      trim: true,
      maxlength: [500, 'Proof description cannot exceed 500 characters'],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Claim', claimSchema);
