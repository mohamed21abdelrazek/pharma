const AuditLog = require('../models/AuditLog');

// Create audit log middleware
exports.logAction = (entityType, action) => {
  return async (req, res, next) => {
    // Store original json method
    const originalJson = res.json;

    // Override json method to capture response
    res.json = function(data) {
      // Log the action asynchronously (don't wait for it)
      setImmediate(async () => {
        try {
          let entityId;
          let changes = {};

          // Extract entity ID and changes based on action type
          if (req.params.id) {
            entityId = req.params.id;
          } else if (data && data._id) {
            entityId = data._id;
          } else if (data && data.data && data.data._id) {
            entityId = data.data._id;
          }

          // Capture changes for UPDATE actions
          if (action === 'UPDATE' && req.body) {
            changes.after = req.body;
          } else if (action === 'CREATE' && data) {
            changes.after = data.data || data;
          }

          if (entityId) {
            await AuditLog.create({
              action,
              entityType,
              entityId,
              user: req.user._id,
              userName: `${req.user.firstName} ${req.user.lastName}`,
              userRole: req.user.role,
              changes,
              description: `${action} operation on ${entityType}`,
              ipAddress: req.ip || req.connection.remoteAddress,
              userAgent: req.get('user-agent')
            });
          }
        } catch (error) {
          console.error('Audit log error:', error);
          // Don't fail the request if audit logging fails
        }
      });

      // Call original json method
      return originalJson.call(this, data);
    };

    next();
  };
};

// Async audit log helper (for use in controllers)
exports.logAudit = async (data) => {
  try {
    await AuditLog.create(data);
  } catch (error) {
    console.error('Audit log error:', error);
  }
};
