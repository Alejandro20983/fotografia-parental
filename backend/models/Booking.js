const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    clientName: {
        type: String,
        required: true
    },
    clientEmail: {
        type: String,
        required: true,
    },
    sessionType: {
        type: String,
        enum: ['dulce-espera', 'newborn', 'familia'],
        required: true,
    },
    date:{
        type: Date,
        required: true,
    },
    notes: {
        type: String,
    },
    status:{
        type: String,
        enum: ['pendiente', 'confirmada', 'cancelada'],
        default: 'pendiente',
    },
    createAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Booking', BookingSchema);