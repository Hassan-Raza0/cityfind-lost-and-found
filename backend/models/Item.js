const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['lost', 'found'],
      required: [true, 'Item type (lost/found) is required'],
    },
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Electronics', 'Wallet & Cards', 'Keys', 'Clothing', 'Jewelry', 'Bags', 'Documents', 'Pets', 'Toys', 'Other'],
    },
    location: {
      area: { type: String, required: [true, 'Area/neighborhood is required'], trim: true },
      city: { type: String, required: [true, 'City is required'], trim: true },
      landmark: { type: String, trim: true },
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    contactName: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true,
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    contactPhone: {
      type: String,
      required: [true, 'Contact phone is required'],
      trim: true,
    },
    reward: {
      type: String,
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['active', 'resolved', 'expired'],
      default: 'active',
    },
    views: {
      type: Number,
      default: 0,
    },
    referenceId: {
      type: String,
      unique: true,
    },
  },
  { timestamps: true }
);

// Auto-generate referenceId before saving
itemSchema.pre('save', function (next) {
  if (!this.referenceId) {
    const prefix = this.type === 'lost' ? 'LOST' : 'FOUND';
    const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
    const year = new Date().getFullYear();
    this.referenceId = `${prefix}-${year}-${rand}`;
  }
  next();
});

// Text index for search
itemSchema.index({ title: 'text', description: 'text', 'location.area': 'text', 'location.city': 'text' });

module.exports = mongoose.model('Item', itemSchema);
