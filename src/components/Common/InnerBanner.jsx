import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const InnerBanner = ({
  title = "Default Title",
  breadcrumbs = [], // 👈 dynamic array
  image,
}) => {
  return (
    <div
      className="w-full h-[250px] md:h-[300px] bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${image})` }}
    >
      {/* Animated Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.5 }}
      >
        <motion.h1
          className="text-2xl md:text-[40px] 2xl:text-[50px] font-semibold"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: false }}
        >
          {title}
        </motion.h1>

        {/* Dynamic Breadcrumb */}
        <motion.div
          className="mt-2 text-sm md:text-base text-gray-300 flex items-center gap-2 flex-wrap justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: false }}
        >
          {breadcrumbs.map((item, index) => (
            <React.Fragment key={index}>
              {item.link ? (
                <Link to={item.link} className="text-[#FFFFFF8A] text-[20px] hover:text-white transition">
                  {item.name}
                </Link>
              ) : (
                <span className="text-white text-[20px]">{item.name}</span> 
              )}

              {index !== breadcrumbs.length - 1 && <span>/</span>}
            </React.Fragment>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default InnerBanner;