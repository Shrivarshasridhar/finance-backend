const express = require('express');
const router = express.Router();

const protect = require('../middlewares/authMiddleware');
const allowRoles = require('../middlewares/roleMiddleware');

const {
  getSummary,
  getCategoryWise,
  getTrends,
  getRecentActivity, 
} = require('../controllers/dashboardController');


router.get('/summary', protect, allowRoles('admin', 'analyst'), getSummary);

router.get('/category', protect, allowRoles('admin', 'analyst'), getCategoryWise);

router.get('/trends', protect, allowRoles('admin', 'analyst'), getTrends);

router.get(
  '/recent',
  protect,
  allowRoles('admin', 'analyst'),
  getRecentActivity
);

module.exports = router;