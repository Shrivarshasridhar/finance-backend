const { body } = require('express-validator');

exports.roleValidation = [
  body('role')
    .isIn(['viewer', 'analyst', 'admin'])
    .withMessage('Invalid role'),
];

exports.statusValidation = [
  body('isActive')
    .isBoolean()
    .withMessage('isActive must be true or false'),
];