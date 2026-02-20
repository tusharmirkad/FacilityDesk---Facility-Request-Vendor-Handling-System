import Ngo from "../models/Ngo.js";
import RescueRequest from "../models/RescueRequest.js";
import { clerkClient } from "@clerk/clerk-sdk-node";

/* =============== GET DASHBOARD STATS =============== */
export const getAdminStats = async (req, res) => {
  try {
    console.log("getAdminStats called. req.auth:", req.auth || null);
    const totalNgos = await Ngo.countDocuments({ status: "approved" });
    const pendingNgos = await Ngo.countDocuments({ status: "pending" });
    // Count pending rescue requests
    const activeRequests = await RescueRequest.countDocuments({ status: "pending" });

    res.json({
      totalNgos,
      pendingNgos,
      activeRequests,
      platformHealth: "98%", // Just UI info, optional
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============== GET ALL PENDING NGOS =============== */
export const getPendingNgos = async (req, res) => {
  try {
    console.log("getPendingNgos called. req.auth:", req.auth || null);
    const pending = await Ngo.find({ status: "pending" });
    res.json(pending);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============== APPROVE NGO =============== */
export const approveNgo = async (req, res) => {
  try {
    const ngo = await Ngo.findById(req.params.id);

    if (!ngo) return res.status(404).json({ message: "NGO not found" });

    ngo.status = "approved";
    await ngo.save();

    // Update Clerk role
    await clerkClient.users.updateUser(ngo.userId, {
      publicMetadata: { role: "ngo" },
    });

    res.json({ message: "NGO approved" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============== REJECT NGO =============== */
export const rejectNgo = async (req, res) => {
  try {
    const ngo = await Ngo.findById(req.params.id);

    if (!ngo) return res.status(404).json({ message: "NGO not found" });

    ngo.status = "rejected";
    await ngo.save();

    res.json({ message: "NGO rejected" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============== RESCUE REQUESTS LIST =============== */
export const getAllRescueRequests = async (req, res) => {
  try {
    // Return rescue requests with their linked report populated
    const rescues = await RescueRequest.find()
      .sort({ createdAt: -1 })
      .populate("reportId");

    res.json(rescues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============== GET APPROVED NGOS =============== */
export const getApprovedNgos = async (req, res) => {
  try {
    const approved = await Ngo.find({ status: "approved" });
    res.json(approved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* =============== REMOVE NGO =============== */
export const removeNgo = async (req, res) => {
  try {
    const ngo = await Ngo.findById(req.params.id);

    if (!ngo) return res.status(404).json({ message: "NGO not found" });

    await Ngo.findByIdAndDelete(req.params.id);

    res.json({ message: "NGO removed successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
