'use strict';
const Event = require('../models/events');
const Booking = require('../models/Booking');

module.exports = {
    getEvent: async (req, res) => {
        try{
            const events = await Event.find({ date : {$gt : new Date() }});
            return res.status(200).json(events);
        } catch (err) {
            return res.status(500).json({error : err, message: 'Error Message in get Event'});
        }
    },
    createEvent: async (req, res) => {      
        const {name, date, capacity, bookedSeats} = req.body;
        try{        
            const event = new Event({name, date, capacity, bookedSeats});
            await event.save();
            return res.status(201).json(event);
        } catch (err) {
            return res.status(500).json({error : err, message: 'Error Message in create Event'});
        }   
    },
    deleteEvent: async (req, res) => {      
        try{
            const event = await Event.findByIdAndDelete(req.params.id);
            if(!event) return res.status(404).json({error:'Event not found on this param id'});
            return res.status(200).json({message: 'Event deleted successfully'});
        } catch (err) {
            return res.status(500).json({error : err, message: 'Error Message in delete Event'});
        }
    },
    updateEvent: async (req, res) => {  
        const {name, date, capacity} = req.body;
        try{
            const event = await Event.findByIdAndUpdate(req.params.id, {name, date, capacity}, {new: true});
            if(!event) return res.status(404).json({error:'Event not found on this param id'});
            return res.status(200).json(event);
        } catch (err) {
            return res.status(500).json({error : err, message: 'Error Message in update Event'});
        }
    },
    bookEvent: async (req, res) => {
        const {username, email }= req.body;
        try{
            const event = await Event.findById(req.params.id);
            if(!event) return res.status(404).json({error:'Event not found on this param id'});
            
            if(event.bookedSeats >= event.capacity)
                return res.status(404).json({error:'Event is full'});

            const existing = await Booking.findOne({eventId: event._id, email });
            if (existing) return res.status(404).json({error : 'User already booked'});

            const seatNumber = event.bookedSeats + 1;
            const booking = new Booking({eventId: event._id, username, email, seaNumber});
            await booking.save();

            event.bookedSeats =+1;
            await event.save();
            
            res.status(201).json({message: 'Seat Booked', seatNumber});
        } catch (err) {
            res.status(500).json({error : err, message: 'Server Error'});
        }
    },
    getBooking: async (req, res) => {
        try{
            const bookings = await Booking.find({ eventId : req.params.id})
                            .select('username email seatNumber');

            return res.status(200).json(bookings);
        } catch (err) {
            return res.status(500).json({error : err, message: 'Error Message in get bookings'});
        }
    },
}