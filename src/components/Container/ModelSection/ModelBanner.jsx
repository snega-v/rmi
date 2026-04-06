import React from 'react'
import bannerImg from '../../../assets/Model.png'
import InnerBanner from '../../Common/InnerBanner'

const ModelBanner = () => {
  return (
    
         <div>
        <InnerBanner
      title="Find Your Perfect Ride"
       breadcrumbs={[
    { name: "Home", link: "/" },
    { name: "Models" },
  ]}
      image={bannerImg}
    />
    </div>

  )
}

export default ModelBanner