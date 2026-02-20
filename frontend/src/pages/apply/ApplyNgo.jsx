import React, { useState } from "react";
import { useUser } from "@clerk/clerk-react";
import Navbar from "../../components/navbar";
import useApi from "../../utils/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ApplyVendor = () => {
  const api = useApi();
  const navigate = useNavigate();
  const { user } = useUser();

  const [form, setForm] = useState({
    companyName: "",
    phone: "",
    city: "",
    address: "",
    serviceType: "",
    description: "",
    document: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const fd = new FormData();
      fd.append("companyName", form.companyName);
      fd.append("email", user?.primaryEmailAddress?.emailAddress || "");
      fd.append("phone", form.phone);
      fd.append("city", form.city);
      fd.append("address", form.address);
      fd.append("serviceType", form.serviceType);
      fd.append("description", form.description);

      if (form.document) {
        fd.append("document", form.document);
      }

      await api.post("/api/vendors/apply", fd);

      toast.success("Vendor application submitted successfully! ✅");

      setForm({
        companyName: "",
        phone: "",
        city: "",
        address: "",
        serviceType: "",
        description: "",
        document: null,
      });

      navigate("/vendor/pending-approval", { replace: true });

    } catch (error) {
      console.error("Apply Vendor error:", error);
      toast.error(
        error.response?.data?.message || "Failed to submit vendor application"
      );
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto bg-white p-8 shadow-lg rounded-lg mt-10">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
          Apply as Service Vendor
        </h1>

        <p className="text-gray-600 text-center mb-6">
          Fill the form below to join FacilityDesk as an approved service vendor.
        </p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="font-semibold">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="Enter company name"
              required
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>
            <input
              type="email"
              value={user?.primaryEmailAddress?.emailAddress}
              disabled
              className="w-full border p-3 rounded mt-1 bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="font-semibold">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="Contact number"
              required
            />
          </div>

          <div>
            <label className="font-semibold">City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="City"
              required
            />
          </div>

          <div>
            <label className="font-semibold">Office Address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="Company address"
              required
            ></textarea>
          </div>

          <div>
            <label className="font-semibold">Service Type</label>
            <select
              name="serviceType"
              value={form.serviceType}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              required
            >
              <option value="">Select Service Type</option>
              <option>Electrical</option>
              <option>Plumbing</option>
              <option>Cleaning</option>
              <option>IT Support</option>
              <option>General Maintenance</option>
            </select>
          </div>

          <div>
            <label className="font-semibold">Company Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              placeholder="Brief description about your services"
              required
            ></textarea>
          </div>

          <div>
            <label className="font-semibold">Upload License / Registration Proof</label>
            <input
              type="file"
              name="document"
              onChange={handleChange}
              className="w-full border p-3 rounded mt-1"
              required
            />
          </div>

          <button className="w-full bg-green-700 text-white p-3 rounded-md text-lg hover:bg-green-800 transition">
            Submit Application
          </button>
        </form>
      </div>
    </>
  );
};

export default ApplyVendor;
