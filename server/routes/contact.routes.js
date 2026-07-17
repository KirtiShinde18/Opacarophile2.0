const { createContact, getContacts, getContactById, deleteContact } = require("../controllers/contact.controller")

const router = require("express").Router()

router
    // contact
    .post("/createContact", createContact)
    .get("/readContacts", getContacts)
    .get("/readContact/:id", getContactById)
    .delete("/deleteContact/:id", deleteContact)

module.exports = router
