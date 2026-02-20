import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema(
  {
    // 👤 User Info
    createdById: { type: String, required: true }, // Clerk user id
    createdByName: { type: String },
    createdByEmail: { type: String },

    // 📝 Request Details
    title: { type: String, required: true },
    description: { type: String, required: true },

    category: {
      type: String,
      enum: ["Electrical", "Plumbing", "Cleaning", "IT Support", "Other"],
      required: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },

    imageUrl: { type: String },

    // 📍 Location
    location: {
      building: String,
      floor: String,
      room: String,
      lat: Number,
      lng: Number,
    },

    // 🔄 Workflow
    status: {
      type: String,
      enum: ["Pending", "Assigned", "Accepted", "In Progress", "Completed"],
      default: "Pending",
    },

    assignedVendorId: {
      type: String, // Vendor Clerk ID
      default: null,
    },

    // For NGO/vendor assignment (some controllers use `assignedNgo`)
    assignedNgo: {
      type: String,
      default: null,
    },

    assignedAt: Date,
    completedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Request", RequestSchema);
