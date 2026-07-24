import express from "express";

import {
  createLead,
  getLeads,
  updateLeadStatus,
} from "../controllers/leadController.js";

import auth from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public lead submission
router.post(
  "/",
  createLead
);

// Admin routes
router.get(
  "/",
  auth,
  getLeads
);

router.patch(
  "/:id",
  auth,
  updateLeadStatus
);

export default router;