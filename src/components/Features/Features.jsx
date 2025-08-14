import { useState, useEffect } from "react";
import "../../styles/features.css";
import { GiGraduateCap } from "react-icons/gi";
import { CiVideoOn, CiTrophy } from "react-icons/ci";
import { RiRobot2Line } from "react-icons/ri";
import features from "../../data/FeaturesData.jsx";
import { FaArrowRight } from "react-icons/fa";

const Features = () => {
  const [selected, setSelected] = useState(0);

  const digits = [
    { num: 1, className: "digit1", icon: <GiGraduateCap />, featureIndex: 0 },
    { num: 2, className: "digit2", icon: <CiVideoOn />, featureIndex: 1 },
    { num: 3, className: "digit3", icon: <RiRobot2Line />, featureIndex: 2 },
    { num: 4, className: "digit4", icon: <CiTrophy />, featureIndex: 3 },
  ];

  const needleAngles = [0, 90, 180, 270];

  // Auto-change feature every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSelected((prev) => (prev + 1) % features.length);
    }, 4000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="features-container">
      <div className="left-side">
        <div className="outer-circle">
          <div className="inner-circle">
            <div className="outer-box">
                <div className="icon" style={{color: features[selected].color}}>{features[selected].icon}</div>
                <div className="text" style={{color: features[selected].color}}>{features[selected].heading}</div>
            </div>
            <div
              className="inner-box"
              style={{ backgroundColor: features[selected].color }}
            ></div>
          </div>

          {/* Step numbers */}
          {digits.map((digit) => (
            <div key={digit.num} className={`digit ${digit.className}`}>
              {digit.num}
            </div>
          ))}

          {/* Icon buttons */}
          {digits.map((digit) => {
            const color = features[digit.featureIndex].color;
            return (
              <div
                key={digit.num}
                className="icon-container"
                onClick={() => setSelected(digit.featureIndex)}
                style={{
                  position: "absolute",
                  width: "50px",
                  height: "50px",
                  backgroundColor: color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  top:
                    digit.className === "digit1"
                      ? "-25px"
                      : digit.className === "digit2"
                      ? "50%"
                      : digit.className === "digit3"
                      ? "calc(100% + 25px)"
                      : "50%",
                  left:
                    digit.className === "digit1"
                      ? "50%"
                      : digit.className === "digit2"
                      ? "calc(100% + 25px)"
                      : digit.className === "digit3"
                      ? "50%"
                      : "-25px",
                  transform: "translate(-50%, -50%)",
                  fontSize: "22px",
                  color: "#fff",
                  cursor: "pointer",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform += " scale(1.15)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 15px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    e.currentTarget.style.transform.replace(" scale(1.15)", "");
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {digit.icon}
              </div>
            );
          })}

          {/* Needle */}
          <div
            className="needle"
            style={{
              backgroundColor: features[selected].color,
              transform: `rotate(${needleAngles[selected]}deg)`,
            }}
          ></div>
        </div>
      </div>

      {/* Right Side - Card */}
      <div className="right-side">
        <div className="right-top">
          {features.map((feature, index) => {
            const color = features[index].color;
            return (
              <a
                key={feature.step}
                href="#"
                className="link"
                style={{
                  backgroundColor: color,
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setSelected(index);
                }}
              ></a>
            );
          })}
        </div>

        <div className="right-card">
          <span
            className="step"
            style={{ backgroundColor: features[selected].color }}
          >
            Step {features[selected].step}
          </span>
          <h1 className="Card Heading">{features[selected].heading}</h1>
          <p className="card-desc">{features[selected].description}</p>
          <hr />
          <button
            className="card-btn"
            style={{ backgroundColor: features[selected].color }}
          >
            {features[selected].button}
            <FaArrowRight className="btn-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Features;
