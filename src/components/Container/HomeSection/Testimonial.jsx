import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

const testimonials = [
  { text: "Lorem ipsum dolor sit amet consectetur. In pellentesque enim eget sit consectetur. Id dictum commodo purus est tempus habitant in auctor. Scelerisque adipiscing cursus malesuada justo vel turpis aliquam ipsum sollicitudin. Fames dolor vel sit fusce lacus. Lectus risus scelerisque tortor amet. ", name: "Nithya, Chennai to Kannya Kumari", rating: 4 },
  { text: "Lorem ipsum dolor sit amet consectetur. In pellentesque enim eget sit consectetur. Id dictum commodo purus est tempus habitant in auctor. Scelerisque adipiscing cursus malesuada justo vel turpis aliquam ipsum sollicitudin. Fames dolor vel sit fusce lacus. Lectus risus scelerisque tortor amet. ", name: "Arun, Bangalore to Goa", rating: 5 },
  { text: "Lorem ipsum dolor sit amet consectetur. In pellentesque enim eget sit consectetur. Id dictum commodo purus est tempus habitant in auctor. Scelerisque adipiscing cursus malesuada justo vel turpis aliquam ipsum sollicitudin. Fames dolor vel sit fusce lacus. Lectus risus scelerisque tortor amet. ", name: "Priya, Madurai to Ooty", rating: 3 },
  { text: "Lorem ipsum dolor sit amet consectetur. In pellentesque enim eget sit consectetur. Id dictum commodo purus est tempus habitant in auctor. Scelerisque adipiscing cursus malesuada justo vel turpis aliquam ipsum sollicitudin. Fames dolor vel sit fusce lacus. Lectus risus scelerisque tortor amet. ", name: "Rahul, Chennai to Pondicherry", rating: 4 },
  { text: "Lorem ipsum dolor sit amet consectetur. In pellentesque enim eget sit consectetur. Id dictum commodo purus est tempus habitant in auctor. Scelerisque adipiscing cursus malesuada justo vel turpis aliquam ipsum sollicitudin. Fames dolor vel sit fusce lacus. Lectus risus scelerisque tortor amet. ", name: "Arun, Bangalore to Goa", rating: 5 },
  { text: "Lorem ipsum dolor sit amet consectetur. In pellentesque enim eget sit consectetur. Id dictum commodo purus est tempus habitant in auctor. Scelerisque adipiscing cursus malesuada justo vel turpis aliquam ipsum sollicitudin. Fames dolor vel sit fusce lacus. Lectus risus scelerisque tortor amet. ", name: "Priya, Madurai to Ooty", rating: 3 },
];

const Stars = ({ count }) => (
  <div className="flex gap-1 mt-3">
    {[...Array(5)].map((_, i) => (
      <span key={i} className={`text-lg ${i < count ? "text-yellow-400" : "text-gray-500"}`}>
        ★
      </span>
    ))}
  </div>
);

const Testimonial = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.scrollWidth / 2);
    }
  }, []);

  useEffect(() => {
    if (!width) return;

    controls.start({
      x: -width,
      transition: {
        duration: 25, // adjust speed
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [width, controls]);

  return (
    <section className="bg-[#0D1F3A] text-white py-36 px-4 md:px-20 overflow-hidden">

      <h2 className="text-center text-xl md:text-3xl font-semibold mb-12 max-w-3xl mx-auto leading-snug">
        Voices Behind Every Satisfied Journey – real stories from happy travelers.
      </h2>

      <div className="overflow-hidden">
        <motion.div
          ref={ref}
          className="flex gap-8"
          animate={controls}
          onMouseEnter={() => controls.stop()}
          onMouseLeave={() => {
            controls.start({
              x: -width,
              transition: { duration: 25, ease: "linear", repeat: Infinity },
            });
          }}
        >
          {[...testimonials, ...testimonials].map((item, index) => (
            <div
              key={index}
              className="min-w-[100%] md:min-w-[48%] lg:min-w-[32%]"
            >
              <div className="relative px-4 md:px-6">

                {index !== 0 && (
                  <div className="hidden md:block absolute left-0 top-0 h-full w-[1px] bg-white/20"></div>
                )}

                <p className="text-sm md:text-base text-white/80 leading-relaxed">
                  {item.text}
                </p>

                <p className="mt-6 text-yellow-400 text-sm font-medium">
                  {item.name}
                </p>

                <Stars count={item.rating} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
};

export default Testimonial;