import express from "express";
import { submitContactForm } from "../controllers/contactController.js";

const router = express.Router();

// POST route to store form data
router.post("/submit", submitContactForm);

export default router;
