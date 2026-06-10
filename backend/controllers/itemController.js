const Item = require('../models/Item');
const { validationResult } = require('express-validator');

// GET /api/items  — with filtering, search, pagination
exports.getItems = async (req, res) => {
  try {
    const { type, category, city, status, search, page = 1, limit = 12, sort = '-createdAt' } = req.query;
    const filter = {};
    if (type)     filter.type = type;
    if (category) filter.category = category;
    if (city)     filter['location.city'] = new RegExp(city, 'i');
    filter.status = status || 'active';
    if (search)   filter.$text = { $search: search };

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Item.countDocuments(filter);
    const items = await Item.find(filter).sort(sort).skip(skip).limit(parseInt(limit)).select('-__v');

    res.status(200).json({ success: true, count: items.length, total, totalPages: Math.ceil(total / parseInt(limit)), currentPage: parseInt(page), data: items });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// GET /api/items/ref/:refId
exports.getItemByRef = async (req, res) => {
  try {
    const item = await Item.findOne({ referenceId: req.params.refId.toUpperCase() }).select('-__v');
    if (!item) return res.status(404).json({ success: false, message: 'No item found with this reference ID' });
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// GET /api/items/:id
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).select('-__v');
    if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
    item.views += 1;
    await item.save();
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid item ID' });
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// POST /api/items
exports.createItem = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid input data', errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  try {
    const item = await Item.create(req.body);
    res.status(201).json({ success: true, message: 'Record created successfully', data: item });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: 'Duplicate entry. Please try again.' });
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// PUT /api/items/:id
exports.updateItem = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: 'Invalid input data', errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
    res.status(200).json({ success: true, message: 'Record updated successfully', data: item });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid item ID' });
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// PATCH /api/items/:id
exports.patchItem = async (req, res) => {
  try {
    const allowed = ['status', 'reward', 'imageUrl', 'description', 'contactPhone', 'contactEmail'];
    const updates = {};
    allowed.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: 'No valid fields provided to update' });
    const item = await Item.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
    res.status(200).json({ success: true, message: 'Record updated successfully', data: item });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid item ID' });
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// DELETE /api/items/:id
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
    res.status(200).json({ success: true, message: 'Record deleted successfully' });
  } catch (err) {
    if (err.name === 'CastError') return res.status(400).json({ success: false, message: 'Invalid item ID' });
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};
