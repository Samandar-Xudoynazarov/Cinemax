const router = require('express').Router();
const { getProfile, updateProfile, changePassword, getAllUsers } = require('../controllers/user.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get('/me', protect, getProfile);
router.put('/me', protect, updateProfile);
router.put('/me/password', protect, changePassword);
router.get('/', protect, adminOnly, getAllUsers);

module.exports = router;
