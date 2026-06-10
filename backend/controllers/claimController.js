const Claim = require('../models/Claim');
const Item = require('../models/Item');
const { validationResult } = require('express-validator');

// @desc    Submit a claim for an item
// @route   POST /api/claims
exports.createClaim = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Invalid input data',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  try {
    const item = await Item.findById(req.body.item);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    const claim = await Claim.create(req.body);
    res.status(201).json({ success: true, message: 'Claim submitted successfully', data: claim });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// @desc    Get all claims for an item
// @route   GET /api/claims/item/:itemId
exports.getClaimsByItem = async (req, res) => {
  try {
    const claims = await Claim.find({ item: req.params.itemId }).populate('item', 'title referenceId type');
    res.status(200).json({ success: true, count: claims.length, data: claims });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// @desc    Update claim status
// @route   PATCH /api/claims/:id
exports.updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }
    const claim = await Claim.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!claim) return res.status(404).json({ success: false, message: 'Claim not found' });

    // If approved, mark item as resolved
    if (status === 'approved') {
      await Item.findByIdAndUpdate(claim.item, { status: 'resolved' });
    }
    res.status(200).json({ success: true, message: 'Claim status updated', data: claim });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};

// @desc    Delete a claim
// @route   DELETE /api/claims/:id
exports.deleteClaim = async (req, res) => {
  try {
    const claim = await Claim.findByIdAndDelete(req.params.id);
    if (!claim) return res.status(404).json({ success: false, message: 'Claim not found' });
    res.status(200).json({ success: true, message: 'Claim deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};
