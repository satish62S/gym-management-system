import { Contact } from "../models/index.js";

const createContactController = async (req, res) => {
  try {
    const { name, email, city, phone, message } = req.body;
    if (!name || !email || !city || !phone || !message) return res.json({ message: "All fields are Required" });
    const newContact = await Contact.create({ name, email, city, phone, message });
    return res.status(201).json({ message: "new Query Submitted Sucessfully", success: true, newContact });
  } catch (error) {
    res.status(500).json({ success: false, message: "error in submitting query", error });
  }
};

const getAllContactController = async (req, res) => {
  try {
    const contact = await Contact.findAll();
    return res.status(200).json({ success: true, message: "All plans accessed successfully", contact });
  } catch (err) {
    res.status(500).json({ success: false, message: "error in accessing all contacts" });
  }
};

const contactCountController = async (req, res) => {
  try {
    const total = await Contact.count();
    res.status(200).json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, error, message: "Error in total Contact Count" });
  }
};

export { createContactController, contactCountController, getAllContactController };
