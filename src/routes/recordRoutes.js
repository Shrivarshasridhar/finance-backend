const express = require('express');
const router = express.Router();

const protect = require('../middlewares/authMiddleware');
const allowRoles = require('../middlewares/roleMiddleware');


const validate = require('../middlewares/validateMiddleware');
const { recordValidation } = require('../validations/recordValidation');

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require('../controllers/recordController');


router.post(
  '/',
  protect,
  allowRoles('admin'),
  recordValidation,
  validate,
  createRecord
);

router.put(
  '/:id',
  protect,
  allowRoles('admin'),
  recordValidation,   
  validate,
  updateRecord
);

router.delete('/:id', protect, allowRoles('admin'), deleteRecord);


router.get('/', protect, allowRoles('admin', 'analyst'), getRecords);

module.exports = router;