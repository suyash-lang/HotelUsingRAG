const Room = require('../Models/room');

exports.getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find();
        res.status(200).json({
            data: rooms
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

exports.getRoomBynumber = async (req, res) => {
    try {
        const roomnumber =req.params.roomNumber;
        const room = await Room.findOne({roomnumber});
        res.status(200).json({
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
} 
exports.addRoom = async (req, res) => {
    try {
        const room = await Room.create(req.body);
        res.status(201).json({
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}
exports.updateRoom = async (req, res) => {
    try {
        const roomnumber =req.params.roomNumber;
        const room = await Room.findOneAndUpdate({roomnumber}, req.body, {new: true});
        res.status(200).json({
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}
exports.deleteRoom = async (req, res) => {
    try {
        const roomnumber =req.params.roomNumber;
        const room = await Room.findOneAndDelete({roomnumber});
        res.status(200).json({
            data: room
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}