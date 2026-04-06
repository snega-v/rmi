import React from 'react'
import InnerBanner from '../../Common/InnerBanner'
import bannerImg from '../../../assets/AboutBanner.png'

const AboutBanner = () => {
  return (
    <div>
        <InnerBanner
      title="Travel with Comfort, Ride with Trust"
       breadcrumbs={[
    { name: "Home", link: "/" },
    { name: "About" },
  ]}
      image={bannerImg}
    />
    </div>
  )
}

export default AboutBanner