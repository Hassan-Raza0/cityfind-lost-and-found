const express = require('express');
const router = express.Router();
const { createClaim, getClaimsByItem, updateClaimStatus, deleteClaim } = require('../controllers/claimController');
const { claimValidation } = require('../middleware/validators');

router.post('/', claimValidation, createClaim);
router.get('/item/:itemId', getClaimsByItem);
router.patch('/:id', updateClaimStatus);
router.delete('/:id', deleteClaim);

module.exports = router;
