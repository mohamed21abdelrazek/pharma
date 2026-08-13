const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// Placeholder routes for inventory
router.get('/', protect, authorize('admin', 'pharmacist'), async (req, res) => {
  res.json({ success: true, message: 'Inventory route - implement inventory management' });
});

module.exports = router;
