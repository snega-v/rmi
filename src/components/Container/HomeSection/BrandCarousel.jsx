"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";

// logos
import logo1 from "../../../assets/logo1.svg";
import logo2 from "../../../assets/logo2.svg";
import logo3 from "../../../assets/logo3.svg";
import logo4 from "../../../assets/logo4.svg";
import logo5 from "../../../assets/logo5.svg";
import logo6 from "../../../assets/logo6.svg";
import logo7 from "../../../assets/logo7.svg";
import logo8 from "../../../assets/logo8.svg";
import logo9 from "../../../assets/logo9.svg";
import logo10 from "../../../assets/logo10.svg";

const logos = [
  logo1, logo2, logo3, logo4, logo5,
  logo6, logo7, logo8, logo9, logo10
];

const BrandCarousel = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  const duplicated = [...logos, ...logos];

  // calculate width
  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.scrollWidth / 2);
    }
  }, []);

  // start animation
  useEffect(() => {
    if (!width) return;

    controls.set({ x: 0 });

    controls.start({
      x: -width,
      transition: {
        duration: 12,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [width, controls]);

  // 👉 pause
  const handlePause = () => {
    controls.stop();
  };

  // 👉 resume WITHOUT speed change
  const handleResume = () => {
    if (!ref.current) return;

    const currentX = ref.current.getBoundingClientRect().x;
    const parentX =
      ref.current.parentElement?.getBoundingClientRect().x || 0;

    const moved = Math.abs(currentX - parentX);
    const remaining = width - moved;

    const speed = width / 12; // constant speed

    controls
      .start({
        x: -width,
        transition: {
          duration: remaining / speed,
          ease: "linear",
        },
      })
      .then(() => {
        controls.set({ x: 0 });

        controls.start({
          x: -width,
          transition: {
            duration: 12,
            ease: "linear",
            repeat: Infinity,
          },
        });
      });
  };

  return (
    <div className="bg-black/70 md:px-20 backdrop-blur-sm mt-10 py-3 overflow-hidden">

      <div className="w-full overflow-hidden">

        <motion.div
          ref={ref}
          className="flex items-center gap-4 md:gap-6 w-max will-change-transform"
          animate={controls}
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
        >
          {duplicated.map((logo, i) => (
            <div
              key={i}
              className="
                flex-shrink-0
                w-[20vw]   
                md:w-auto
                flex justify-center items-center
              "
            >
              <img
                src={logo}
                alt="brand"
                className="
                  h-5 md:h-14
                  object-contain
                  opacity-80 hover:opacity-100
                  transition duration-300
                "
              />
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default BrandCarousel;