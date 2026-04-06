import React from "react";

import img1 from "../../../assets/choose1.png";
import img2 from "../../../assets/choose2.png";
import img3 from "../../../assets/choose3.png";

const ChooseSection = () => {
  return (
    <section className="bg-[#F5F5F5] py-16 px-4 md:px-20">

      {/* Title */}
      <h2 className="text-center text-2xl md:text-4xl font-semibold mb-12">
        Why Choose Us for Your Car Rental Needs
      </h2>

      {/* ================= MOBILE VIEW ================= */}
      <div className="md:hidden flex flex-col gap-6">

        {/* TEXT */}
        <div className="bg-[#EDE5DB] p-5 rounded-xl">
          <h3 className="font-semibold text-base mb-2">
            Self-Drive and Chauffeur Services
          </h3>
          <p className="text-sm text-gray-600">
            Whether you love the thrill of driving yourself or prefer a professional driver,
            we have the perfect option ready for every kind of traveler
          </p>
        </div>

        {/* IMAGE 1 */}
        <div className="relative h-[250px] rounded-xl overflow-hidden">
          <img src={img3} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-end p-4">
            <div className="text-white">
              <h3 className="font-semibold text-base">
                Convenient Pickup and Drop-Off
              </h3>
              <p className="text-xs mt-1 opacity-90">
                Skip the long queues and complicated processes. Pick up your car
                from a nearby location and return it whenever your journey is done
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 2 */}
        <div className="relative h-[250px] rounded-xl overflow-hidden">
          <img src={img1} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-end p-4">
            <div className="text-white">
              <h3 className="font-semibold text-base">
                Well-Maintained Vehicles
              </h3>
              <p className="text-xs mt-1 opacity-90">
                Every single car in our fleet is regularly cleaned and inspected
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE 3 */}
        <div className="relative h-[250px] rounded-xl overflow-hidden">
          <img src={img2} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-end p-4">
            <div className="text-white">
              <h3 className="font-semibold text-base">
                Flexible Rental Plans
              </h3>
              <p className="text-xs mt-1 opacity-90">
                Plans that fit your schedule and travel needs
              </p>
            </div>
          </div>
        </div>

        {/* TEXT */}
        <div className="bg-[#DDE2EE] p-5 rounded-xl">
          <h3 className="font-semibold text-base mb-2">
            24/7 Customer Support
          </h3>
          <p className="text-sm text-gray-600">
            Our friendly support team is always just one call away
          </p>
        </div>

      </div>

      {/* ================= DESKTOP VIEW ================= */}
      <div className="hidden md:grid grid-cols-3 gap-6">

        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-6">

          {/* TEXT */}
          <div className="bg-[#EDE5DB] min-h-[320px] p-6 rounded-xl flex flex-col justify-end">
            <h3 className="font-semibold text-lg mb-2">
              Self-Drive and Chauffeur Services
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Whether you love the thrill of driving yourself or prefer a professional driver,
              we have the perfect option ready for every kind of traveler
            </p>
          </div>

          {/* IMAGE */}
          <div className="relative h-[480px] rounded-xl overflow-hidden">
            <img src={img3} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-5">
              <div className="text-white">
                <h3 className="font-semibold text-lg">
                  Convenient Pickup and Drop-Off
                </h3>
                <p className="text-xs mt-2 opacity-90">
                  Skip the long queues and complicated processes. Pick up your car
                  from a nearby location and return it whenever your journey is done
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* CENTER */}
        <div className="relative h-[820px] rounded-xl overflow-hidden">
          <img src={img1} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-end p-5">
            <div className="text-white">
              <h3 className="font-semibold text-lg">
                Well-Maintained Vehicles
              </h3>
              <p className="text-xs mt-2 opacity-90">
                Every single car in our fleet is regularly cleaned, fully serviced,
                and carefully inspected so you always travel with confidence
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex flex-col gap-6">

          {/* IMAGE */}
          <div className="relative h-[480px] rounded-xl overflow-hidden">
            <img src={img2} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-end p-5">
              <div className="text-white">
                <h3 className="font-semibold text-lg">
                  Flexible Rental Plans
                </h3>
                <p className="text-xs mt-2 opacity-90">
                  From a few hours to several days, we offer rental plans that easily
                  fit your schedule and travel needs
                </p>
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="bg-[#DDE2EE] min-h-[320px] p-6 rounded-xl flex flex-col justify-end">
            <h3 className="font-semibold text-lg mb-2">
              24/7 Customer Support
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              No matter what time it is or where you are on your journey, our friendly
              support team is always just one call away for you
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default ChooseSection;