const router = require('express').Router();
const { getProducts, getProductById } = require('../controllers/productController');

router.get('/products', getProducts);
router.get('/products/:id', getProductById);

module.exports = router;
