const Record = require('../models/Record');

const getSummary = async () => {
  const data = await Record.aggregate([
    { $match: { isDeleted: false } },

    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0],
          },
        },
        totalExpense: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0],
          },
        },
      },
    },
  ]);

  const result = data[0] || {
    totalIncome: 0,
    totalExpense: 0,
  };

  return {
    totalIncome: result.totalIncome,
    totalExpense: result.totalExpense,
    netBalance: result.totalIncome - result.totalExpense,
  };
};

const getCategoryWise = async () => {
  return await Record.aggregate([
    { $match: { isDeleted: false } },

    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
      },
    },
  ]);
};

const getMonthlyTrends = async () => {
  return await Record.aggregate([
    { $match: { isDeleted: false } },

    {
      $group: {
        _id: {
          month: { $month: '$date' },
          year: { $year: '$date' },
        },
        total: { $sum: '$amount' },
      },
    },

    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);
};

const getRecentActivity = async () => {
  return await Record.find({ isDeleted: false })
    .sort({ createdAt: -1 })
    .limit(5);
};

module.exports = {
  getSummary,
  getCategoryWise,
  getMonthlyTrends,
  getRecentActivity,
};