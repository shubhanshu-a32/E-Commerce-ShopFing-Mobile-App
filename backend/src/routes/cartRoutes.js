const router = require('express').Router();
const auth = require('../middleware/auth');
const { getCart, addToCart, updateCartItem, removeFromCart } = require('../controllers/cartController');

router.use(auth);
router.get('/cart', getCart);
router.post('/cart', addToCart);
router.patch('/cart/:productId', updateCartItem);
router.delete('/cart/:productId', removeFromCart);

module.exports = router;
