import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    contactNumber: { type: String },
    companyName: { type: String },
    service: { type: String },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["Pending", "Contacted"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
