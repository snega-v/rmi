import React from 'react'
// import ContactFirst from './ContactFirst'
import ContactBanner from './ContactBanner'
import ContactFirst from './ContactFirst'
import ContactFooter from './ConatctFooter'

const ContactSection = () => {
  return (
    <div>
      <ContactBanner />
      <ContactFirst/>
      <ContactFooter/>
    </div>
  )
}

export default ContactSection