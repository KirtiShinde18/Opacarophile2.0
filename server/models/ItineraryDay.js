const mongoose = require("mongoose");

module.exports = mongoose.model("itinerary_days", new mongoose.Schema({
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: 'trips', required: true },
    dayNumber: { type: Number, required: true },
    title: { type: String, required: true },
    date: { type: String, required: true }, // Store as "YYYY-MM-DD" or similar
}, { timestamps: true }));
