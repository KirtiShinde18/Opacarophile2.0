const mongoose = require("mongoose");

module.exports = mongoose.model("itinerary_locations", new mongoose.Schema({
    itineraryDayId: { type: mongoose.Schema.Types.ObjectId, ref: 'itinerary_days', required: true },
    placeId: { type: mongoose.Schema.Types.ObjectId, ref: 'places' }, // Optional, since users can add custom locations
    customName: { type: String }, // Used if placeId is not provided
    address: { type: String },
    latitude: { type: Number },
    longitude: { type: Number },
    visitTime: { type: String }, // e.g., "09:00 AM"
    estimatedDuration: { type: String }, // e.g., "2 hours"
    notes: { type: String },
    sortOrder: { type: Number, default: 0 },
    customImage: { type: String },
    description: { type: String },
    googleMapsUrl: { type: String },
    estimatedArrivalTime: { type: String },
    estimatedDepartureTime: { type: String },
    status: { type: String, default: 'Active' },
}, { timestamps: true }));
