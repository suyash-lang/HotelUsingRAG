const express = require('express');
const userController = require('../controller/usercontroller');
let router = express.Router();

router.route('/').get(userController.getAllUsers);

module.exports = router;