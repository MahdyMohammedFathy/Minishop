const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/', protect, orderController.placeOrder);
router.get('/admin', protect, admin, orderController.getAdminOrders);
router.put('/:id/status', protect, admin, orderController.updateOrderStatus);

module.exports = router;
