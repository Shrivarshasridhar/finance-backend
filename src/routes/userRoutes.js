const express = require('express');
const router = express.Router();

const protect = require('../middlewares/authMiddleware');
const allowRoles = require('../middlewares/roleMiddleware');

const validate = require('../middlewares/validateMiddleware');
const {
  roleValidation,
  statusValidation,
} = require('../validations/userValidation');

const {
  getUsers,
  updateRole,
  updateStatus,
} = require('../controllers/userController');


router.get('/', protect, allowRoles('admin'), getUsers);


router.patch(
  '/:id/role',
  protect,
  allowRoles('admin'),
  roleValidation,
  validate,
  updateRole
);


router.patch(
  '/:id/status',
  protect,
  allowRoles('admin'),
  statusValidation,
  validate,
  updateStatus
);

module.exports = router;