const Booking = require('../Models/booking');

exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();
        console.log(bookings);
        res.status(200).json({
            data: bookings
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}