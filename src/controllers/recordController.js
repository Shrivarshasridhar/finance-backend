const recordService = require('../services/recordService');

const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord(req.body, req.user);
    res.status(201).json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
};

const getRecords = async (req, res, next) => {
  try {
    const records = await recordService.getRecords(req.query, req.user);
    res.json({ success: true, data: records });
  } catch (err) {
    next(err);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const record = await recordService.updateRecord(
      req.params.id,
      req.body
    );
    res.json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);
    res.json({ success: true, message: 'Record deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};