const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  try {
    const { fullName, email, description } = req.body;

    if (!fullName || !email || !description) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newContact = new Contact({
      fullName,
      email,
      description,
    });

    await newContact.save();

    res.status(201).json({
      success: true,
      message: "Contact submitted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
