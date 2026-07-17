const mongoose = require("mongoose");

module.exports = mongoose.model("profile", new mongoose.Schema({
    name: { type: String, required: true },
    title: { type: String, required: true },
    caption: { type: String, required: true },
    dob: { type: String, required: true },
    mobile: { type: String, required: true },
    profileImage: { type: String }, // Cloudinary Image URL

    // link 
    githubURL: { type: String, required: true },
    instaURL: { type: String, required: true },

}, {timestamps: true }))