const express = require('express');
const bodyParser = require('body-parser');
const hpp = require('hpp');
const cors = require('cors');
const app = express();
const congig = require('../config/config');
const middleware = require('../config/middleware');
const eventRoutes = require('./routes/searchRoutes');
const PORT = process.env.PORT || 3000;
app.set('port', PORT);

process.env.INDEX = congig.elkSearchIndices.map((i) => { return congig.searchPrefix + '' + i; });

app.use(bodyParser.urlencoded({limit: '50mb', extended: false}));
app.use(hpp());
app.use(middleware.requestTime);
app.use(middleware.trackTime);
app.use(cors());


