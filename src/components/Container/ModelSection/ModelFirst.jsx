"use client";
import React, { useState } from "react";

// icons
import Tabimg1 from "../../../assets/Sedan.svg";
import Tabimg2 from "../../../assets/SUV.svg";
import Tabimg3 from "../../../assets/Hutchback.svg";
import Tabimg4 from "../../../assets/Minivan.svg";
import Tabimg5 from "../../../assets/Coupe.svg";
import Tabimg6 from "../../../assets/MPV.svg";
import Tabimg7 from "../../../assets/Pick.svg";

// images
import image1 from "../../../assets/car1.png";
import image2 from "../../../assets/car2.png";
import image3 from "../../../assets/car1.png";
import image4 from "../../../assets/car2.png";
import image5 from "../../../assets/car1.png";
import image6 from "../../../assets/car2.png";
import image7 from "../../../assets/car1.png";
import image8 from "../../../assets/car2.png";

import image9 from "../../../assets/car1.png";
import image10 from "../../../assets/car2.png";
import image11 from "../../../assets/car1.png";
import image12 from "../../../assets/car2.png";
import image13 from "../../../assets/car1.png";
import image14 from "../../../assets/car2.png";
import image15 from "../../../assets/car1.png";
import image16 from "../../../assets/car2.png";

import image17 from "../../../assets/car1.png";
import image18 from "../../../assets/car2.png";
import image19 from "../../../assets/car1.png";
import image20 from "../../../assets/car2.png";

import image21 from "../../../assets/car1.png";
import image22 from "../../../assets/car2.png";
import image23 from "../../../assets/car1.png";
import image24 from "../../../assets/car2.png";

import image25 from "../../../assets/car1.png";
import image26 from "../../../assets/car2.png";
import image27 from "../../../assets/car1.png";
import image28 from "../../../assets/car2.png";

import image29 from "../../../assets/car1.png";
import image30 from "../../../assets/car2.png";
import image31 from "../../../assets/car1.png";
import image32 from "../../../assets/car2.png";

import image33 from "../../../assets/car1.png";
import image34 from "../../../assets/car2.png";
import image35 from "../../../assets/car1.png";
import image36 from "../../../assets/car2.png";

const tabs = [
  { name: "Sedan", icon: Tabimg1 },
  { name: "SUV 3 Doors", icon: Tabimg2 },
  { name: "Hutchback 5 doors", icon: Tabimg3 },
  { name: "Minivan", icon: Tabimg4 },
  { name: "Coupe", icon: Tabimg5 },
  { name: "MPV", icon: Tabimg6 },
  { name: "Pick-up", icon: Tabimg7 },
];

