const express = require('express');
const router = express.Router();
const { getSuppliers, createSupplier, deleteSupplier } = require('../controllers/supplierController');
const { protect, admin } = require('../middleware/auth');

router.route('/').get(protect, admin, getSuppliers).post(protect, admin, createSupplier);
router.route('/:id').delete(protect, admin, deleteSupplier);

module.exports = router;
