"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import image1 from "../../../assets/car1.png";
import image2 from "../../../assets/car2.png";
import image3 from "../../../assets/car1.png";
import image4 from "../../../assets/car2.png";
import image5 from "../../../assets/car1.png";
import image6 from "../../../assets/car2.png";
import image7 from "../../../assets/car1.png";
import image8 from "../../../assets/car2.png";
import petrol from "../../../assets/petrol.svg"
import ac from "../../../assets/ac.svg"
import manual from "../../../assets/manual.svg"
import seat from '../../../assets/seat.svg'

const cars = [
  {
    img: image1,
    title: "2022 Maruti Swift",
    type: "Hatchback",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    fuel: "Petrol",
    varient:"AC",
    transmission: "Manual",
    seats: "5 Seater",
    price: "₹1000 per day",
    rating: "4.5k",
    tag: "Popular",
    link: "/car/swift",
  },
  {
    img: image2,
    title: "BMW X5",
    type: "Luxury",
    fuel: "Diesel",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    transmission: "Automatic",
    varient:"AC",
    seats: "5 Seater",
    price: "₹2500 per day",
    rating: "4.8k",
    link: "/car/bmw",
  },
  {
    img: image3,
    title: "Audi A4",
    type: "Sedan",
    fuel: "Petrol",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    transmission: "Automatic",
    varient:"AC",
    seats: "5 Seater",
    price: "₹3000 per day",
    rating: "4.7k",
    link: "/car/audi",
  },
  {
    img: image4,
    title: "Mahindra Thar",
    type: "SUV",
    fuel: "Diesel",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    transmission: "Manual",
    varient:"AC",
    seats: "4 Seater",
    price: "₹2000 per day",
    rating: "4.6k",
    link: "/car/thar",
  },
  {
    img: image5,
    title: "Hyundai i20",
    type: "Hatchback",
    fuel: "Petrol",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    transmission: "Manual",
    varient:"AC",
    seats: "5 Seater",
    price: "₹1200 per day",
    rating: "4.3k",
    link: "/car/i20",
  },
  {
    img: image6,
    title: "Toyota Innova",
    type: "MPV",
    fuel: "Diesel",
    transmission: "Manual",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    seats: "7 Seater",
    varient:"AC",
    price: "₹2200 per day",
    rating: "4.6k",
    link: "/car/innova",
  },
  {
    img: image7,
    title: "Mercedes C-Class",
    type: "Luxury",
    fuel: "Petrol",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    transmission: "Automatic",
    seats: "5 Seater",
    varient:"AC",
    price: "₹3500 per day",
    rating: "4.9k",
    link: "/car/mercedes",
  },
  {
    img: image8,
    title: "Tata Nexon EV",
    type: "Electric",
    petrolimg: petrol,
    acimg:ac,
    manualimg:manual,
    seatimg:seat,
    fuel: "EV",
    varient:"AC",
    transmission: "Automatic",
    seats: "5 Seater",
    price: "₹1800 per day",
    rating: "4.4k",
    link: "/car/nexon",
  },
];

const Card = ({ car }) => {
  return (
    <div className="relative min-w-[280px] h-[230px] md:h-[260px] rounded-[10px] overflow-hidden group cursor-pointer">
      <img
        src={car.img}
        alt={car.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* HOVER OVERLAY */}
      <div className="absolute inset-0 bg-[#11203ACC] backdrop-blur-sm text-white p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between rounded-[10px]">

  <div>
    {car.tag && (
      <span className="border border-yellow-400 text-yellow-400 text-xs px-3 py-1 rounded-full">
        {car.tag}
      </span>
    )}
  </div>

  <div>
    <p className="text-xs opacity-80">{car.type}</p>
    <h3 className="text-lg font-semibold">{car.title}</h3>

    <div className="flex flex-wrap justify-between text-xs mt-3 opacity-90 gap-3">
  <div className="flex items-center gap-1 w-[48%]">
    <img src={car.petrolimg} alt="Fuel" className="w-4 h-4" />
    <span>{car.fuel}</span>
  </div>
  <div className="flex items-center gap-1 w-[48%]">
    <img src={car.acimg} alt="AC" className="w-4 h-4" />
    <span>{car.varient}</span>
  </div>
  <div className="flex items-center gap-1 w-[48%]">
    <img src={car.manualimg} alt="Transmission" className="w-4 h-4" />
    <span>{car.transmission}</span>
  </div>
  <div className="flex items-center gap-1 w-[48%]">
    <img src={car.seatimg} alt="Seats" className="w-4 h-4" />
    <span>{car.seats}</span>
  </div>
</div>

    <div className="flex justify-between border-t border-[#FFFFFF66] items-center mt-4 text-sm">
      <p className="text-yellow-400 font-semibold">Price: {car.price}</p>
      <p>⭐ {car.rating}</p>
      <Link to={car.link} className="">
        View Details →
      </Link>
    </div>
  </div>
</div>
    </div>
  );
};

const ScrollRow = ({ cars, direction = "left" }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const [width, setWidth] = useState(0);

  const duplicated = [...cars, ...cars];

  useEffect(() => {
    if (ref.current) {
      setWidth(ref.current.scrollWidth / 2);
    }
  }, []);

  useEffect(() => {
    if (!width) return;

    if (direction === "left") {
      controls.start({
        x: -width,
        transition: {
          duration: 30,
          ease: "linear",
          repeat: Infinity,
        },
      });
    } else {
      controls.start({
        x: [-width, 0],
        transition: {
          duration: 30,
          ease: "linear",
          repeat: Infinity,
        },
      });
    }
  }, [width, direction, controls]);

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => controls.stop()}
      onMouseLeave={() => {
        if (direction === "left") {
          controls.start({
            x: -width,
            transition: {
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            },
          });
        } else {
          controls.start({
            x: [-width, 0],
            transition: {
              duration: 30,
              ease: "linear",
              repeat: Infinity,
            },
          });
        }
      }}
    >
      <motion.div
        ref={ref}
        className="flex gap-5 w-max"
        animate={controls}
        initial={{ x: direction === "left" ? 0 : -width }}
      >
        {duplicated.map((car, i) => (
          <Card key={i} car={car} />
        ))}
      </motion.div>
    </div>
  );
};

const CarouselSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-gray-100 overflow-hidden">

      <h2 className="text-center text-[#030302] text-2xl md:text-4xl font-semibold mb-10">
        Pick Your Ride and Hit the
        <span className="block"> Road in Style</span>
      </h2>

      <ScrollRow cars={cars} direction="left" />

      <div className="mt-6">
        <ScrollRow cars={cars} direction="right" />
      </div>

      <div className="text-center mt-10">
        <button
          onClick={() => navigate("/contact")}
          className="border px-6 py-3 rounded-md hover:bg-black hover:text-white transition"
        >
          Book Your Perfect Ride Now
        </button>
      </div>

    </section>
  );
};

export default CarouselSection;