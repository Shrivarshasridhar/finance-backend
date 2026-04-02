const User = require('../models/User');

const getAllUsers = async () => {
  return await User.find().select('-password');
};

const updateUserRole = async (id, role) => {
  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true }
  ).select('-password');

  if (!user) throw new Error('User not found');

  return user;
};

const updateUserStatus = async (id, isActive) => {
  const user = await User.findByIdAndUpdate(
    id,
    { isActive },
    { new: true }
  ).select('-password');

  if (!user) throw new Error('User not found');

  return user;
};

module.exports = {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
};