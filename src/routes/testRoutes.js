const express = require('express');
const router = express.Router();

const protect = require('../middlewares/authMiddleware');
const allowRoles = require('../middlewares/roleMiddleware');


router.get('/protected', protect, (req, res) => {
  res.json({
    success: true,
    message: 'You are authenticated',
    user: req.user,
  });
});


router.get('/admin', protect, allowRoles('admin'), (req, res) => {
  res.json({
    success: true,
    message: 'Welcome Admin',
  });
});


router.get(
  '/analytics',
  protect,
  allowRoles('admin', 'analyst'),
  (req, res) => {
    res.json({
      success: true,
      message: 'Analytics data access granted',
    });
  }
);

module.exports = router;