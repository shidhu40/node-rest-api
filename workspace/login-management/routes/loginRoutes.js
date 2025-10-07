const express = require('express');
const router = express.Router();

const loginController = require('../controllers/loginController');
const middleware = require('../../config/middleware');

console.log(middleware);

router.post('/login/', loginController.login);
router.post('/users/', loginController.createUsers);
router.get('/dashboard/', middleware.verifyToken, loginController.dashboard);

module.exports = router;