// tab images
const tabCars = {
  Sedan: [
    {
      img: image1,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image2,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image3,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image4,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image5,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image6,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image7,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image8,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
  ],
  "SUV 3 Doors":[
    {
      img: image10,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image11,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image12,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image13,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image14,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image15,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     {
      img: image16,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
     
  ],
  "Hutchback 5 doors": [{
      img: image17,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },],
  Minivan: [{
      img: image21,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },
  {
      img: image22,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
    },],
  Coupe: [{
    img: image25,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
  }],
  MPV: [
    {
    img: image30,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
  },
  {
    img: image31,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
  },
  {
    img: image32,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
  }
  ],
  "Pick-up": [{
    img: image33,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
  },
{
    img: image34,
      name: "2022 Maruti Swift",
      type: "Hatchback",
      details: "Petrol • Manual • 5 Seater",
      price: "1000",
      rating: "4.5",
  }],
};

const carData = {
  name: "2022 Maruti Swift",
  type: "Hatchback",
  details: "Petrol • Manual • 5 Seater",
  price: "1000",
  rating: "4.5",
};

const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="#EAB308">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

export default function ModelFirst() {
  const [activeTab, setActiveTab] = useState("SUV 3 Doors");
  const [selectedIndex, setSelectedIndex] = useState(null);

  // const currentCars = tabCars[activeTab].map((img) => ({
  //   ...carData,
  //   img,
  // }));
  const currentCars = tabCars[activeTab];
  

  const selectedCar =
    selectedIndex !== null ? currentCars[selectedIndex] : null;

  return (
    <div className="bg-white min-h-screen">

      <div className="max-w-7xl md:px-20 mx-auto px-4 pt-10 pb-20">

        <div className="flex justify-center gap-10 pb-6 flex-wrap">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.name;
            return (
              <div
                key={tab.name}
                onClick={() => {
                  setActiveTab(tab.name);
                  setSelectedIndex(null);
                }}
                className={`flex flex-col items-center cursor-pointer relative ${
                  isActive ? "opacity-100" : "opacity-40"
                }`}
              >
                <img
  src={tab.icon}
  className={`h-10 mb-2 transition duration-300 ${
    isActive ? "brightness-0" : ""
  }`}
/>
                <p className="text-xs">{tab.name}</p>

                {/* {isActive && (
                  <div className="absolute -bottom-2 w-6 h-[2px] bg-black"></div>
                )} */}
              </div>
            );
          })}
        </div>

        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
          {currentCars.map((car, i) => (
            <div
              key={i}
              onClick={() => setSelectedIndex(i)}
              className="cursor-pointer"
            >
              <div className="h-[180px] md:h-[190px] rounded-[8px] overflow-hidden">
                <img src={car.img} className="w-full h-full object-cover" />
              </div>

              <div className="mt-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{car.type}</span>
                  <span className="flex items-center gap-1 bg-yellow-100 px-1 rounded">
                    <StarIcon /> {car.rating}
                  </span>
                </div>

                <h3 className="font-bold text-sm mt-1">{car.name}</h3>
                <p className="text-xs text-gray-500">{car.details}</p>

                <p className="font-bold text-sm mt-1">
                  ₹{car.price} <span className="text-xs">/day</span>
                </p>
              </div>
            </div>
          ))}
        </div> */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
  {currentCars.map((car, i) => (
    <div
      key={i}
      onClick={() => setSelectedIndex(i)}
      className="cursor-pointer"
    >
      <div className="h-[180px] md:h-[190px] rounded-[8px] overflow-hidden">
        <img src={car.img} className="w-full h-full object-cover" />
      </div>

      <div className="mt-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>{car.type}</span>
          <span className="flex items-center gap-1 bg-yellow-100 px-1 rounded">
            <StarIcon /> {car.rating}
          </span>
        </div>

        <h3 className="font-bold text-sm mt-1">{car.name}</h3>
        <p className="text-xs text-gray-500">{car.details}</p>

        <p className="font-bold text-sm mt-1">
          ₹{car.price} <span className="text-xs">/day</span>
        </p>
      </div>
    </div>
  ))}
</div>
      </div>

      {/* ✅ RIGHT DRAWER POPUP */}
      {selectedCar && (
        <div className="fixed inset-0 z-50 flex justify-end">

          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedIndex(null)}
          />

          {/* DRAWER */}
          <div className="relative w-full sm:w-[400px] md:w-[450px] h-full bg-white shadow-2xl flex flex-col animate-slide">

            {/* CLOSE */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-0 left-[-10px] z-10 bg-white w-8 h-8 rounded-full shadow"
            >
              ✕
            </button>

            {/* TOP CONTENT */}
            <div className="p-6">
              <p className="text-xs text-gray-500">{selectedCar.type}</p>

              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold">{selectedCar.name}</h2>
                <p className="text-orange-500 font-bold">
                  ₹{selectedCar.price}/day
                </p>
              </div>

              <p className="text-sm text-gray-500 mt-3">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </p>

              <div className="flex flex-wrap gap-3 text-xs mt-4">
                <span>⛽ Petrol</span>
                <span>❄ AC</span>
                <span>⚙ Manual</span>
                <span>👥 5 Seater</span>
                <span>🎒 2 Air Bag</span>
              </div>

              <button className="mt-5 bg-yellow-400 px-4 py-2 rounded font-semibold">
                Book Your Perfect Ride Now
              </button>
            </div>

            <div className="flex-1">
              <img
                src={selectedCar.img}
                className="w-full h-full object-cover"
              />
            </div>

          </div>

          <style jsx>{`
            @keyframes slide {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
            .animate-slide {
              animation: slide 0.3s ease-out;
            }
          `}</style>
        </div>
      )}
    </div>
  );
}