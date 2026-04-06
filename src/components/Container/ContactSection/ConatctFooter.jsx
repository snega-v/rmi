import React from 'react'
import FooterContent from '../../Common/FooterContent'
import bannerImg from "../../../assets/footerbanner.png";


const ContactFooter = () => {
  return (
    <div>
        <FooterContent
      bgImage={bannerImg}
      title={`Take the Wheel 
of Your Next 
Adventure`}
      buttonText="Book Your Perfect Ride Now"
      onClick={() => console.log("Navigate to booking")}
    />
    </div>
  )
}

export default ContactFooter