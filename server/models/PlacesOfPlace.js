const mongoose = require("mongoose");

module.exports = mongoose.model("placesofplace", new mongoose.Schema({
    title: { type: String, required: true },
    desc: { type: String, required: true },
    hero: { type: String, required: true  }, // Cloudinary Image URL
    category: { type: String, required: true },
    day: { type: String, required: true },
        // ✅ FIXED
    image: [
      {
        url: String,
        public_id: String,
      }
    ],
    
    // link 
    instaURL: { type: String, required: true },
    locationURL: { type: String, required: true },

}, {timestamps: true }))