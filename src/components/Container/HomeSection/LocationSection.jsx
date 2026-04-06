import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import loc1 from "../../../assets/location1.svg";
import loc2 from "../../../assets/location2.svg";
import loc3 from "../../../assets/location3.svg";
import loc6 from "../../../assets/location4.svg";
import loc7 from "../../../assets/location5.svg";
import loc5 from "../../../assets/location6.svg";
import loc4 from "../../../assets/location7.svg";

const locations = [
  { img: loc1, name: "Karnataka" },
  { img: loc2, name: "Karnataka" },
  { img: loc3, name: "Karnataka" },
  { img: loc4, name: "Karnataka" },
  { img: loc5, name: "Karnataka" },
  { img: loc6, name: "Karnataka" },
  { img: loc7, name: "Karnataka" },
];

const LocationSection = () => {
  return (
    <section className="bg-[#F5F5F5] pb-16 px-4 md:px-20 text-center">

      {/* Title */}
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">
        Our Locations
      </h2>

      {/* Description */}
      <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base mb-12">
        We are available across major cities, ensuring a smooth and reliable car rental
        experience wherever you travel. From busy urban hubs to popular tourist
        destinations, our services are always within reach.
      </p>

      {/* ✅ DESKTOP GRID */}
      <div className="hidden md:flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {locations.map((loc, index) => (
          <div key={index} className="flex flex-col items-center group cursor-pointer">
            <img
              src={loc.img}
              alt={loc.name}
              className="h-16 md:h-20 object-contain transition duration-300 group-hover:scale-110"
            />
            <p className="text-xs md:text-sm mt-3 text-gray-700">
              {loc.name}
            </p>
          </div>
        ))}
      </div>

      {/* ✅ MOBILE AUTO CAROUSEL */}
      <div className="md:hidden">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={2.5}
          loop={true}
          speed={800}
          autoplay={{
            delay: 1500, // 🔥 smooth auto slide
            disableOnInteraction: false,
          }}
        >
          {locations.map((loc, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center">
                <img
                  src={loc.img}
                  alt={loc.name}
                  className="h-14 object-contain"
                />
                <p className="text-xs mt-2 text-gray-700">
                  {loc.name}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </section>
  );
};

export default LocationSection;