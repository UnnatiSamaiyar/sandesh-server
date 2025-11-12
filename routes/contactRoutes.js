import express from "express";
import { submitContactForm, getAllContacts, updateStatus, deleteContact } from "../controllers/contactController.js";

const router = express.Router();

router.post("/submit", submitContactForm);
router.get("/all", getAllContacts);
router.patch("/status/:id", updateStatus);   // ✅ status update
router.delete("/delete/:id", deleteContact); // ✅ delete

export default router;
