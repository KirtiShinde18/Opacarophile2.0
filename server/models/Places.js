const mongoose = require("mongoose")

const placesSchema = new mongoose.Schema({

  name: { type: String, required: true,},
  caption: { type: String, required: true,},
  title: { type: String, required: true,},
  desc: { type: String, required: true,},
  bestTime: { type: String, required: true,},
  budget: { type: String, required: true,},
  days: { type: String, required: true,},
  mood: { type: String,},
  categories:  { type: String,required: true,},
  coverImage: { type: String, required: true,},
  // image: { type: String, required: true,},

    // ✅ FIXED
  // image: [
  //   {
  //     url: String,
  //     public_id: String,
  //   }
  // ],

  video: [
  {
    url: String,
    public_id: String,
  }
],

  
  fromDate: { type: String, required: true,},
  toDate: { type: String, required: true,},
  instaURL: { type: String, required: true,},
  locationURL: { type: String, required: true,},

}, {
  timestamps: true,
})

const Places =
  mongoose.models.places ||
  mongoose.model("places", placesSchema)

module.exports = Places