import Request from "../models/Request.js";

// ================= CREATE REQUEST =================
export const createRequest = async (req, res) => {
  try {
    if (!req.auth?.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const {
      title,
      description,
      category,
      priority,
      locationNote,
      lat,
      lng,
      createdByName,
      createdByEmail,
    } = req.body;

    const createdById = req.auth.userId;

    const imageUrl = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : null;

    const request = await Request.create({
      createdById,
      createdByName,
      createdByEmail,
      title,
      description,
      category,
      priority,
      imageUrl,
      location: {
        building: locationNote,
        lat: lat ? Number(lat) : undefined,
        lng: lng ? Number(lng) : undefined,
      },
      status: "Pending",
      assignedVendorId: null,
    });

    res.status(201).json({ success: true, data: request });
  } catch (err) {
    console.error("Create request error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// ================= GET MY REQUESTS =================
export const getMyRequests = async (req, res) => {
  try {
    if (!req.auth?.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.auth.userId;

    const page = parseInt(req.query.page || "1");
    const limit = parseInt(req.query.limit || "20");
    const skip = (page - 1) * limit;

    const [total, requests] = await Promise.all([
      Request.countDocuments({ createdById: userId }),
      Request.find({ createdById: userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
    ]);

    res.json({ success: true, total, page, limit, data: requests });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= GET SINGLE REQUEST =================
export const getRequest = async (req, res) => {
  try {
    const r = await Request.findById(req.params.id);
    if (!r) return res.status(404).json({ message: "Not found" });

    res.json({ success: true, data: r });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= ASSIGN VENDOR =================
export const assignVendor = async (req, res) => {
  try {
    const { vendorId } = req.body;

    const r = await Request.findByIdAndUpdate(
      req.params.id,
      {
        assignedVendorId: vendorId,
        status: "Assigned",
        assignedAt: new Date(),
      },
      { new: true }
    );

    res.json({ success: true, data: r });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= UPDATE STATUS (Vendor) =================
export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const updateData = { status };

    if (status === "Completed") {
      updateData.completedAt = new Date();
    }

    const r = await Request.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ success: true, data: r });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= DELETE REQUEST =================
export const deleteRequest = async (req, res) => {
  try {
    const r = await Request.findById(req.params.id);
    if (!r) return res.status(404).json({ message: "Not found" });

    if (r.createdById !== req.auth.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await r.deleteOne();
    res.json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Backwards-compatible export names used by routes
export {
  createRequest as createReport,
  getMyRequests as getMyReports,
  getRequest as getReport,
  updateRequestStatus as updateReportStatus,
  deleteRequest as deleteReport,
  
};
