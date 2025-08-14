import '../../styles/hero.css'
import { FaArrowRight } from "react-icons/fa6";

const Hero = () => {
  return (
    <>
      <div className="hero-container">
        <div className="hero-heading">
            Learn Agentic AI in <span>Live Online Classes</span> by Experts
        </div>
        <div className="hero-desc">
            Access Live Classes and Labs on <span>Zoom</span> from Anywhere Worldwide - Choose Between Dedicated English or Urdu/Hindi <span>Sections!</span>
        </div>

            <button className='hero-button'>Start Your AI Journey <FaArrowRight className="arrow-icon"/></button>
            

      </div>
    </>
  )
}

export default Hero
