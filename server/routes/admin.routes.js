const { createProfile, readProfile, updateProfile, } = require("../controllers/admin.controller")

const { profileUpload,} = require("../utils/upload")

const router = require("express").Router()

router

  .post("/createProfile", profileUpload, createProfile)
  .get( "/readProfile", readProfile)
  .put( "/updateProfile", profileUpload, updateProfile)


module.exports = router