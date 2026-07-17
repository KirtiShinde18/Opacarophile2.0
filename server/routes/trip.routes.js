

const { createTrip, readSingleTrip, updateTrip, deleteTrip, readTrips } = require("../controllers/trip.controllers")
const { tripUpload } = require("../utils/upload")


const router = require("express").Router()

// 🌸 CREATE TRIP
router
    .post( "/createTrip", tripUpload, createTrip)
    .get( "/readTrips", readTrips)
    .get( "/readSingleTrip/:id", readSingleTrip)
    .post( "/updateTrip/:id", tripUpload, updateTrip)
    .delete( "/deleteTrip/:id", deleteTrip)

module.exports = router