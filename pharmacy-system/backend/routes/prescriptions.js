const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// Placeholder routes for prescriptions
router.get('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Prescriptions route - implement prescription management' });
});

module.exports = router;
