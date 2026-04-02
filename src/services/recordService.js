const Record = require('../models/Record');


const createRecord = async (data, user) => {
  return await Record.create({
    ...data,
    createdBy: user._id,
  });
};


const getRecords = async (query, user) => {
  const {
    page = 1,
    limit = 10,
    type,
    category,
    startDate,
    endDate,
    search,
  } = query;

  const filter = { isDeleted: false };

  
  if (type) filter.type = type;
  if (category) filter.category = category;

  
  if (startDate && endDate) {
    filter.date = {
      $gte: new Date(startDate),
      $lte: new Date(endDate),
    };
  }

  
  if (search) {
    filter.category = { $regex: search, $options: 'i' };
  }

  
  const skip = (page - 1) * limit;

  const records = await Record.find(filter)
    .skip(skip)
    .limit(Number(limit))
    .sort({ date: -1 });

  
  const total = await Record.countDocuments(filter);

  return {
    records,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  };
};


const updateRecord = async (id, data) => {
  const record = await Record.findByIdAndUpdate(id, data, { new: true });

  if (!record) {
    throw new Error('Record not found');
  }

  return record;
};


const deleteRecord = async (id) => {
  const record = await Record.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true }
  );

  if (!record) {
    throw new Error('Record not found');
  }

  return record;
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};