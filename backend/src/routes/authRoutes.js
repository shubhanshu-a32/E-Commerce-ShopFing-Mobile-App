const router = require('express').Router();
const auth = require('../middleware/auth');
const { register, login, forgotPassword, getProfile } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/me', auth, getProfile);

module.exports = router;
