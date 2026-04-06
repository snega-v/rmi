import React from 'react'
import HomeBanner from '../../Common/HomeBanner'
import SecondSection from './SecondSection'
import CarouselSection from './CarouselSection'
import LocationSection from './LocationSection'
import ChooseSection from './ChooseSection'
import FaqSection from './FaqSection'
import Testimonial from './Testimonial'
import BookSection from './BookSection'
import FooterSection from './FooterSection'
import BrandCarousel from './BrandCarousel'

const HomeSection = () => {
  return (
    <div>
       <HomeBanner/>
       {/* <BrandCarousel/> */}
       <SecondSection/>
       <CarouselSection/>
       <LocationSection/>
       <ChooseSection/>
       <Testimonial/>
       <BookSection/>
       <FaqSection/>
       <FooterSection/>
    </div>
  )
}

export default HomeSection