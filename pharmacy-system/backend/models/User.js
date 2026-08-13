const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Personal Information
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },

  // Role & Permissions
  role: {
    type: String,
    enum: ['admin', 'pharmacist', 'assistant', 'customer'],
    default: 'customer'
  },
  
  // Pharmacist specific
  licenseNumber: {
    type: String,
    sparse: true
  },

  // Customer specific
  addresses: [{
    label: String,
    street: String,
    city: String,
    district: String,
    buildingNumber: String,
    apartmentNumber: String,
    floor: String,
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: [0, 0]
      }
    },
    isDefault: {
      type: Boolean,
      default: false
    }
  }],

  // Social Login
  socialAuth: {
    provider: {
      type: String,
      enum: ['google', 'facebook', null],
      default: null
    },
    socialId: String
  },

  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationCode: String,
  verificationCodeExpires: Date,

  // Audit
  lastLogin: Date,
  passwordChangedAt: Date
}, {
  timestamps: true
});

// Index for geospatial queries
userSchema.index({ 'addresses.location': '2dsphere' });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate JWT token
userSchema.methods.getSignedJwtToken = function() {
  const jwt = require('jsonwebtoken');
  return jwt.sign({ id: this._id, role: this.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

module.exports = mongoose.model('User', userSchema);
