import React from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import HeroSection from '../components/hero-section/HeroSection'
import Features from '../components/Features/Features'
import Overview from '../components/Overview/Overview'
import About from '../components/About/About'
import Program from '../components/Programs/Program'
import Testimonial from '../components/Testimonials/Testimonial'
import FAQs from '../components/FAQs/FAQs'
import Banner from '../components/Banner/Banner'
import Footer from '../components/Footer/Footer'

const Landingpage = () => {
  return (
    <>
      <Navbar/>
      <Hero/>
      <HeroSection/>
      <Features/>
      <Overview/>
      <About/> 
      <Program/>
      {/* <Testimonial/> */}
      {/* <FAQs/> */}
      <Banner/>
      <Footer/>
    </>
  )
}

export default Landingpage
