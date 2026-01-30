const express  = require('express');
const authController = require('../controllers/auth.controller')

const router = express.Router();



router.post('/user/register', authController.RegisteredUser);
router.post('/user/login', authController.loginUser)


module.exports = router;  