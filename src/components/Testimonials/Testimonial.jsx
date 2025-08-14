import { useState, useRef, useEffect } from "react";
import "../../styles/testimonial.css";
import testimonial from "../../data/testimonial";

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  const cardsPerSlide = 3;
  const totalSlides = Math.ceil(testimonial.length / cardsPerSlide); // should be 2

  const scrollSlide = (slideIndex) => {
    const container = containerRef.current;
    if (container) {
      const card = container.querySelector(".testimonial-card");
      if (card) {
        const cardWidth = card.offsetWidth + parseInt(getComputedStyle(card).marginRight);
        container.style.transform = `translateX(-${cardWidth * cardsPerSlide * slideIndex}px)`;
      }
    }
    setActiveIndex(slideIndex);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % totalSlides;
      scrollSlide(nextIndex);
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex, totalSlides]);

  return (
    <div className="my-testimonial">
      <div className="testimonial-container">
        <h2 className="testimonial-heading">Testimonials</h2>
        <h1 className="testimonial-main-heading">
          Success Stories From Our Graduates
        </h1>

        <div className="card-wrapper">
          <div className="card-container" ref={containerRef}>
            {testimonial.map((test, index) => (
              <div key={index} className="testimonial-card">
                <div className="card-top">
                  <img src={test.image} alt={test.name} className="card-image" />
                  <div className="info">
                    <h3 className="card-name">{test.name}</h3>
                    <p className="designation">{test.designation}</p>
                  </div>
                </div>
                <div className="card-bottom">
                  <p className="description">{test.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dots">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <div
              key={index}
              className={`dot ${activeIndex === index ? "active" : ""}`}
              onClick={() => scrollSlide(index)}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
