import React, { useState } from "react";
import VendorSidebar from "../../components/ngo/NgoSidebar";
import VendorTopbar from "../../components/ngo/NgoTopbar";
import { useUser } from "@clerk/clerk-react";
import {
  FaEnvelope,
  FaPhone,
  FaCity,
  FaEdit,
  FaCheckCircle,
  FaTools
} from "react-icons/fa";
import { toast } from "react-toastify";


const VendorProfile = () => {
  const { user } = useUser();
  const [isEditing, setIsEditing] = useState(false);

  const [vendorData, setVendorData] = useState({
    name: user?.fullName || "Vendor Company",
    email: user?.primaryEmailAddress?.emailAddress,
    phone: "9876543210",
    city: "Mumbai",
    serviceType: "Electrical",
    image:
      user?.imageUrl ||
      "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  });

  const handleChange = (e) => {
    setVendorData({ ...vendorData, [e.target.name]: e.target.value });
  };

  const saveChanges = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully! ✅");
  };

  return (
    <div className="flex">
      <VendorSidebar />

      <div className="flex-1 bg-gray-50 min-h-screen p-4 md:p-6">
        <VendorTopbar />

        {/* HEADER CARD */}
        <div
          className="bg-white rounded-xl shadow border p-6 
          flex flex-col md:flex-row md:items-center gap-6 mb-10"
        >
          <img
            src={vendorData.image}
            alt="Vendor Logo"
            className="w-24 h-24 rounded-full object-cover border-4 border-green-600 shadow mx-auto md:mx-0"
          />

          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl font-bold text-green-700">
              {vendorData.name}
            </h1>
            <p className="text-gray-600">{vendorData.email}</p>
            <p className="text-sm text-gray-500 mt-1">
              Vendor Profile Overview
            </p>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-green-700 text-white px-5 py-2 rounded-md 
            hover:bg-green-800 transition flex items-center gap-2 mx-auto md:mx-0"
          >
            <FaEdit />
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {/* PROFILE DETAILS */}
        <div className="bg-white p-6 md:p-8 rounded-xl shadow border max-w-3xl mx-auto">

          {!isEditing ? (
            <>
              <h2 className="text-2xl font-bold text-green-700 mb-6 text-center md:text-left">
                Profile Details
              </h2>

              <div className="space-y-6">

                <div className="flex items-start gap-4">
                  <FaCheckCircle className="text-green-600 text-xl flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">Company Name</p>
                    <p className="text-lg font-semibold break-words">
                      {vendorData.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaEnvelope className="text-blue-600 text-xl flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">Email</p>
                    <p className="text-lg font-semibold break-words">
                      {vendorData.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaPhone className="text-green-600 text-xl flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">Phone</p>
                    <p className="text-lg font-semibold">
                      {vendorData.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaCity className="text-purple-600 text-xl flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">City</p>
                    <p className="text-lg font-semibold">
                      {vendorData.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaTools className="text-orange-600 text-xl flex-shrink-0" />
                  <div>
                    <p className="text-gray-500 text-sm">Service Type</p>
                    <p className="text-lg font-semibold">
                      {vendorData.serviceType}
                    </p>
                  </div>
                </div>

              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-green-700 mb-6 text-center md:text-left">
                Edit Profile
              </h2>

              <div className="space-y-5">

                <div>
                  <label className="font-semibold">Company Name</label>
                  <input
                    name="name"
                    value={vendorData.name}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mt-1 focus:ring-2 focus:ring-green-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold">Phone</label>
                  <input
                    name="phone"
                    value={vendorData.phone}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mt-1 focus:ring-2 focus:ring-green-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold">City</label>
                  <input
                    name="city"
                    value={vendorData.city}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mt-1 focus:ring-2 focus:ring-green-600 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold">Service Type</label>
                  <select
                    name="serviceType"
                    value={vendorData.serviceType}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mt-1 focus:ring-2 focus:ring-green-600 outline-none"
                  >
                    <option>Electrical</option>
                    <option>Plumbing</option>
                    <option>Cleaning</option>
                    <option>IT Support</option>
                    <option>General Maintenance</option>
                  </select>
                </div>

                <button
                  onClick={saveChanges}
                  className="w-full bg-green-700 text-white py-3 rounded-md 
                  text-lg font-semibold hover:bg-green-800 transition"
                >
                  Save Changes
                </button>

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default VendorProfile;
