import '../../styles/about.css'
import image from "../../assets/images/about-image.webp";

const About = () => {
  return (
    <div className="my-about">
      <div className="about-container">
        <div className="about-top">
          <div className="about-img">
            <img src={image} alt="About Panaversity" />
          </div>
          <div className="about-desc">
            <h2 className="about-heading">About Panaversity</h2>
            <p>
              Panaversity is revolutionizing AI education with cutting-edge
              programs in Agentic AI and cloud computing, preparing you for the
              $100 trillion AI industry. Our hands-on programs combine advanced
              technology with essential skills and personalized coaching.
              Transform your ambition into success and lead in the AI-driven
              future.
            </p>
          </div>
        </div>
        <hr />
        <div className="about-bottom">
            <div className="info">
                <h2>21,000+</h2>
                <p>Active Students</p>
            </div>
            <div className="info">
                <h2>7+</h2>
                <p>Active Programs</p>
            </div>
            <div className="info">
                <h2>4+</h2>
                <p>Global Reach </p>
            </div>
            <div className="info">
                <h2>40+</h2>
                <p>Expert Instructors</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
