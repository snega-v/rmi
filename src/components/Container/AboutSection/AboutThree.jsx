import React from "react";
import { motion } from "framer-motion";


import icon1 from "../../../assets/search-bar.png";
import icon2 from "../../../assets/car.png";
import icon3 from "../../../assets/valet.png";
import icon4 from "../../../assets/transparency.png";
import icon5 from "../../../assets/center.png";
import icon6 from "../../../assets/complete.png";

const AboutThree = () => {
  const features = [
    {
      icon: icon1,
      text: "Easy booking process with quick response",
    },
    {
      icon: icon2,
      text: "Well-maintained vehicles for safe travel",
    },
    {
      icon: icon3,
      text: "Experienced and polite drivers",
    },
    {
      icon: icon4,
      text: "Transparent pricing with no hidden charges",
    },
    {
      icon: icon5,
      text: "Support available anytime during your journey",
    },
    {
      icon: icon6,
      text: "On-time pickup and drop commitment",
    },
  ];

  return (
    <section className="w-full py-16 px-6 md:px-20 bg-gray-100">
      
      {/* TITLE */}
      <motion.h2
        className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false }}
      >
        Why Choose Royal Miles India
      </motion.h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {features.map((item, index) => (
          <motion.div
            key={index}
            className="bg-[#E9EEFF] border border-[#0000001A] md:grid md:grid-rows-2 flex rounded-lg p-6  items-start gap-4 md:h-[280px]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: false }}
          >
            {/* ICON */}
            <img
              src={item.icon}
              alt="icon"
              className="w-10 h-10 object-contain"
            />

            {/* TEXT */}
            <p className="text-[#000000] md:text-[20px] 2xl:text-[24px]  text-sm md:text-base font-extrabold">
              {item.text} 
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AboutThree;