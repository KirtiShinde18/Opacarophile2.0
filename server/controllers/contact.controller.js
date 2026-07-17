const Contact = require("../models/Contact.js");
const { sendEmail } = require("../utils/email.js");
const { adminTemplate, userTemplate } = require("../utils/emailTemplates.js");

// ================================================ CONTACT ================================================


// 💬 CREATE CONTACT
exports.createContact = async (req , res) => {
  try {
    const { name, email, message, mobile, subject } = req.body
    await Contact.create({name , email, mobile, subject, message})

    // 📩 Admin email
    await sendEmail({
      email: process.env.EMAIL,
      subject: `New Contact Message: ${subject || 'No Subject'}`,
      mobile: "",
      message: adminTemplate({ name, email, mobile, message })
    })

    // 📩 User email
    await sendEmail({
      email: email,
      subject: "Thanks for contacting",
      mobile: "",
      message: userTemplate({ name, message })
    })

    res.status(201).json({message: "Contact Created Successfully 🎉"})
  } catch (error) {
    console.log(error);
    res.status(500).json({message: "Unable to Create Contact"})
  }
}

// 💬 GET ALL CONTACTS (With Search & Pagination)
exports.getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    
    // Build search query
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    
    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
      
    const total = await Contact.countDocuments(query);

    res.status(200).json({
      message: "Contacts fetched successfully",
      result: contacts,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to fetch contacts" });
  }
}

// 💬 GET SINGLE CONTACT
exports.getContactById = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.status(200).json({ message: "Contact fetched successfully", result: contact });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to fetch contact" });
  }
}

// 💬 DELETE CONTACT
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedContact = await Contact.findByIdAndDelete(id);
    if (!deletedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }
    res.status(200).json({ message: "Contact deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Unable to delete contact" });
  }
}