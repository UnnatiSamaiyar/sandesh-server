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


export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 }); 
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updated = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ success: false, message: "Not Found" });

    res.status(200).json({ success: true, message: "Status Updated", data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Contact.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ success: false, message: "Not Found" });

    res.status(200).json({ success: true, message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};
