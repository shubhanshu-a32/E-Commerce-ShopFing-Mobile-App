const router = require('express').Router();
const auth = require('../middleware/auth');
const { placeOrder, getOrders } = require('../controllers/orderController');

router.use(auth);
router.post('/order', placeOrder);
router.get('/orders', getOrders);

module.exports = router;
