import React from "react";
import { Link } from "react-router-dom";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import logo from "../../assets/logo.svg";

const Footer = () => {
  return (
    <footer className="bg-[#071A33] text-white pt-12">

      {/* Top Section */}
      <div className="px-4 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <img src={logo} alt="logo" className="h-12 mb-4" />
          <p className="text-sm text-gray-300 leading-relaxed">
            We provide premium car rental services designed for smooth, stylish,
            and stress-free trips. Whether it's a short getaway or a long journey,
            enjoy well-maintained vehicles, professional service, and complete comfort every mile of the way.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">QUICK LINKS</h3>
          <ul className="space-y-3 text-gray-300 text-sm">

            <li>
              <Link to="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-yellow-400 transition">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/models" className="hover:text-yellow-400 transition">
                Models
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-yellow-400 transition">
                Contact Us
              </Link>
            </li>

          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Social Links</h3>
          <ul className="space-y-3 text-gray-300 text-sm">

            <li>
              <a
                href="https://wa.me/911234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition"
              >
                WhatsApp
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition"
              >
                Instagram
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition"
              >
                Facebook
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-yellow-400 transition"
              >
                YouTube
              </a>
            </li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
          <ul className="space-y-4 text-gray-300 text-sm">

            {/* Phone */}
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-yellow-400" />
              <a
                href="tel:+911234567890"
                className="hover:text-yellow-400 transition"
              >
                +91 1234567890
              </a>
            </li>

            {/* Email */}
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-yellow-400" />
              <a
                href="mailto:royalmilesindia@gmail.com"
                className="hover:text-yellow-400 transition break-all"
              >
                royalmilesindia@gmail.com
              </a>
            </li>

            {/* Address */}
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-yellow-400 mt-1" />
              <a
                href="https://www.google.com/maps?q=Anna+Salai+Teynampet+Chennai"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition"
              >
                123, Anna Salai, Teynampet, Chennai, Tamil Nadu 600018
              </a>
            </li>

          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mt-10"></div>

      {/* Bottom */}
      <div className="px-4 md:px-20 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-3 text-center md:text-left">

        <p>2026 Royal Miles India. All rights reserved.</p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/privacy" className="hover:text-yellow-400 transition">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-yellow-400 transition">
            Terms of Services
          </Link>
        </div>

      </div>

    </footer>
  );
};

export default Footer;