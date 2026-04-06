"use client";
import { useState } from "react";
import { FaAngleRight } from "react-icons/fa6";

const faqs = [
  { id: 1, question: "How can I book a car rental online?", answer: "You can book online via our website or app easily." },
  { id: 2, question: "Do you offer self-drive and driver services?", answer: "Yes, we provide both self-drive and chauffeur services." },
  { id: 3, question: "What documents are required for booking a car?", answer: "You need a valid ID, driving license, and payment method." },
  { id: 4, question: "Can I book a car for outstation trips?", answer: "Yes, outstation trips can be booked with prior notice." },
  { id: 5, question: "Are your cars well maintained and safe?", answer: "Absolutely! All cars are regularly serviced and sanitized." },
  { id: 6, question: "Is there a minimum or maximum rental duration?", answer: "Minimum rental is 1 day, maximum can be discussed as per your requirement." },
  { id: 7, question: "Can I modify or cancel my booking?", answer: "Yes, you can modify or cancel as per our cancellation policy." },
  { id: 8, question: "Do you provide airport pickup and drop services?", answer: "Yes, airport transfers are available on request." },
  { id: 9, question: "What types of cars are available for rent?", answer: "We offer hatchbacks, sedans, SUVs, and luxury cars." },
  { id: 10, question: "Is customer support available during the trip?", answer: "Yes, 24/7 customer support is available for assistance." },
];

const FaqSection = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const leftFaqs = faqs.slice(0, 5);
  const rightFaqs = faqs.slice(5);

  return (
    <section className="py-16 px-6 md:px-20 bg-white">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-3xl text-[#000000] md:text-[38px] 2xl:text-[42px] font-semibold text-center mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-center font-medium font-roboto text-[#3333338A] mb-12">
          Find quick answers to common questions about our car rental services.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* LEFT COLUMN */}
          <div>
            {leftFaqs.map((faq, index) => (
              <div
                key={faq.id}
                className={`border-b border-[#00000033] md:pt-8 md:pb-8 py-4 cursor-pointer ${
                  index === leftFaqs.length - 1 ? "md:border-none" : ""
                }`}
                onClick={() => toggle(faq.id)}
              >
                <div className="flex justify-between items-center gap-4">
                  <span className="font-medium text-[16px] font-roboto text-[#111111]">
                    {faq.id}. {faq.question}
                  </span>

                  <FaAngleRight 
                    size={12}
                    className={`text-[#111111] transition-transform duration-300 ${
                      openId === faq.id ? "rotate-90" : ""
                    }`}
                  />
                </div>

                {openId === faq.id && (
                  <p className="mt-2 text-gray-600">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div>
            {rightFaqs.map((faq, index) => (
              <div
                key={faq.id}
                className={`border-b border-[#00000033] md:pt-8 md:pb-8 py-4 cursor-pointer ${
                  index === rightFaqs.length - 1 ? "border-none" : ""
                }`}
                onClick={() => toggle(faq.id)}
              >
                <div className="flex justify-between items-center gap-4">
                  <span className="font-medium text-gray-900">
                    {faq.id}. {faq.question}
                  </span>

                  <FaAngleRight 
                    size={12}
                    className={`text-[#111111] transition-transform duration-300 ${
                      openId === faq.id ? "rotate-90" : ""
                    }`}
                  />
                </div>

                {openId === faq.id && (
                  <p className="mt-2 text-gray-600">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FaqSection;