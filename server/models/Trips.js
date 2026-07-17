const mongoose = require("mongoose");

module.exports = mongoose.model("trips", new mongoose.Schema({
    name: { type: String, required: true },
    title: { type: String, required: true },
    desc: { type: String, required: true },
    tripImage: { type: String }, // Cloudinary Image URL
    categories: { type: String, required: true },
    fromDate: { type: String, required: true },
    toDate: { type: String, required: true },
    
    // link 
    githubURL: { type: String, required: true },
    instaURL: { type: String, required: true },
    locationURL: { type: String, required: true },

}, {timestamps: true }))