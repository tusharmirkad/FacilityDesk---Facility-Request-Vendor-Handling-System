import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
// import logo from "../assets/animal.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <header className="w-full bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          {/* Logo + Title */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg shadow-md">
              <span className="text-white text-lg font-bold">🏢</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                Facility Desk
              </h1>
              <span className="text-xs text-gray-500 font-medium -mt-1">Smart Facility Management</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="space-x-8 text-gray-700 font-medium hidden md:flex">
            <Link to="/">Home</Link>
            <Link to="/ReportIncident">Report</Link>
            <Link to="/my-reports">My Reports</Link>
            <Link to="/ngos">Vendors</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          {/* Right Side (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <SignedOut>
              <Link
                to="/login"
                className="border border-green-700 text-green-700 px-4 py-2 rounded-md hover:bg-green-700 hover:text-white transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-green-700 text-white px-4 py-2 rounded-md hover:bg-green-800 transition"
              >
                Register
              </Link>
            </SignedOut>

            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10",
                  },
                }}
                afterSignOutUrl="/"
              />
            </SignedIn>
          </div>

          {/* Hamburger (Mobile only) */}
          <button
            className="md:hidden text-3xl text-green-700"
            onClick={() => setIsOpen(true)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* ====================== */}
      {/* MOBILE SIDEBAR ONLY   */}
      {/* ====================== */}
      <div
        className={`fixed top-0 left-0 w-64 h-full bg-white shadow-xl z-50
        transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6">
          {/* Close Button */}
          <button
            className="text-2xl text-gray-600 float-right"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>

          {/* Logo + Title */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg shadow-md">
              <span className="text-white text-lg font-bold">🏢</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                Facility Desk
              </h2>
              <span className="text-xs text-gray-500 font-medium -mt-1">Smart Facility Management</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-5 text-lg mt-6 text-gray-700">
            <Link to="/" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/ReportIncident" onClick={() => setIsOpen(false)}>
              Report
            </Link>
            <Link to="/my-reports" onClick={() => setIsOpen(false)}>
              My Reports
            </Link>
            <Link to="/ngos" onClick={() => setIsOpen(false)}>
              Vendors
            </Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="mt-8">
            <SignedOut>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center border border-green-700 text-green-700 py-2 rounded-md"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-green-700 text-white py-2 rounded-md mt-3"
              >
                Register
              </Link>
            </SignedOut>

            <SignedIn>
              <div className="mt-4">
                <UserButton afterSignOutUrl="/" />
              </div>
            </SignedIn>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
