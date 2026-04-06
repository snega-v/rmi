import React from 'react'
import TextImage from '../../Common/TextImage'
import img1 from '../../../assets/premiumcar.png'

const SecondSection = () => {
  return (
    <div>
        
<TextImage
  sections={[
    {
      title: <>Premium Car Rentals <span className="md:block">for Comfortable</span>  Journeys</>,
      description:
        <>We provide premium car rental services designed for <span className='md:block'> smooth, stylish, and stress-free trips. Whether it’s a</span> short getaway or a long journey, enjoy well-maintained vehicles, professional service, and complete comfort every mile of the way.</>,
      image: img1,
      stats: [
        { value: "10,000+", label: "Happy Customers" },
        { value: "Available Across Major", label: "Cities" },
        { value: "Well Maintained Cars", label: "Cars" },
        { value: "24/7 Support", label: "Support" },
      ],
    },
  ]}
/>
    </div>
  )
}

export default SecondSection