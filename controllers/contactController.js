import Contact from "../models/Contact.js";

export const submitContactForm = async (req, res) => {
  try {
    const { name, email, contactNumber, companyName, service, message } = req.body;

    const contact = new Contact({
      name,
      email,
      contactNumber,
      companyName,
      service,
      message,
    });

    await contact.save();
    res.status(201).json({ success: true, message: "Form submitted successfully!" });

  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};
