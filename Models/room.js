const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: Number,
      required: true,
      unique: true,
    },

    roomType: {
      type: String,
      enum: ["standard", "deluxe", "suite"],
      required: true,
    },

    pricePerNight: {
      type: Number,
      required: true,
      min: 0,
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
    },

    amenities: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["available", "occupied", "maintenance"],
      default: "available",
    },

    description: {
      type: String,
      default: "",
    },

    floor: {
      type: Number,
      required: true,
    }
  },
  {
    timestamps: true,
  }
);
 const Room = mongoose.model("rooms", roomSchema);
module.exports = Room;