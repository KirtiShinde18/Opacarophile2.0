const ItineraryDay = require("../models/ItineraryDay");
const ItineraryLocation = require("../models/ItineraryLocation");
const cloud = require("../utils/cloud");
const path = require("path");

// --- ITINERARY DAYS ---

exports.getDaysByTrip = async (req, res) => {
    try {
        const { tripId } = req.params;
        const days = await ItineraryDay.find({ tripId }).sort({ dayNumber: 1 });
        res.status(200).json({ success: true, data: days });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createDay = async (req, res) => {
    try {
        const { tripId, dayNumber, title, date } = req.body;
        const newDay = await ItineraryDay.create({ tripId, dayNumber, title, date });
        res.status(201).json({ success: true, data: newDay });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateDay = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedDay = await ItineraryDay.findByIdAndUpdate(id, req.body, { new: true });
        res.status(200).json({ success: true, data: updatedDay });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteDay = async (req, res) => {
    try {
        const { id } = req.params;
        await ItineraryDay.findByIdAndDelete(id);
        // Also delete associated locations
        await ItineraryLocation.deleteMany({ itineraryDayId: id });
        res.status(200).json({ success: true, message: "Day deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// --- ITINERARY LOCATIONS ---

exports.getLocationsByDay = async (req, res) => {
    try {
        const { dayId } = req.params;
        const locations = await ItineraryLocation.find({ itineraryDayId: dayId })
            .populate("placeId")
            .sort({ sortOrder: 1 });
        res.status(200).json({ success: true, data: locations });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.addLocation = async (req, res) => {
    try {
        let data = { ...req.body };
        
        // Find max sort order if not provided
        if (data.sortOrder === undefined) {
            const lastLoc = await ItineraryLocation.findOne({ itineraryDayId: data.itineraryDayId }).sort('-sortOrder');
            data.sortOrder = lastLoc ? lastLoc.sortOrder + 1 : 0;
        }

        if (req.file) {
            const uploadRes = await cloud.uploader.upload(req.file.path);
            data.customImage = uploadRes.secure_url;
        }

        const newLocation = await ItineraryLocation.create(data);
        const populatedLocation = await ItineraryLocation.findById(newLocation._id).populate("placeId");
        res.status(201).json({ success: true, data: populatedLocation });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateLocation = async (req, res) => {
    try {
        const { id } = req.params;
        const location = await ItineraryLocation.findById(id);

        if (!location) {
            return res.status(404).json({ message: "Location not found" });
        }

        let updateData = { ...req.body };

        if (req.file) {
            if (location.customImage) {
                try {
                    const publicId = path.basename(location.customImage).split(".")[0];
                    await cloud.uploader.destroy(publicId);
                } catch (err) {
                    console.log("Failed to destroy old image", err);
                }
            }
            const uploadRes = await cloud.uploader.upload(req.file.path);
            updateData.customImage = uploadRes.secure_url;
        }

        const updatedLocation = await ItineraryLocation.findByIdAndUpdate(id, updateData, { new: true }).populate("placeId");
        res.status(200).json({ success: true, data: updatedLocation });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.removeLocation = async (req, res) => {
    try {
        const { id } = req.params;
        await ItineraryLocation.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Location removed successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.reorderLocations = async (req, res) => {
    try {
        const { updates } = req.body; // Expects [{ id, sortOrder }]
        
        const bulkOps = updates.map(update => ({
            updateOne: {
                filter: { _id: update.id },
                update: { $set: { sortOrder: update.sortOrder } }
            }
        }));

        await ItineraryLocation.bulkWrite(bulkOps);
        res.status(200).json({ success: true, message: "Locations reordered successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getFullItineraryByTrip = async (req, res) => {
    try {
        const { tripId } = req.params;
        const days = await ItineraryDay.find({ tripId }).sort({ dayNumber: 1 });
        
        if (!days || days.length === 0) {
            return res.status(200).json({ success: true, hasItinerary: false, totalLocations: 0, data: [] });
        }

        const dayIds = days.map(d => d._id);
        const locations = await ItineraryLocation.find({ itineraryDayId: { $in: dayIds } })
            .populate("placeId")
            .sort({ sortOrder: 1 });

        const totalLocations = locations.length;

        // Group locations by day
        const data = days.map(day => {
            const dayLocations = locations.filter(loc => loc.itineraryDayId.toString() === day._id.toString());
            return {
                ...day.toObject(),
                locations: dayLocations
            };
        });

        res.status(200).json({ success: true, hasItinerary: totalLocations > 0 || days.length > 0, totalLocations, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
