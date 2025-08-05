const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
require('../config/mongoose-config')(mongoose);
const eventRoutes = require('./routes/eventRoutes');

const app = express();
const port = ((process.argv[2] == undefined) ? 6600: process.argv[2]);

app.use(bodyParser.json());
app.use(cors());

app.use('/api', eventRoutes);
app.listen(port, ()=>{
    console.log('connecting to server: ' + port);
});