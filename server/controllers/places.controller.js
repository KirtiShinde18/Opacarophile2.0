
const path = require("path")
const Places = require("../models/Places")
const PlacesOfPlace = require("../models/PlacesOfPlace")
const cloud = require("../utils/cloud")

// 🌸 CREATE PLACE
exports.createPlaces = async (req, res) => {
  try {
    let data = { ...req.body }

    // 🌸 upload cover image
    if (req.files?.coverImage?.length > 0) {
      const uploadCover = await cloud.uploader.upload(
        req.files.coverImage[0].path
      )

      data.coverImage = uploadCover.secure_url
      data.coverImagePublicId = uploadCover.public_id
    }

    // 🌸 upload multiple images
    // if (req.files?.image?.length > 0) {
    //   const uploadedImages = await Promise.all(
    //     req.files.image.map(async (file) => {
    //       const uploaded = await cloud.uploader.upload(file.path)

    //       return {
    //         url: uploaded.secure_url,
    //         public_id: uploaded.public_id,
    //       }
    //     })
    //   )

    //   data.image = uploadedImages
    // }

     // 🌸 upload videos
 if (req.files?.video?.length > 0) {
   const uploadedVideos = await Promise.all(
     req.files.video.map(async (file) => {
       const uploaded = await cloud.uploader.upload(file.path, {
         resource_type: "video",
         folder: "places/videos",
       })

       return {
         url: uploaded.secure_url,
         public_id: uploaded.public_id,
       }
     })
   )

   data.video = uploadedVideos
 }

    const result = await Places.create(data)

    return res.status(201).json({
      message: "Places created successfully 🎉",
      result,
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || "Unable to create Places ❌",
    })
  }
}


// 🌸 READ ALL PLACES
exports.readPlaces = async (req, res) => {
  try {
    const result = await Places.find().sort({ createdAt: -1 })

    return res.status(200).json({
      message: "Places fetched successfully 🎉",
      result,
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || "Unable to fetch Places ❌",
    })
  }
}


// 🌸 READ SINGLE PLACE
exports.readSinglePlaces = async (req, res) => {
  try {
    const result = await Places.findById(req.params.id)

    if (!result) {
      return res.status(404).json({
        message: "Place not found ❌",
      })
    }

    return res.status(200).json({
      message: "Place fetched successfully 🎉",
      result,
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || "Unable to fetch Place ❌",
    })
  }
}


// 🌸 UPDATE PLACE
exports.updatePlaces = async (req, res) => {
  try {
    const place = await Places.findById(req.params.id)

    if (!place) {
      return res.status(404).json({
        message: "Place not found ❌",
      })
    }

    let updateData = { ...req.body }

    // 🌸 update cover image
    if (req.files?.coverImage?.length > 0) {

      // delete old cover
      if (place.coverImagePublicId) {
        await cloud.uploader.destroy(place.coverImagePublicId)
      }

      const uploadCover = await cloud.uploader.upload(
        req.files.coverImage[0].path
      )

      updateData.coverImage = uploadCover.secure_url
      updateData.coverImagePublicId = uploadCover.public_id
    }

    // 🌸 update multiple images
    // if (req.files?.image?.length > 0) {

    //   // delete old images
    //   if (place.image?.length > 0) {
    //     await Promise.all(
    //       place.image.map(async (img) => {
    //         if (img.public_id) {
    //           await cloud.uploader.destroy(img.public_id)
    //         }
    //       })
    //     )
    //   }


    //   // upload new images
    //   const uploadedImages = await Promise.all(
    //     req.files.image.map(async (file) => {
    //       const uploaded = await cloud.uploader.upload(file.path)

    //       return {
    //         url: uploaded.secure_url,
    //         public_id: uploaded.public_id,
    //       }
    //     })
    //   )

    //   updateData.image = uploadedImages
    // }

     // 🌸 update videos
 if (req.files?.video?.length > 0) {

   // delete old videos
   if (place.video?.length > 0) {
     await Promise.all(
       place.video.map(async (vid) => {
         if (vid.public_id) {
           await cloud.uploader.destroy(vid.public_id, {
             resource_type: "video",
           })
         }
       })
     )
   }

   // upload new videos
   const uploadedVideos = await Promise.all(
     req.files.video.map(async (file) => {
       const uploaded = await cloud.uploader.upload(file.path, {
         resource_type: "video",
         folder: "places/videos",
       })

       return {
         url: uploaded.secure_url,
         public_id: uploaded.public_id,
       }
     })
   )

   updateData.video = uploadedVideos
 }

    const result = await Places.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )

    return res.status(200).json({
      message: "Place updated successfully 🎉",
      result,
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || "Unable to update Place ❌",
    })
  }
}


// 🌸 DELETE PLACE
exports.deletePlaces = async (req, res) => {
  try {
    const place = await Places.findById(req.params.id)

    if (!place) {
      return res.status(404).json({
        message: "Place not found ❌",
      })
    }

    // 🗑️ delete cover image
    if (place.coverImagePublicId) {
      await cloud.uploader.destroy(place.coverImagePublicId)
    }

    // 🗑️ delete all images
    // if (place.image?.length > 0) {
    //   await Promise.all(
    //     place.image.map(async (img) => {
    //       if (img.public_id) {
    //         await cloud.uploader.destroy(img.public_id)
    //       }
    //     })
    //   )
    // }

     // 🗑️ delete all videos
 if (place.video?.length > 0) {
   await Promise.all(
     place.video.map(async (vid) => {
       if (vid.public_id) {
         await cloud.uploader.destroy(vid.public_id, {
           resource_type: "video",
         })
       }
     })
   )
 }

    await Places.findByIdAndDelete(req.params.id)

    return res.status(200).json({
      message: "Place deleted successfully 🗑️",
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || "Unable to delete Place ❌",
    })
  }
}


