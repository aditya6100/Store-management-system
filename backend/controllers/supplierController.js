const Supplier = require('../models/Supplier');

// @desc    Get all suppliers
// @route   GET /api/suppliers
// @access  Private/Admin
const getSuppliers = async (req, res) => {
  const suppliers = await Supplier.find({});
  res.json(suppliers);
};

// @desc    Create a supplier
// @route   POST /api/suppliers
// @access  Private/Admin
const createSupplier = async (req, res) => {
  const { name, contactPerson, email, phone, address } = req.body;
  const supplier = new Supplier({ name, contactPerson, email, phone, address });
  const createdSupplier = await supplier.save();
  res.status(201).json(createdSupplier);
};

// @desc    Delete a supplier
// @route   DELETE /api/suppliers/:id
// @access  Private/Admin
const deleteSupplier = async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (supplier) {
    await supplier.deleteOne();
    res.json({ message: 'Supplier removed' });
  } else {
    res.status(404).json({ message: 'Supplier not found' });
  }
};

module.exports = { getSuppliers, createSupplier, deleteSupplier };
