import { useState } from "react";
import '../../styles/faqs.css'
import questions from '../../data/faqData.js'

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    if (openIndex === index) {
      setOpenIndex(null); // Close if already open
    } else {
      setOpenIndex(index); // Open clicked FAQ
    }
  };

  return (
    <div className="my-faq">
      <div className="faq-container">
       <div className="headings">
        <h2>FAQs</h2>
        <h1>Top Answered Questions</h1>
       </div>

        <div className="faq-links">
          <a href="#">Program Overview</a>
          <a href="#">Dev Tools & Frameworks</a>
          <a href="#">Agentic & Physical AI</a>
          <a href="#">Cloud & LLM Fine-Tuning</a>
        </div>

        {/* FAQ Questions */}
        <div className="faq-questions">
          {questions.map((faq, index) => (
            <div key={index} className="faq-item">
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                style={{ cursor: "pointer", fontWeight: "bold", margin: "10px 0" }}
              >
                {faq.question}
              </div>
              {openIndex === index && (
                <div
                  className="faq-answer"
                  style={{
                    padding: "10px",
                    background: "#f9f9f9",
                    borderLeft: "3px solid #4caf50",
                    marginBottom: "10px",
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQs;