// ----------------------------------------- PLACES OF PLACE -----------------------------------------

// 🌸 CREATE PlacesOfPlace
exports.createPlacesOfPlace = async (req, res) => {
  try {

    let data = { ...req.body }

    // 🌸 image upload
    const heroFile = req.files?.hero?.[0]
    if (heroFile) {
      const uploadRes = await cloud.uploader.upload(heroFile.path)
      data.hero = uploadRes.secure_url 
    }

    // 🌸 upload multiple images
    if (req.files?.image?.length > 0) {
      const uploadedImages = await Promise.all(
        req.files.image.map(async (file) => {
          const uploaded = await cloud.uploader.upload(file.path)

          return {
            url: uploaded.secure_url,
            public_id: uploaded.public_id,
          }
        })
      )

      data.image = uploadedImages
    }

    // 🌸 create places of place
    const result = await PlacesOfPlace.create(data)
    return res.status(201).json({message: "Places of place created successfully 🎉", result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to create Places of place ❌",})
  }
}

// 🌸 READ ALL PlacesOfPlace
exports.readPlacesOfPlace = async (req, res) => {
  try {

    const result = await PlacesOfPlace.find().sort({ createdAt: 1, })
    return res.status(200).json({ message: "Places of place fetched successfully 🎉", result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to fetch Places of place ❌",})
  }
}

// 🌸 READ SINGLE PlacesOfPlace
exports.readSinglePlacesOfPlace = async ( req, res) => {
  try {

    const result = await PlacesOfPlace.findById( req.params.id )

    if (!result) {
      return res.status(404).json({
        message:
          "Places of place not found ❌",
      })
    }

    return res.status(200).json({message: "Places of place fetched successfully 🎉", result,})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to fetch Places of place ❌",})
  }
}

// 🌸 UPDATE PlacesOfPlace
// exports.updatePlacesOfPlace = async ( req, res) => {
//   try {

//     const PlacesOfPlace = await PlacesOfPlace.findById( req.params.id )

//     if (!PlacesOfPlace) {
//       return res.status(404).json({ message:   "Places Of Place not found ❌",})
//     }

//     let updateData = {...req.body,}

//     // 🌸 delete old image
//     if ( req.file && PlacesOfPlace.hero) {

//       const publicId = path.basename( PlacesOfPlace.hero).split(".")[0]

//       await cloud.uploader.destroy( publicId)
//     }

//     // 🌸 upload new image
//     if (req.file) {

//       const uploadRes = await cloud.uploader.upload( req.file.path )
//       updateData.hero = uploadRes.secure_url
//     }

//     // 🌸 update
//     const result = await PlacesOfPlace.findByIdAndUpdate( req.params.id, updateData, { new: true } )

//     return res.status(200).json({message: "Places Of Place updated successfully 🎉",result,})

//   } catch (error) {
//     console.log(error)
//     return res.status(500).json({message:  error.message ||  "Unable to update Places Of Place ❌",})
//   }
// }
exports.updatePlacesOfPlace = async (req, res) => {
  try {

    const place = await PlacesOfPlace.findById(req.params.id)

    if (!place) {
      return res.status(404).json({
        message: "Places Of Place not found ❌",
      })
    }

    let updateData = { ...req.body }

    // delete old image
    const heroFile = req.files?.hero?.[0]
    if (heroFile && place.hero) {
      const publicId = path.basename(place.hero).split(".")[0]
      await cloud.uploader.destroy(publicId)
    }

    // upload new image
    if (heroFile) {
      const uploadRes = await cloud.uploader.upload(heroFile.path)
      updateData.hero = uploadRes.secure_url
    }

    // 🌸 update multiple images
    if (req.files?.image?.length > 0) {

      // delete old images
      if (place.image?.length > 0) {
        await Promise.all(
          place.image.map(async (img) => {
            if (img.public_id) {
              await cloud.uploader.destroy(img.public_id)
            }
          })
        )
      }


      // upload new images
      const uploadedImages = await Promise.all(
        req.files.image.map(async (file) => {
          const uploaded = await cloud.uploader.upload(file.path)

          return {
            url: uploaded.secure_url,
            public_id: uploaded.public_id,
          }
        })
      )

      updateData.image = uploadedImages
    }

    const result = await PlacesOfPlace.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        returnDocument: "after",
      }
    )

    return res.status(200).json({
      message: "Places Of Place updated successfully 🎉",
      result,
    })

  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: error.message || "Unable to update Places Of Place ❌",
    })
  }
}

// 🌸 DELETE PlacesOfPlace
exports.deletePlacesOfPlace = async ( req, res) => {
  try {

    const place = await PlacesOfPlace.findById( req.params.id )

    if (!place) { return res.status(404).json({  message:  "PlacesOfPlace not found ❌", })
    }

    // 🌸 delete cloudinary image
    if (place.hero) {
      const publicId = path.basename( place.hero ).split(".")[0]
      await cloud.uploader.destroy(publicId)
    }

        // 🗑️ delete all images
    if (place.image?.length > 0) {
      await Promise.all(
        place.image.map(async (img) => {
          if (img.public_id) {
            await cloud.uploader.destroy(img.public_id)
          }
        })
      )
    }

    await PlacesOfPlace.findByIdAndDelete(req.params.id)

    return res.status(200).json({message:  "PlacesOfPlace deleted successfully 🗑️",})

  } catch (error) {
    console.log(error)
    return res.status(500).json({message:  error.message ||  "Unable to delete PlacesOfPlace ❌",})
  }
}

