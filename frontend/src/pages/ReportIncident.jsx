import React, { useState, useRef } from "react";
import { FaCamera, FaMapMarkerAlt } from "react-icons/fa";
import Navbar from "../components/navbar.jsx";
import useApi from "../utils/api";
import { toast } from "react-toastify";
import { useUser } from "@clerk/clerk-react";

const ReportIncident = () => {
  const api = useApi();
  const { user } = useUser();

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const initialForm = {
    title: "",
    category: "Electrical",
    priority: "Low",
    description: "",
    locationNote: "",
  };

  const [form, setForm] = useState(initialForm);
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({
          lat: Number(pos.coords.latitude),
          lng: Number(pos.coords.longitude),
        });
      });
    } else {
      toast.error("Geolocation not supported ❌");
    }
  };

  const handleSubmit = async () => {
    try {
      if (!form.title || !form.description) {
        toast.error("Please fill required fields ❌");
        return;
      }

      const fd = new FormData();

      fd.append("title", form.title);
      fd.append("category", form.category);
      fd.append("priority", form.priority);
      fd.append("description", form.description);
      fd.append("locationNote", form.locationNote);

      fd.append("lat", location.lat);
      fd.append("lng", location.lng);

      fd.append("createdByName", user?.fullName || "");
      fd.append("createdByEmail", user?.primaryEmailAddress?.emailAddress || "");

      if (imageFile) fd.append("image", imageFile);

      const res = await api.post("/api/requests", fd, {
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percent);
          }
        },
      });

      toast.success("Facility Request Submitted Successfully ✅");
      console.log(res.data);

      setForm(initialForm);
      setLocation({ lat: null, lng: null });
      setImageFile(null);
      setImagePreview(null);
      setUploadProgress(0);

      if (fileInputRef.current) fileInputRef.current.value = null;

    } catch (err) {
      toast.error("Failed to submit request ❌");
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-6 px-3 sm:py-10 sm:px-4">
        <div className="max-w-4xl mx-auto bg-white p-4 sm:p-8 rounded-lg shadow-md">

          <h1 className="text-2xl sm:text-3xl font-bold text-green-700 mb-6 text-center">
            Raise Facility Request
          </h1>

          <div className="space-y-4 sm:space-y-6">

            {/* Upload Photo */}
            <div>
              <label className="block text-sm sm:text-base text-gray-700 font-semibold mb-2">
                Upload Issue Image (Optional)
              </label>

              <div className="border-2 border-dashed border-gray-300 p-4 sm:p-6 rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-green-600 transition">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-md"
                  />
                ) : (
                  <div className="text-center">
                    <FaCamera className="text-4xl text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-500">Click to upload an image</p>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  id="photo-input"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                />

                <label
                  htmlFor="photo-input"
                  className="mt-4 bg-green-700 text-white py-2 px-4 rounded-md cursor-pointer hover:bg-green-800 transition"
                >
                  Choose File
                </label>
              </div>
            </div>

            {/* Request Title */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Request Title *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="e.g., AC not working in Meeting Room"
                className="w-full border border-gray-300 p-3 rounded-md"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                className="w-full border border-gray-300 p-3 rounded-md"
              >
                <option>Electrical</option>
                <option>Plumbing</option>
                <option>Cleaning</option>
                <option>IT Support</option>
                <option>Other</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value })
                }
                className="w-full border border-gray-300 p-3 rounded-md"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                rows="4"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe the issue in detail..."
                className="w-full border border-gray-300 p-3 rounded-md resize-none"
              ></textarea>
            </div>

            {/* Auto Location */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Fetch GPS Location (Optional)
              </label>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <button
                  onClick={fetchLocation}
                  className="flex items-center justify-center gap-2 bg-green-700 text-white px-4 py-2 rounded-md"
                >
                  <FaMapMarkerAlt /> Fetch My Location
                </button>

                <div className="text-gray-700">
                  {(location.lat && location.lng) ? (
                    <p>
                      <strong>Lat:</strong> {location.lat.toFixed(5)} |{" "}
                      <strong>Lng:</strong> {location.lng.toFixed(5)}
                    </p>
                  ) : (
                    <p className="text-gray-500">Location not fetched yet</p>
                  )}
                </div>
              </div>
            </div>

            {/* Manual Location */}
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Building / Room Number
              </label>
              <input
                type="text"
                value={form.locationNote}
                onChange={(e) =>
                  setForm({ ...form, locationNote: e.target.value })
                }
                placeholder="e.g., Block A – Floor 3 – Room 305"
                className="w-full border border-gray-300 p-3 rounded-md"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center pt-4">
              <button
                onClick={handleSubmit}
                className="w-full bg-green-700 text-white py-3 rounded-md text-lg font-medium hover:bg-green-800 transition"
              >
                Submit Facility Request
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default ReportIncident;
