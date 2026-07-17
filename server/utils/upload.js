const multer = require("multer")

const storage =
  multer.diskStorage({})

// 🌸 uploads
const profileUpload =
  multer({ storage })
    .single("profileImage")


const tripUpload =
  multer({ storage })
    .single("tripImage")

// Places of Place     
// const placesOfPlaceUpload =
//   multer({ storage })
//     .single("hero")

const placesOfPlaceUpload =
  multer({ storage })
    .fields([
      { name: "hero", maxCount: 1 },
      { name: "image", maxCount: 20 },

    ])

// 🌸 PLACE IMAGES
const placeUpload =
  multer({ storage })
    .fields([
      { name: "coverImage", maxCount: 1 },
      // { name: "image", maxCount: 20 },

// 🌸 ADD Videos
      { name: "video", maxCount: 10 },
    ])

// 🌸 LOCATION CUSTOM IMAGES
const locationUpload =
  multer({ storage })
    .single("customImage")

module.exports = {
  profileUpload,
  tripUpload,
  placeUpload,
  placesOfPlaceUpload,
  locationUpload
}