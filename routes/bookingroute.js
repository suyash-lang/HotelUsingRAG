const express = require('express');
const bookingController = require('../controller/bookingcontroller');
let router = express.Router();

router.get('/',bookingController.getAllBookings);



module.exports = router;