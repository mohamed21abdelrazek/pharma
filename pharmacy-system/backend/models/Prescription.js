const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  // Customer Information
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  customerPhone: {
    type: String,
    required: true
  },

  // Prescription Images
  images: [{
    url: {
      type: String,
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],

  // Notes from customer
  notes: String,

  // Status
  status: {
    type: String,
    enum: ['pending', 'under_review', 'approved', 'rejected', 'fulfilled', 'cancelled'],
    default: 'pending'
  },

  // Pharmacist Review
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewNotes: String,
  reviewDate: Date,
  rejectionReason: String,

  // Associated Order
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },

  // Medications (extracted by pharmacist)
  medications: [{
    productName: String,
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    quantity: Number,
    dosage: String,
    instructions: String
  }]
}, {
  timestamps: true
});

// Indexes
prescriptionSchema.index({ customer: 1, createdAt: -1 });
prescriptionSchema.index({ status: 1 });

module.exports = mongoose.model('Prescription', prescriptionSchema);
