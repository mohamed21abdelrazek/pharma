const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  // Basic Information
  nameAr: {
    type: String,
    required: [true, 'Product name in Arabic is required'],
    trim: true
  },
  nameEn: {
    type: String,
    required: [true, 'Product name in English is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  usage: {
    type: String,
    trim: true
  },

  // Classification
  category: {
    type: String,
    enum: [
      'OTC', // Over The Counter - لا يحتاج روشتة
      'prescription', // يحتاج روشتة
      'cosmetics', // مستحضرات تجميل
      'skincare', // عناية بالبشرة
      'supplements', // مكملات غذائية
      'baby_care', // رعاية أطفال
      'medical_devices', // أجهزة طبية
      'herbal', // منتجات عشبية
      'other'
    ],
    required: true
  },
  subcategory: {
    type: String,
    trim: true
  },

  // Pharmaceutical Details
  activeIngredient: {
    type: String,
    trim: true,
    index: true // للبحث بالمادة الفعالة
  },
  concentration: {
    type: String, // e.g., "500mg", "10ml"
    trim: true
  },
  form: {
    type: String,
    enum: ['tablet', 'capsule', 'syrup', 'injection', 'cream', 'ointment', 'drops', 'spray', 'gel', 'powder', 'other'],
    default: 'tablet'
  },
  manufacturer: {
    type: String,
    trim: true
  },
  countryOfOrigin: {
    type: String,
    trim: true
  },

  // Identification
  barcode: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
    index: true
  },
  sku: {
    type: String,
    unique: true,
    sparse: true
  },

  // Pricing
  costPrice: {
    type: Number,
    required: true,
    min: 0
  },
  sellingPrice: {
    type: Number,
    required: true,
    min: 0
  },
  discountPrice: {
    type: Number,
    min: 0
  },
  taxRate: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },

  // Inventory Management
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  minStockLevel: {
    type: Number,
    default: 10,
    min: 0
  },
  reorderPoint: {
    type: Number,
    default: 20,
    min: 0
  },
  batches: [{
    batchNumber: String,
    quantity: Number,
    expiryDate: Date,
    purchaseDate: Date,
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Supplier'
    }
  }],

  // E-commerce Settings
  showOnStore: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  images: [{
    url: String,
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],

  // Prescription Requirement
  requiresPrescription: {
    type: Boolean,
    default: false
  },

  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  isDiscontinued: {
    type: Boolean,
    default: false
  },

  // Audit
  lastRestocked: Date,
  lastSold: Date
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for search optimization
productSchema.index({ nameAr: 'text', nameEn: 'text', activeIngredient: 'text' });
productSchema.index({ category: 1, showOnStore: 1, isActive: 1 });
productSchema.index({ 'batches.expiryDate': 1 });

// Virtual for current price (with discount)
productSchema.virtual('currentPrice').get(function() {
  return this.discountPrice || this.sellingPrice;
});

// Virtual for profit margin
productSchema.virtual('profitMargin').get(function() {
  return ((this.sellingPrice - this.costPrice) / this.sellingPrice * 100).toFixed(2);
});

// Method to check if product is expiring soon
productSchema.methods.isExpiringSoon = function(months = 3) {
  const now = new Date();
  const futureDate = new Date(now.setMonth(now.getMonth() + months));
  
  if (!this.batches || this.batches.length === 0) {
    return false;
  }
  
  return this.batches.some(batch => 
    batch.expiryDate && new Date(batch.expiryDate) <= futureDate
  );
};

// Method to get earliest expiry date
productSchema.methods.getEarliestExpiryDate = function() {
  if (!this.batches || this.batches.length === 0) {
    return null;
  }
  
  const sortedBatches = [...this.batches].sort((a, b) => 
    new Date(a.expiryDate) - new Date(b.expiryDate)
  );
  
  return sortedBatches[0]?.expiryDate || null;
};

// Static method to find products expiring soon
productSchema.statics.findExpiringProducts = async function(months = 3) {
  const now = new Date();
  const futureDate = new Date(now.setMonth(now.getMonth() + months));
  
  return await this.find({
    'batches.expiryDate': { $lte: futureDate, $gte: now },
    isActive: true
  }).populate('batches.supplier');
};

// Static method to find low stock products
productSchema.statics.findLowStockProducts = async function() {
  return await this.find({
    stock: { $lte: '$reorderPoint' },
    isActive: true,
    isDiscontinued: false
  });
};

module.exports = mongoose.model('Product', productSchema);
