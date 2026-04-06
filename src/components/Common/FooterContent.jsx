import React from "react";

const FooterContent = ({
  bgImage,
  title,
  buttonText,
  onClick,
}) => {
  return (
    <>
      {/* Desktop View (unchanged) */}
      <section
        className="hidden md:flex relative w-full h-[500px] bg-cover bg-center items-center px-20"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 max-w-xl text-white">
          <h2 className="text-[40px] md:text-[56px] font-semibold leading-tight mb-6">
            {title}
          </h2>

          <button
            onClick={onClick}
            className="bg-gradient-to-r from-yellow-400 to-yellow-300 text-black px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
          >
            {buttonText}
          </button>
        </div>
      </section>

      {/* Mobile View (NEW) */}
      <section className="md:hidden w-full">
         <div className="bg-black text-white px-5 py-10 text-center">
          <h2 className="text-2xl font-epilogue font-semibold leading-snug mb-4">
            {title}
          </h2>

          <button
            onClick={onClick}
            className="w-full font-epilogue bg-gradient-to-r  from-[#CD9A2C] to-[#FDF38D] text-black px-5 py-5 rounded-xl font-medium text-sm"
          >
            {buttonText}
          </button>
        </div>
        
        {/* Image */}
        <div
  className="w-full h-[260px] bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${bgImage})` }}
></div>

        {/* Text BELOW image */}
       
      </section>
    </>
  );
};

export default FooterContent;