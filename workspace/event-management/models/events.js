const mongoose = require('mongoose');
let eventSchema = new mongoose.Schema({
    name: String,
    date: Date,
    capacity:Number,
    bookedSeats:{ type:Number, default:0}
});

module.exports = mongoose.model('Event', eventSchema);
