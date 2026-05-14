const express = require('express');
const roomController = require('../controller/roomcontroller');
let router = express.Router();

router.route('/').get(roomController.getAllRooms);
router.route('/getroom/:number').get(roomController.getRoomBynumber);
router.route('/addnewroom').post(roomController.addRoom);
router.route('/updateroom/:number').patch(roomController.updateRoom);
router.route('/deleteroom/:number').delete(roomController.deleteRoom);

module.exports = router;        