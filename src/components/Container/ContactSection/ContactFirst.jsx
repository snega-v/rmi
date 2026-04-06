import React from "react";
import { motion } from "framer-motion";

import emailIcon from "../../../assets/email.svg";
import phoneIcon from "../../../assets/phone.svg";
import locationIcon from "../../../assets/address.svg";

const ContactFirst = () => {
  return (
    <section className="w-full py-16 px-6 md:px-20 bg-gray-100">

      <motion.div
        className="hidden md:grid grid-cols-3 gap-6 mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false }}
      >
        {/* Email */}
        <div className="flex items-center gap-4 border-r pr-6">
          <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full">
            <img src={emailIcon} alt="email" className="w-5 h-5 object-contain" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-gray-900 font-medium">
              royalmilesindia@gmail.com
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4 border-r pr-6">
          <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full">
            <img src={phoneIcon} alt="phone" className="w-5 h-5 object-contain" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="text-gray-900 font-medium">1234567890</p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center bg-gray-200 rounded-full">
            <img src={locationIcon} alt="location" className="w-5 h-5 object-contain" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Address</p>
            <p className="text-gray-900 font-medium">
              123, Anna Salai, Teynampet, Chennai, Tamil Nadu 600018
            </p>
          </div>
        </div>
      </motion.div>

      {/* MAIN SECTION */}
      <div className="flex flex-col md:flex-row gap-10">

        {/* FORM (No animation) */}
        <div className="flex-1 w-full order-1">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
            Send us a message
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-md bg-gray-200 outline-none"
            />
            <input
              type="text"
              placeholder="Phone"
              className="w-full p-3 rounded-md bg-gray-200 outline-none"
            />
            <input
              type="text"
              placeholder="Pick Up Location"
              className="w-full p-3 rounded-md bg-gray-200 outline-none"
            />
            <textarea
              placeholder="Enter your message"
              rows="4"
              className="w-full p-3 rounded-md bg-gray-200 outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 rounded-md bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-medium"
            >
              Submit
            </button>
          </form>
        </div>

        {/* MAP */}
        <motion.div
          className="flex-1 w-full order-3 md:order-2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false }}
        >
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Chennai&output=embed"
            className="w-full h-[300px] md:h-[400px] rounded-lg border-0"
            loading="lazy"
          ></iframe>
        </motion.div>

      </div>

      {/* MOBILE CONTACT INFO (Below form) */}
      <motion.div
        className="mt-10 grid grid-cols-1 gap-6 md:hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false }}
      >
        {/* Email */}
        <div className="flex items-center gap-4">
          <img src={emailIcon} alt="email" className="w-6 h-6" />
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-gray-900 font-medium">
              royalmilesindia@gmail.com
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4">
          <img src={phoneIcon} alt="phone" className="w-6 h-6" />
          <div>
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="text-gray-900 font-medium">1234567890</p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-center gap-4">
          <img src={locationIcon} alt="location" className="w-6 h-6" />
          <div>
            <p className="text-sm text-gray-500">Address</p>
            <p className="text-gray-900 font-medium">
              123, Anna Salai, Teynampet, Chennai, Tamil Nadu 600018
            </p>
          </div>
        </div>
      </motion.div>

    </section>
  );
};

export default ContactFirst;