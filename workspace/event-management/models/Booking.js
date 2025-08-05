const mongoose = require('mongoose');
let bookingSchema = new mongoose.Schema({
    eventId: { type: mongoose.Schema.Types.ObjectId, ref:'Event', required: true},
    username: { type: String, required: true},
    email: { type: String, required: true},
    seatnNmber:{ type:Number, required: true}
});

module.exports = mongoose.model('Booking', bookingSchema);
