import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTools, FaClipboardList, FaUsersCog, FaArrowRight } from "react-icons/fa";
import heroImg from "../assets/image1.png";
import AboutImg from "../assets/newHero.png";
import Navbar from "../components/navbar.jsx";
import images from "../assets/images.jpg";

const LandingPage = () => {
  const navigate = useNavigate();
  // updated 
  return (
    <div className="w-full min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative w-full min-h-[80vh] bg-cover bg-center bg-no-repeat flex items-center"
        // style={{
        //   backgroundImage: `url(${AboutImg})`,
        // }}
      >
        <div className="absolute inset-0 bg-black/40 md:bg-black/20"></div>

        <div className="relative w-full py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white md:text-green-800 leading-tight drop-shadow-lg">
              Smart Facility <br /> Request Management System
            </h2>

            <p className="text-base md:text-lg text-white md:text-gray-700 mt-4 max-w-2xl drop-shadow">
              Raise facility issues instantly, assign vendors efficiently,
              and track resolution status in real-time — all in one platform.
            </p>

            <div className="mt-8 flex space-x-4">
              <Link
                to="/"
                className="bg-green-700 text-white px-6 py-3 rounded-md text-lg hover:bg-green-800 transition inline-flex items-center gap-2"
              >
                Get Started <FaArrowRight />
              </Link>

              <a
                href="#about"
                className="border border-white md:border-green-700 px-6 py-3 rounded-md text-lg 
                text-white md:text-green-700 hover:bg-green-700 hover:text-white transition"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16" id="how-it-works">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
            How It Works
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div
              onClick={() => navigate("/ReportIncident")}
              className="bg-gray-100 p-8 rounded-lg shadow hover:shadow-lg transition text-center cursor-pointer"
            >
              <FaClipboardList className="text-green-700 text-5xl mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800">
                Raise Request
              </h4>
              <p className="text-gray-600 mt-2">
                Submit maintenance or facility issues quickly through a simple form.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-lg shadow hover:shadow-lg transition text-center">
              <FaUsersCog className="text-green-700 text-5xl mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800">
                Assign Vendor
              </h4>
              <p className="text-gray-600 mt-2">
                Admin assigns verified vendors to handle specific facility tasks.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-lg shadow hover:shadow-lg transition text-center">
              <FaTools className="text-green-700 text-5xl mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-800">
                Track Resolution
              </h4>
              <p className="text-gray-600 mt-2">
                Monitor request status from Pending to Completed in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <img src={images} alt="About" className="w-full drop-shadow-xl" />
        </div>

        <div>
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            About FacilityDesk
          </h3>
          <p className="text-gray-600 leading-relaxed">
            FacilityDesk is a centralized facility management system designed
            for offices, campuses, and residential societies. It streamlines
            maintenance operations by enabling users to raise service requests,
            admins to assign vendors, and vendors to update task completion.
          </p>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li>✔ Role-Based Access (User, Admin, Vendor)</li>
            <li>✔ Real-Time Request Tracking</li>
            <li>✔ Vendor Assignment System</li>
            <li>✔ Secure JWT Authentication</li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-8 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex justify-between">
          <p>© 2026 FacilityDesk. All rights reserved.</p>
          <div className="space-x-6">
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
