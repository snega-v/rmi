import React from "react";


// import img1 from "../../assets/about1.png";
// import img2 from "../../assets/about2.png";
import img1 from "../../../assets/premiumcar.png";
import TextImage from "../../Common/TextImage";
// import img1 from '../../../assets/premiumcar.png'


const AboutFirst = () => {
  const sections = [
    {
      title: "Your Trusted Travel Partner Across India",
      description:
        "Royal Miles India is a trusted travel and transportation service provider offering comfortable, safe, and reliable journeys across India. We focus on making travel simple by giving customers easy access to quality vehicle rentals with or without drivers.",
      image: img1,
    },
  ];

  return <TextImage sections={sections} />;
};

export default AboutFirst;