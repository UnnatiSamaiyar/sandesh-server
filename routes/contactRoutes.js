import express from "express";
import { submitContactForm } from "../controllers/contactController.js";
import { getAllContacts } from "../controllers/contactController.js";

const router = express.Router();

// POST route to store form data
router.post("/submit", submitContactForm);
router.get("/all", getAllContacts);

export default router;
