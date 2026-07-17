const Places = require("../models/Places")
const Trips = require("../models/Trips")
const cloud = require("../utils/cloud")
const path = require("path")

// 🌸 CREATE TRIP
exports.createTrip = async (req, res) => {
  try {

    let data = { ...req.body }

    // 🌸 image upload
    if (req.file) {

      const uploadRes = await cloud.uploader.upload( req.file.path )
      data.tripImage = uploadRes.secure_url 
    }

    // 🌸 create trip
    const result = await Trips.create(data)
    return res.status(201).json({message: "Trip created successfully 🎉",result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to create trip ❌",})
  }
}

// 🌸 READ ALL TRIPS
exports.readTrips = async (req, res) => {
  try {

    const result = await Trips.find().sort({ createdAt: 1, })
    return res.status(200).json({ message: "Trips fetched successfully 🎉", result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to fetch trips ❌",})
  }
}

// 🌸 READ SINGLE TRIP
exports.readSingleTrip = async ( req, res) => {
  try {

    const result = await Trips.findById( req.params.id )

    if (!result) {
      return res.status(404).json({
        message:
          "Trip not found ❌",
      })
    }

    return res.status(200).json({message: "Trip fetched successfully 🎉",result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to fetch trip ❌",})
  }
}

// 🌸 UPDATE TRIP
exports.updateTrip = async ( req, res) => {
  try {

    const trip = await Trips.findById( req.params.id )

    if (!trip) {
      return res.status(404).json({ message:   "Trip not found ❌",})
    }

    let updateData = {...req.body,}

    // 🌸 delete old image
    if ( req.file && trip.tripImage) {

      const publicId = path.basename( trip.tripImage).split(".")[0]

      await cloud.uploader.destroy( publicId)
    }

    // 🌸 upload new image
    if (req.file) {

      const uploadRes = await cloud.uploader.upload( req.file.path )
      updateData.tripImage = uploadRes.secure_url
    }

    // 🌸 update
    const result = await Trips.findByIdAndUpdate( req.params.id, updateData, { new: true } )

    return res.status(200).json({message: "Trip updated successfully 🎉",result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to update trip ❌",})
  }
}

// 🌸 DELETE TRIP
exports.deleteTrip = async ( req, res) => {
  try {

    const trip = await Trips.findById( req.params.id )

    if (!trip) { return res.status(404).json({  message:  "Trip not found ❌", })
    }

    // 🌸 delete cloudinary image
    if (trip.tripImage) {
      const publicId = path.basename( trip.tripImage ).split(".")[0]
      await cloud.uploader.destroy(publicId)
    }

    await Trips.findByIdAndDelete(req.params.id)

    return res.status(200).json({message:  "Trip deleted successfully 🗑️",})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to delete trip ❌",})
  }
}


