const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
require('../config/mongoose-config')(mongoose);
const eventRoutes = require('./routes/loginRoutes');
const middleware = require('../config/middleware');

const app = express();
const port = ((process.argv[2] == undefined) ? 6700: process.argv[2]);

app.use(bodyParser.json());
app.use(cors());
app.use(middleware.requestTime);
app.use(middleware.trackTime);
app.use('/api', eventRoutes);
app.listen(port, ()=>{
    console.log('connecting to server: ' + port);
});

