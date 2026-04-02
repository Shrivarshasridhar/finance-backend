const userService = require('../services/userService');
const { successResponse } = require('../utils/apiResponse');


const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    return successResponse(res, users);
  } catch (err) {
    next(err);
  }
};


const updateRole = async (req, res, next) => {
  try {
    const user = await userService.updateUserRole(
      req.params.id,
      req.body.role
    );
    return successResponse(res, user, 'User role updated');
  } catch (err) {
    next(err);
  }
};


const updateStatus = async (req, res, next) => {
  try {
    const user = await userService.updateUserStatus(
      req.params.id,
      req.body.isActive
    );
    return successResponse(res, user, 'User status updated');
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getUsers,
  updateRole,
  updateStatus,
};