const express    = require('express');
const router     = express.Router();
const ctrl       = require('../controllers/itemController');
const { itemValidation } = require('../middleware/validators');

// IMPORTANT: /ref/:refId must come BEFORE /:id to avoid being caught as an id
router.get('/',           ctrl.getItems);
router.get('/ref/:refId', ctrl.getItemByRef);
router.get('/:id',        ctrl.getItemById);
router.post('/',          itemValidation, ctrl.createItem);
router.put('/:id',        itemValidation, ctrl.updateItem);
router.patch('/:id',      ctrl.patchItem);
router.delete('/:id',     ctrl.deleteItem);

module.exports = router;
