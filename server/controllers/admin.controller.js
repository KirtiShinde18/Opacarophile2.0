const Profile = require("../models/Profile.js")
const cloud = require("../utils/cloud.js")
const path = require("path")

// ✅ CREATE PROFILE
exports.createProfile = async (req, res) => {
  try {

    let data = { ...req.body }

    // 🌸 upload image
    if (req.file) {

      const uploadRes =
        await cloud.uploader.upload(
          req.file.path
        )

      data.profileImage =
        uploadRes.secure_url
    }

    const existing =
      await Profile.findOne()

    // 🌸 update existing
    if (existing) {

      const updated =
        await Profile.findByIdAndUpdate(
          existing._id,
          data,
          { new: true }
        )

      return res.status(200).json({
        message:
          "Profile updated successfully",
        result: updated,
      })
    }

    // 🌸 create new
    const newProfile =
      await Profile.create(data)

    return res.status(201).json({
      message:
        "Profile created successfully",
      result: newProfile,
    })

  } catch (error) {

    console.log(error)

    return res.status(500).json({
      message:
        "Unable To Create Profile",
    })
  }
}

// 👀 READ PROFILE
exports.readProfile = async (req, res) => {
  try {

    const result =
      await Profile.find()

    res.status(200).json({
      message:
        "Profile read success",
      result,
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message:
        "Unable to read profile",
    })
  }
}

// 🔄 UPDATE PROFILE
exports.updateProfile = async (
  req,
  res
) => {
  try {

    const profile =
      await Profile.findOne()

    if (!profile) {
      return res.status(404).json({
        message:
          "Profile not found",
      })
    }

    let updateData = {
      ...req.body,
    }

    // 🌸 delete old image
    if (
      req.file &&
      profile.profileImage
    ) {

      const publicId =
        path
          .basename(
            profile.profileImage
          )
          .split(".")[0]

      await cloud.uploader.destroy(
        publicId
      )
    }

    // 🌸 upload new image
    if (req.file) {

      const uploadRes =
        await cloud.uploader.upload(
          req.file.path
        )

      updateData.profileImage =
        uploadRes.secure_url
    }

    // 🌸 update
    const updatedProfile =
      await Profile.findByIdAndUpdate(
        profile._id,
        updateData,
        { new: true }
      )

    return res.status(200).json({
      message:
        "Profile updated successfully",
      result: updatedProfile,
    })

  } catch (error) {

    console.log(error)

    return res.status(500).json({
      message:
        error.message,
    })
  }
}