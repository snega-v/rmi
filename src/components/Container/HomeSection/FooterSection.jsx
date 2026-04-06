import React from "react";
import bannerImg from "../../../assets/mobilecar.png";
import FooterContent from "../../Common/FooterContent";

const FooterSection = () => {
  return (
    <FooterContent
      bgImage={bannerImg}
      title=<>Take the Wheel 
<span className="md:block ">{" "}of  Your Next </span>
Adventure</>
      buttonText="Book Your Perfect Ride Now"
      onClick={() => console.log("Navigate to booking")}
    />
  );
};

export default FooterSection;