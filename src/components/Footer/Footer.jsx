import "../../styles/footer.css";
import logo from "../../assets/images/footer-logo.webp";
import {
  FaFacebook,
  FaInstagramSquare,
  FaYoutube,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <div className="my-footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="first-col">
              <img src={logo} />
              <div className="desc">
                <p>
                  Panaversity is a cloud-native learning platform for Agentic
                  AI, robotics, and next-gen AI skills.
                </p>
              </div>
              <div className="icons">
                <FaFacebook />
                <FaInstagramSquare />
                <FaYoutube />
                <FaLinkedin />
              </div>
            </div>
            <div className="second-col">
              <h2>Company</h2>
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Flagship Program</a>
                </li>
                <li>
                  <a href="#">Courses</a>
                </li>
                <li>
                  <a href="#">Terms & Conditions</a>
                </li>
                <li>
                  <a href="#">Certifications</a>
                </li>
              </ul>
            </div>
            <div className="third-col">
              <h2>Support</h2>
              <ul>
                <li>
                  <a href="#">Contact Us</a>
                </li>
                <li>
                  <a href="#">Our Team</a>
                </li>
                <li>
                  <a href="#">Courses</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">How To Enroll</a>
                </li>
                <li>
                  <a href="#">FAQs</a>
                </li>
              </ul>
            </div>
            <div className="fourth-col">
              <h2>Join Our Community</h2>
              <div className="whatsapp-link">
                <FaWhatsapp /> <span>Whatsapp Comunity</span>
              </div>
              <p>
                Join our WhatsApp community for latest AI updates & discussions.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; Copyright 2025 Panaversity, Inc.</p>
      </div>
    </>
  );
};

export default Footer;
