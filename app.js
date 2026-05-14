const express = require('express');
const userRoutes = require('./routes/userRoutes');
const bookingRoutes = require('./routes/bookingroute');
const roomRoutes = require('./routes/roomroute');
let app =express();

app.use(express.json());


/// Now using Routes

app.use("/api/v1/user",userRoutes)
app.use("/api/v1/booking",bookingRoutes)
app.use("/api/v1/rooms",roomRoutes)

module.exports = app;