import React from 'react'
import Navbar from './Navbar'
import "./LandingPage.css"
import Hero from './Hero'
import About from './About'
import Services from './Services'
import WhyMe from './WhyMe'
import StatsSection from './StatsSection'
import Testimonial from './Testimonial'
import AtsCard from './AtsCard'
import Footer from './Footer'


const LandingPageCont = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <WhyMe/>
      <StatsSection/>
      <Testimonial/>
      <AtsCard/>
      <Footer/>
    </div>
  )
}

export default LandingPageCont
