import express from "express";
import { requireAuth } from "../middlewares/auth.js";
import {
  createRescue,
  getPendingRescues,
  acceptRescue,
  updateStatus,
  getAllRescues,
} from "../controllers/rescueController.js";

const router = express.Router();

// Debugging: log rescue route requests
router.use((req, res, next) => {
  console.log(`[RescueRoutes] ${req.method} ${req.originalUrl}`);
  next();
});

// USER creates rescue request
router.post("/create", createRescue);

// NGO gets pending requests
router.get("/pending", getPendingRescues);

// NGO accepts rescue
router.put("/accept/:id", acceptRescue);

// NGO updates status (support multiple path formats and methods)
router.put("/status/:id", updateStatus);
router.put("/:id/status", updateStatus);
router.patch("/:id/status", updateStatus);

// ADMIN fetch all
router.get("/all", getAllRescues);

export default router;
