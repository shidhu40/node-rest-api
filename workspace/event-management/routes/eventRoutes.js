const express = require('express');
const router = express.Router();

/* router.get('/', (req, res) => {
    res.status(200).json({message: 'Welcome to the Event Booking API'});        
}); */

const eventController = require('../controllers/eventController');
router.get('/events', eventController.getEvent);
router.post('/events/', eventController.createEvent);
router.post('/events/:id/book', eventController.bookEvent);
router.get('/events/:id/bookings', eventController.getBooking);
module.exports = router;