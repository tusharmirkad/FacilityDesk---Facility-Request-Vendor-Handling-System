import express from "express";
import Ngo from "../models/Ngo.js";
import { requireAuth } from "../middlewares/auth.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

// PUBLIC: Get approved NGOs
router.get("/", async (req, res) => {
  try {
    const ngos = await Ngo.find({ status: "approved" }).sort({
      createdAt: -1,
    });

    // normalize fields for frontend
    const result = ngos.map((ngo) => ({
      _id: ngo._id,
      name: ngo.ngoName,
      city: ngo.city,
      phone: ngo.phone,
      email: ngo.email,
      rating: 4.5,
    }));

    res.json(result);
  } catch (error) {
    console.error("Fetch NGOs error:", error);
    res.status(500).json({ message: "Failed to fetch NGOs" });
  }
});

// Apply as vendor (requires authentication)
router.post("/apply", requireAuth, upload.single("document"), async (req, res) => {
  try {
    const { companyName, phone, city, address, serviceType, description, email } = req.body;

    const userId = req.auth?.userId;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const documentUrl = req.file ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}` : null;

    const ngo = await Ngo.create({
      userId,
      ngoName: companyName,
      email,
      phone,
      city,
      address,
      description,
      documentUrl,
      status: "pending",
    });

    res.status(201).json({ success: true, data: ngo });
  } catch (err) {
    console.error("Apply vendor error:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;

