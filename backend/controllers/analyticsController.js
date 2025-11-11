const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get sales analytics
// @route   GET /api/analytics/sales
// @access  Private/Admin
const getSalesAnalytics = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('orderItems.product', 'name');

    const productSales = {};

    orders.forEach(order => {
      order.orderItems.forEach(item => {
        const productId = item.product._id.toString();
        if (productSales[productId]) {
          productSales[productId].sold += item.qty;
        } else {
          productSales[productId] = {
            name: item.product.name,
            sold: item.qty,
          };
        }
      });
    });

    const allProducts = await Product.find({});
    const productSalesArray = allProducts.map(product => {
        const productId = product._id.toString();
        return {
            _id: productId,
            name: product.name,
            countInStock: product.countInStock,
            sold: productSales[productId] ? productSales[productId].sold : 0,
        }
    });

    const topSelling = [...productSalesArray].sort((a, b) => b.sold - a.sold);
    const leastSelling = [...productSalesArray].sort((a, b) => a.sold - b.sold);

    res.json({ topSelling, leastSelling });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getSalesAnalytics };
