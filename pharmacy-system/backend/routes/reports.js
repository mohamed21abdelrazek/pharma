const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// Placeholder routes for reports
router.get('/sales', protect, authorize('admin'), async (req, res) => {
  res.json({ success: true, message: 'Sales reports route - implement sales analytics' });
});

router.get('/inventory', protect, authorize('admin', 'pharmacist'), async (req, res) => {
  res.json({ success: true, message: 'Inventory reports route - implement inventory analytics' });
});

module.exports = router;
