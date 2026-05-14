require('dotenv').config();

const express = require('express');
const app = require('./app'); 
const mongoose = require('mongoose');
const dns = require('node:dns/promises')
dns.setServers(['1.1.1.1', '8.8.8.8']);

mongoose.connect(process.env.MONGO_URL).then(() => {
  console.log('MongoDB Connected Successfully...!!!');
}).catch((err) => {
  console.log(err);
}); 


// app.use(express.json());
// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });


app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
}); 