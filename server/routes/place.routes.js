const { createPlaces, readPlaces, readSinglePlaces, updatePlaces, deletePlaces, createPlacesOfPlace, readPlacesOfPlace, readSinglePlacesOfPlace, updatePlacesOfPlace, deletePlacesOfPlace } = require("../controllers/places.controller")
const { placeUpload, placesOfPlaceUpload } = require("../utils/upload")



const router = require("express").Router()


router
    .post( "/createPlaces", placeUpload, createPlaces)
    .get( "/readPlaces", readPlaces)
    .get( "/readSinglePlaces/:id", readSinglePlaces)
    .post( "/updatePlaces/:id", placeUpload, updatePlaces)
    .delete( "/deletePlaces/:id", deletePlaces)
    
    // Places of place 
    .post( "/create-placesOf-place", placesOfPlaceUpload, createPlacesOfPlace)
    .get( "/read-placesOf-place", readPlacesOfPlace)
    .get( "/readSingle-placesOf-place/:id", readSinglePlacesOfPlace)
    .post( "/update-placesOf-place/:id",placesOfPlaceUpload, updatePlacesOfPlace)
    .delete( "/delete-placesOf-place/:id", deletePlacesOfPlace)


module.exports = router