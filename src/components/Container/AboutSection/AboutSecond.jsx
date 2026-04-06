import React from "react";
import { motion } from "framer-motion";
import img from "../../../assets/premiumcar.png";

const AboutSecond = () => {
  const stats = [
    "20+ years of experience",
    "Professional drivers",
    "Clean and well-maintained vehicles",
    "Clear and fair pricing",
    "24/7 customer support",
    "Service available across India",
    "Strong handling of group and corporate travel",
  ];

  return (
    <section className="w-full py-16 px-6 md:px-20 bg-gray-100">
      <motion.div
        className="flex flex-col md:flex-row items-center gap-12"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false }}
      >
        {/* TEXT */}
        <motion.div
          className="flex-1 w-full order-1 md:order-2"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Complete Travel Solutions
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            We provide travel services that cover every part of your journey.
            Our goal is to make travel easy without confusion or stress. Our
            services include airport transfers, holiday travel, pilgrimage
            tours, corporate travel, group travel, and local and outstation
            trips. We operate across Tamil Nadu, South India, and major
            destinations across India.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((item, i) => (
              <motion.div
                key={i}
                className="pb-3 border-b border-gray-400"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                viewport={{ once: false }}
              >
                <p className="text-gray-900 text-sm md:text-base font-medium">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          className="flex-1 w-full order-2 md:order-1"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: false }}
        >
          <img
            src={img}
            alt="travel"
            className="w-full max-w-md mx-auto"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutSecond;