const { body } = require('express-validator');

exports.itemValidation = [
  body('type').isIn(['lost', 'found']).withMessage('Type must be lost or found'),
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }).withMessage('Title max 100 chars'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category')
    .isIn(['Electronics', 'Wallet & Cards', 'Keys', 'Clothing', 'Jewelry', 'Bags', 'Documents', 'Pets', 'Toys', 'Other'])
    .withMessage('Invalid category'),
  body('location.area').trim().notEmpty().withMessage('Area is required'),
  body('location.city').trim().notEmpty().withMessage('City is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('contactName').trim().notEmpty().withMessage('Contact name is required'),
  body('contactEmail').isEmail().withMessage('Valid email is required'),
  body('contactPhone').trim().notEmpty().withMessage('Phone number is required'),
];

exports.claimValidation = [
  body('item').notEmpty().withMessage('Item ID is required'),
  body('claimantName').trim().notEmpty().withMessage('Your name is required'),
  body('claimantEmail').isEmail().withMessage('Valid email is required'),
  body('claimantPhone').trim().notEmpty().withMessage('Phone is required'),
  body('proofDescription').trim().notEmpty().withMessage('Please describe your proof of ownership').isLength({ max: 500 }),
];
