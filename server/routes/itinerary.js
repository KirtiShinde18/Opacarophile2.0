const express = require("express");
const router = express.Router();
const itineraryController = require("../controllers/itinerary");
const upload = require("../utils/upload");

// Full Itinerary Route
router.get("/full/:tripId", itineraryController.getFullItineraryByTrip);

// Days Routes
router.get("/days/:tripId", itineraryController.getDaysByTrip);
router.post("/days", itineraryController.createDay);
router.put("/days/:id", itineraryController.updateDay);
router.delete("/days/:id", itineraryController.deleteDay);

// Locations Routes
router.get("/locations/:dayId", itineraryController.getLocationsByDay);
router.post("/locations", upload.locationUpload, itineraryController.addLocation);
router.put("/locations/reorder", itineraryController.reorderLocations);
router.put("/locations/:id", upload.locationUpload, itineraryController.updateLocation);
router.delete("/locations/:id", itineraryController.removeLocation);

module.exports = router;
