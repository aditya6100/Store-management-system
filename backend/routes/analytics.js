const express = require('express');
const router = express.Router();
const { getSalesAnalytics } = require('../controllers/analyticsController');
const { protect, admin } = require('../middleware/auth');

// @desc    Get sales analytics
// @route   GET /api/analytics/sales
// @access  Private/Admin
router.get('/sales', protect, admin, getSalesAnalytics);

module.exports = router;
