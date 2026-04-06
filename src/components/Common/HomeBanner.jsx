"use client";
import React from "react";
import heroImg from "../../assets/banner.png";
import BrandCarousel from "../Container/HomeSection/BrandCarousel";

const HomeBanner = () => {
  return (
    <section
      className="relative w-full bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${heroImg})` }}
    >

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="hidden md:flex relative z-10 items-center justify-end h-full px-20 pt-40">

        <div className="
          w-full 
          max-w-[36%]  
          flex flex-col justify-between
          bg-white/10 backdrop-blur-xl 
          border border-white/20 
          p-8 
          rounded-2xl 
          text-white 
          shadow-2xl
        ">

          <div>
            <h2 className="text-[24px] font-bold mb-2 leading-tight">
              Map Your Next <br /> Big Adventure
            </h2>

            <p className="text-sm text-gray-300 mb-6">
              Explore every road with the perfect rental car made just for your journey
            </p>
          </div>

          <form className="space-y-6">
            <input className="w-full bg-transparent border-b border-white/50 outline-none" placeholder="Full Name" />
            <input className="w-full bg-transparent border-b border-white/50 outline-none" placeholder="Phone Number" />
            <input className="w-full bg-transparent border-b border-white/50 outline-none" placeholder="Pick Up Location" />
            <textarea rows="1" className="w-full bg-transparent border-b border-white/50 outline-none" placeholder="Message" />

            <button className="w-full bg-[#CCA875] text-black py-3 rounded-md">
              Send
            </button>
          </form>
        </div>

      </div>

      {/* ✅ MOBILE FORM */}
      <div className="md:hidden relative z-10 flex flex-col justify-end h-full px-4 pb-24">

        <div className="
          w-full 
          mt-40
          bg-white/10 backdrop-blur-xl 
          border border-white/20 
          p-6 
          rounded-2xl 
          text-white 
          shadow-2xl
        ">

          <h2 className="text-2xl font-bold mb-2 leading-tight">
            Map Your Next <br /> Big Adventure
          </h2>

          <p className="text-sm text-gray-300 mb-6">
            Explore every road with the perfect rental car made just for your journey
          </p>

          <form className="space-y-6">
            <input placeholder="Full Name" className="w-full bg-transparent border-b border-white/50 outline-none" />
            <input placeholder="Phone Number" className="w-full bg-transparent border-b border-white/50 outline-none" />
            <input placeholder="Pick Up Location" className="w-full bg-transparent border-b border-white/50 outline-none" />
            <textarea placeholder="Message" rows="1" className="w-full bg-transparent border-b border-white/50 outline-none" />

            <button className="w-full bg-[#CCA875] text-black py-3 rounded-md">
              Send
            </button>
          </form>

        </div>

      </div>

      {/* 🔥 BRAND CAROUSEL (BOTTOM FIXED INSIDE BANNER) */}
      <div className="">
        <BrandCarousel />
      </div>

    </section>
  );
};

export default HomeBanner;