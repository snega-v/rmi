import React from 'react'
import bannerImg from '../../../assets/contactbanner.png'
import InnerBanner from '../../Common/InnerBanner'

const ContactBanner = () => {
  return (
    
         <div>
        <InnerBanner
      title="Let’s Get You on the Road"
       breadcrumbs={[
    { name: "Home", link: "/" },
    { name: "Contact" },
  ]}
      image={bannerImg}
    />
    </div>

  )
}

export default ContactBanner