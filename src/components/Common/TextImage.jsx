"use client";

import React from "react";
import { motion } from "framer-motion";

const TextImage = ({ sections = [] }) => {
  return (
    <section className="w-full py-16 px-6 md:px-20 bg-gray-100">
      <div className="space-y-16">
        {sections.map((item, index) => {
          const isReverse =
            sections.length > 1 && index % 2 !== 0;

          return (
            <motion.div
              key={index}
              className={`flex flex-col md:flex-row items-stretch gap-10 md:min-h-[400px] ${
                isReverse ? "md:flex-row-reverse" : ""
              }`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.3 }}
            >
              
              {/* TEXT → FIRST IN MOBILE */}
              <motion.div
                className="flex-1 w-full order-1 md:order-none flex flex-col justify-center h-full"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: false }}
              >
                <h2 className="text-2xl font-epilogue md:text-3xl 2xl:text-[32px] font-semibold text-gray-900 mb-4">
                  {item.title}
                </h2>

                <p className="text-[#333333] font-roboto font-normal mb-6 md:text-[20px] leading-relaxed">
                  {item.description}
                </p>

                {item.stats && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {item.stats.map((stat, i) => (
                      <motion.div
                        key={i}
                        className="pb-4 border-b border-gray-400 w-full"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                        viewport={{ once: false }}
                      >
                        <h3 className="font-medium font-epilogue text-[#000000] text-base md:text-[20px]">
                          {stat.value}
                        </h3>
                        <p className="text-sm font-medium font-epilogue text-[#000000] md:text-[20px]">
                          {stat.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Divider (mobile only) */}
                <div className="block md:hidden w-full h-[1px] bg-gray-300 mt-6"></div>
              </motion.div>

              {/* IMAGE → LAST IN MOBILE */}
              <motion.div
                className="flex-1 w-full order-2 md:order-none h-full"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: false }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-xl"
                />
              </motion.div>

            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default TextImage;