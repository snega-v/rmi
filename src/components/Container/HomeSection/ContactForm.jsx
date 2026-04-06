import React from "react";

const ContactForm = () => {
  return (
    <div className="
      w-full 
      max-w-full md:max-w-[36%]  
      mt-40 md:mt-0              
      mb-0 md:mb-20       
      md:h-[auto]  
      md:flex md:flex-col md:justify-between       
      bg-white/10 backdrop-blur-xl 
      border border-white/20 
      p-6 md:p-8 
      rounded-2xl 
      text-white 
      shadow-2xl
    ">

      <h2 className="text-2xl md:text-[24px] font-bold mb-2 leading-tight">
        Map Your Next <br /> Big Adventure
      </h2>

      <p className="text-sm text-gray-300 mb-6">
        Explore every road with the perfect rental car made just for your journey
      </p>

      <form className="space-y-6">

        {/* Full Name */}
        <div>
          <label className="text-sm text-gray-300 block">
            Full Name
          </label>
          <input
            type="text"
            className="w-full bg-transparent border-b border-white/50 focus:border-[#CCA875] outline-none"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="text-sm text-gray-300 block">
            Phone Number
          </label>
          <input
            type="text"
            className="w-full bg-transparent border-b border-white/50 focus:border-[#CCA875] outline-none"
          />
        </div>

   
        <div>
          <label className="text-sm text-gray-300 block">
            Pick Up Location
          </label>
          <input
            type="text"
            className="w-full bg-transparent border-b border-white/50 focus:border-[#CCA875] outline-none"
          />
        </div>

      
        <div>
          <label className="text-sm text-gray-300 block">
            Message
          </label>
          <textarea
            rows="1"
            className="w-full bg-transparent border-b border-white/50 focus:border-[#CCA875] outline-none resize-none"
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full cursor-pointer bg-[#CCA875] hover:bg-[#b89563] text-black font-semibold py-3 rounded-md transition duration-300"
        >
          Send
        </button>

      </form>
    </div>
  );
};

export default ContactForm;