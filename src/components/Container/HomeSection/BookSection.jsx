import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import image1 from "../../../assets/testimonial.svg";
import "swiper/css";

const steps = [
  {
    no: "01",
    iconimg: image1,
    title: "Browse and Choose",
    desc: "Explore our wide range of cars, compare features, and find the one that fits your trip.",
  },
  {
    no: "02",
    iconimg: image1,
    title: "Pick What Suits",
    desc: "Select a vehicle based on your travel plan, comfort needs, and number of passengers.",
  },
  {
    no: "03",
    iconimg: image1,
    title: "Book with Ease",
    desc: "Confirm your car in a few simple steps without delays or complicated booking process.",
  },
  {
    no: "04",
    iconimg: image1,
    title: "Drive with Peace",
    desc: "Enjoy a smooth journey with reliable cars, full support, and complete travel comfort.",
  },
];

const BookSection = () => {
  return (
    <section className="bg-[#F5F5F5] py-16 px-4 md:px-20">

      <h2 className="text-center font-epilogue text-xl md:text-3xl font-semibold mb-10">
        Book Your Car in Four Easy Steps
      </h2>

      <div className="hidden md:grid grid-cols-4 gap-4 mb-8">
        {steps.map((step, i) => (
          <div key={i} className="bg-[#EAEAEA] p-6 rounded-lg">
            <p className="text-xs text-[#000000] md:text-[17px] font-semibold mb-2">{step.no}</p>
            <h3 className="font-semibold text-lg mb-3 ">{step.title}</h3>
            <p className="text-sm text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* ================= MOBILE CAROUSEL ================= */}
      <div className="md:hidden mb-8">
        <Swiper spaceBetween={12} slidesPerView={1.2}>
          {steps.map((step, i) => (
            <SwiperSlide key={i}>
              <div className="bg-[#EAEAEA] p-5 rounded-lg h-full">
                <p className="text-xs text-gray-500 mb-2">{step.no}</p>
                <h3 className="font-semibold text-base mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ================= CTA BOX ================= */}
      <div className="bg-[#0D1F3A] rounded-xl px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left */}
        <div className="flex flex-col md:flex-row items-center md:items-center gap-4 text-white text-center md:text-left">

          {/* avatars */}
          <div className="flex justify-center md:justify-start -space-x-3">
            {steps.slice(0, 4).map((step, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-white"
              >
                <img
                  src={step.iconimg}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            <div className="w-6 h-8 mt-1 ms-2 rounded-[6px] bg-[#E5E5E5] border-2 border-white flex items-center justify-center text-xs font-semibold text-black">
              +1
            </div>
          </div>

          {/* text */}
          <p className="text-sm font-epilogue font-semibold md:text-base max-w-md md:whitespace-nowrap">
            Trusted by 6,000+ happy travelers for smooth and reliable journeys.
          </p>
        </div>

        {/* Button */}
        <button className="w-full md:w-auto bg-gradient-to-r font-semibold from-[#CD9A2C] to-[#FDF38D] text-black font-epilogue px-6 py-3 rounded-lg hover:opacity-90 transition">
          Start Your Ride
        </button>

      </div>

    </section>
  );
};

export default BookSection;