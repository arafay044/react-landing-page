import '../../styles/banner.css'
import { FaArrowRight } from "react-icons/fa6";

const Banner = () => {
  return (
    <>
      <div className="my-banner">
        <div className="banner-container">
            <div className="heading">
                <h1>Ready to Master AI with Expert-Led Courses?</h1>
            </div>
            <div className="banner-desc">
                <p>Sign up today and begin your journey to becoming an AI expert. With live sessions, hands-on projects, and guidance from industry leaders, you'll unlock the full potential of AI and transform your career. Whether you're a beginner or an experienced professional, our comprehensive curriculum will take you to the next level.</p>
            </div>
            <div className="banner-button">
                 <button className='banner-button'>Get Started<FaArrowRight className="arrow-icon"/></button>
            </div>
        </div>
      </div>
    </>
  )
}

export default Banner
