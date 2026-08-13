const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // Order Identification
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },

  // Customer Information
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  customerName: String,
  customerPhone: String,
  customerEmail: String,

  // Order Type
  orderType: {
    type: String,
    enum: ['online', 'pos', 'prescription'],
    required: true,
    default: 'online'
  },

  // Order Items
  items: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    productName: String,
    productNameAr: String,
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true
    },
    discount: {
      type: Number,
      default: 0
    },
    tax: {
      type: Number,
      default: 0
    },
    subtotal: {
      type: Number,
      required: true
    },
    batchNumber: String,
    expiryDate: Date
  }],

  // Pricing
  subtotal: {
    type: Number,
    required: true
  },
  discount: {
    type: Number,
    default: 0
  },
  discountCode: String,
  tax: {
    type: Number,
    default: 0
  },
  shippingFee: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    required: true
  },

  // Payment
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'wallet', 'online', 'installments'],
    required: true,
    default: 'cash'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  },
  paymentDetails: {
    transactionId: String,
    cardLast4: String,
    walletProvider: String
  },

  // Delivery (for online orders)
  deliveryAddress: {
    street: String,
    city: String,
    district: String,
    buildingNumber: String,
    apartmentNumber: String,
    floor: String,
    notes: String,
    location: {
      type: {
        type: String,
        enum: ['Point']
      },
      coordinates: [Number]
    }
  },
  deliveryMethod: {
    type: String,
    enum: ['delivery', 'pickup'],
    default: 'delivery'
  },
  deliveryStatus: {
    type: String,
    enum: ['pending', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'pending'
  },
  deliveryNotes: String,
  deliveredAt: Date,

  // Prescription (if applicable)
  prescription: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Prescription'
  },
  requiresPharmacistReview: {
    type: Boolean,
    default: false
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewNotes: String,
  reviewedAt: Date,

  // POS specific
  cashier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  invoice: {
    number: String,
    issuedAt: Date,
    pdfUrl: String
  },

  // Status & Tracking
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'],
    default: 'pending'
  },
  cancellationReason: String,
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  cancelledAt: Date,

  // Audit
  source: {
    type: String,
    enum: ['web', 'mobile', 'pos', 'api'],
    default: 'web'
  },
  ip: String,
  userAgent: String
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ orderType: 1, createdAt: -1 });

// Generate order number before saving
orderSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await this.constructor.countDocuments();
    const date = new Date();
    const year = date.getFullYear().toString().substr(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const sequence = (count + 1).toString().padStart(6, '0');
    
    this.orderNumber = `ORD-${year}${month}${day}-${sequence}`;
  }
  next();
});

// Calculate totals before saving
orderSchema.pre('save', function(next) {
  if (!this.items || this.items.length === 0) {
    return next();
  }

  this.subtotal = this.items.reduce((sum, item) => sum + item.subtotal, 0);
  this.tax = this.items.reduce((sum, item) => sum + (item.tax || 0), 0);
  this.total = this.subtotal - this.discount + this.tax + this.shippingFee;

  next();
});

// Virtual for profit calculation
orderSchema.virtual('profit').get(function() {
  // This would need to fetch product cost prices
  // Implemented in controller/service layer
  return 0;
});

module.exports = mongoose.model('Order', orderSchema);
