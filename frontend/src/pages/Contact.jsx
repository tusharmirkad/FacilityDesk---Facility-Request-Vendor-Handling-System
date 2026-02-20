import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTwitter,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import Navbar from "../components/navbar.jsx";
import useApi from "../utils/api";
import { toast } from "react-toastify";

const Contact = () => {
  const api = useApi();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields ❌");
      return;
    }

    setLoading(true);

    try {
      await api.post("/api/contact", form);
      toast.success("Message sent successfully! We'll contact you soon ✅");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact submission error:", error);
      toast.error(
        error.response?.data?.message || "Failed to send message ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-4xl font-bold text-green-700 text-center mb-10">
            Contact FacilityDesk
          </h1>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* LEFT - FORM */}
            <div className="bg-white shadow-lg rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Send Us a Message
              </h2>
              <p className="text-gray-600 mb-6">
                Have questions about facility requests, vendor onboarding, or system support?
                Our team is here to help.
              </p>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-md focus:ring-2 focus:ring-green-700"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-md focus:ring-2 focus:ring-green-700"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-md focus:ring-2 focus:ring-green-700"
                    placeholder="What’s your query about?"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full border p-3 rounded-md resize-none focus:ring-2 focus:ring-green-700"
                    placeholder="Write your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-700 text-white py-3 rounded-md text-lg font-semibold hover:bg-green-800 transition disabled:bg-gray-400"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* RIGHT - INFO */}
            <div className="flex flex-col space-y-8">

              <div className="bg-white shadow-lg rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">
                  Contact Information
                </h2>

                <div className="space-y-5 text-gray-700">
                  <p className="flex items-center gap-3">
                    <FaPhoneAlt className="text-green-700 text-xl" />
                    <span><strong>Support:</strong> +91 90000 00000</span>
                  </p>

                  <p className="flex items-center gap-3">
                    <FaEnvelope className="text-green-700 text-xl" />
                    <span><strong>Email:</strong> support@facilitydesk.com</span>
                  </p>

                  <p className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-green-700 text-xl" />
                    <span><strong>Head Office:</strong> Pune, Maharashtra</span>
                  </p>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold mb-2">Follow Us</h3>
                  <div className="flex gap-4 text-2xl text-green-700">
                    <FaFacebook className="cursor-pointer hover:text-green-900 transition" />
                    <FaTwitter className="cursor-pointer hover:text-green-900 transition" />
                    <FaInstagram className="cursor-pointer hover:text-green-900 transition" />
                  </div>
                </div>
              </div>

              {/* SUPPORT RESOURCES */}
              <div className="bg-white shadow-lg rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">
                  Support & Resources
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">

                  <div className="border p-4 rounded">
                    <h4 className="font-bold text-green-700">Raise a Ticket</h4>
                    <p className="text-gray-700">
                      Submit a facility issue directly from your dashboard.
                    </p>
                  </div>

                  <div className="border p-4 rounded">
                    <h4 className="font-bold text-green-700">Vendor Support</h4>
                    <p className="text-gray-700">
                      Vendors can track assignments and update request status.
                    </p>
                  </div>

                  <div className="border p-4 rounded">
                    <h4 className="font-bold text-green-700">Admin Help</h4>
                    <p className="text-gray-700">
                      Manage requests, assign vendors, and monitor operations.
                    </p>
                  </div>

                  <div className="border p-4 rounded">
                    <h4 className="font-bold text-green-700">System Guidelines</h4>
                    <ul className="text-sm text-gray-700 list-disc ml-5">
                      <li>Provide accurate location details.</li>
                      <li>Upload images for faster resolution.</li>
                      <li>Use priority wisely for urgent issues.</li>
                    </ul>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* FACILITY SUPPORT CONTACTS */}
          <div className="mt-14 bg-white shadow-md rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Regional Support Contacts
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">

              <div className="border p-4 rounded-md shadow-sm">
                <h3 className="text-lg font-semibold text-green-700">
                  Mumbai Operations
                </h3>
                <p>Phone: +91 91111 11111</p>
                <p>Available: 24/7</p>
              </div>

              <div className="border p-4 rounded-md shadow-sm">
                <h3 className="text-lg font-semibold text-green-700">
                  Pune Operations
                </h3>
                <p>Phone: +91 92222 22222</p>
                <p>Available: 9 AM - 6 PM</p>
              </div>

              <div className="border p-4 rounded-md shadow-sm">
                <h3 className="text-lg font-semibold text-green-700">
                  Nagpur Operations
                </h3>
                <p>Phone: +91 93333 33333</p>
                <p>Available: 9 AM - 6 PM</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Contact;
