import React, { useEffect, useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaSearch,
  FaStar,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import { useUser } from "@clerk/clerk-react";
import useApi from "../utils/api";

const Vendors = () => {
  const { isSignedIn } = useUser();
  const api = useApi();

  const [search, setSearch] = useState("");
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const getImageUrl = (url, name) => {
    if (url && url.toString().trim() !== "") {
      return url
        .toString()
        .replace("http//", "http://")
        .replace("https//", "https://");
    }

    const seed = encodeURIComponent((name || "Vendor").trim());
    return `https://avatars.dicebear.com/api/initials/${seed}.svg?background=%23dcfce7&color=%23016634`;
  };

  // Fetch Vendors
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get("/api/vendors");
        setVendors(res.data || []);
      } catch (err) {
        console.error("Fetch vendors error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, []);

  // Search filter
  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.companyName?.toLowerCase().includes(search.toLowerCase()) ||
      vendor.city?.toLowerCase().includes(search.toLowerCase()) ||
      vendor.serviceType?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="bg-green-50 border-b-2 border-green-200 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-green-700 mb-4">
            Become a Service Vendor
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto text-lg mb-8">
            Join FacilityDesk as a verified service provider and handle
            maintenance requests efficiently.
          </p>

          <Link
            to={isSignedIn ? "/apply-vendor" : "/login?redirect=/apply-vendor"}
            className="bg-green-700 text-white px-10 py-4 rounded-lg text-lg shadow hover:bg-green-800 transition"
          >
            Apply as Vendor
          </Link>

          <p className="text-gray-500 text-sm mt-4">
            Vendor approval typically takes 24–48 hours.
          </p>
        </div>
      </section>

      {/* ================= VENDOR LIST ================= */}
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
            Our Verified Vendors
          </h2>

          <p className="text-center max-w-2xl mx-auto text-gray-600 mb-10">
            Trusted professionals providing quality facility services.
          </p>

          {/* Search */}
          <div className="flex items-center max-w-lg mx-auto bg-white shadow p-3 rounded-lg mb-8 border">
            <FaSearch className="text-gray-500 text-xl mr-3" />
            <input
              type="text"
              placeholder="Search vendor by name, city or service..."
              className="w-full outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Loading */}
          {loading && (
            <p className="text-center text-gray-600">Loading Vendors...</p>
          )}

          {/* Vendor Cards */}
          {!loading && filteredVendors.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredVendors.map((vendor) => (
                <div
                  key={vendor._id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5 border"
                >
                  <img
                    src={getImageUrl(vendor.imageUrl, vendor.companyName)}
                    alt={vendor.companyName}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />

                  <h3 className="text-xl font-bold text-gray-800">
                    {vendor.companyName}
                  </h3>

                  <p className="flex items-center gap-2 text-gray-600 mt-2">
                    <FaMapMarkerAlt className="text-red-500" /> {vendor.city}
                  </p>

                  <p className="flex items-center gap-2 text-green-700 mt-2 font-semibold">
                    <FaTools /> {vendor.serviceType}
                  </p>

                  <p className="flex items-center gap-2 mt-2 text-yellow-600 font-semibold">
                    <FaStar /> {vendor.rating || "4.5"} / 5.0
                  </p>

                  <div className="my-4 border-t"></div>

                  <div className="space-y-2 text-gray-700">
                    <p className="flex items-center gap-2">
                      <FaPhoneAlt className="text-green-700" />
                      {vendor.phone || "N/A"}
                    </p>

                    <p className="flex items-center gap-2">
                      <FaEnvelope className="text-green-700" />
                      {vendor.email || "N/A"}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <a
                      href={`tel:${vendor.phone}`}
                      className="flex-1 bg-green-700 text-white py-2 rounded-md hover:bg-green-800 transition text-center"
                    >
                      Call
                    </a>

                    <a
                      href={`mailto:${vendor.email}`}
                      className="flex-1 border border-green-700 text-green-700 py-2 rounded-md hover:bg-green-700 hover:text-white transition text-center"
                    >
                      Email
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && filteredVendors.length === 0 && (
            <p className="text-center text-gray-500 mt-10">
              No vendors found for “{search}”.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Vendors;
