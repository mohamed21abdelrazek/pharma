const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  // Action Information
  action: {
    type: String,
    required: true,
    enum: [
      'CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT',
      'SALE', 'REFUND', 'STOCK_ADJUSTMENT', 'PRICE_CHANGE',
      'USER_CREATED', 'USER_UPDATED', 'USER_DELETED',
      'PRESCRIPTION_REVIEWED', 'ORDER_STATUS_CHANGED'
    ]
  },

  // Entity Information
  entityType: {
    type: String,
    required: true,
    enum: ['User', 'Product', 'Order', 'Prescription', 'Supplier', 'Inventory', 'Setting']
  },
  entityId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },

  // User who performed the action
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  userName: String,
  userRole: String,

  // Changes Details
  changes: {
    before: mongoose.Schema.Types.Mixed,
    after: mongoose.Schema.Types.Mixed
  },
  description: String,

  // Context
  ipAddress: String,
  userAgent: String,
  metadata: mongoose.Schema.Types.Mixed
}, {
  timestamps: true
});

// Indexes for efficient querying
auditLogSchema.index({ entityType: 1, entityId: 1, createdAt: -1 });
auditLogSchema.index({ user: 1, createdAt: -1 });
auditLogSchema.index({ action: 1, createdAt: -1 });

// Static method to log actions
auditLogSchema.statics.log = async function(data) {
  const log = new this(data);
  await log.save();
  return log;
};

// Static method to get logs for an entity
auditLogSchema.statics.getEntityLogs = async function(entityType, entityId, limit = 50) {
  return await this.find({ entityType, entityId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate('user', 'firstName lastName email role');
};

// Static method to get logs by user
auditLogSchema.statics.getUserLogs = async function(userId, limit = 50) {
  return await this.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(limit);
};

module.exports = mongoose.model('AuditLog', auditLogSchema);
