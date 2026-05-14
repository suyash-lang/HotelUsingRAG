const User = require('../Models/user');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            data: users
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}
