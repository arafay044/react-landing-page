import '../../styles/overview.css'
import Card from './Card/Card.jsx'
import cards from '../../data/CardData.jsx'

const Overview = () => {
  return (
    <div className="my-overview">
      <h2 className='overview-heading'>Program Overview</h2>
      <div className="overview-container">
        <div className="overview-left">
          <h1>Certified Agentic and Robotic AI Engineer</h1>
          <p>Embark on a Agentic AI journey that prepares you for the $100 trillion AI industrial revolution by equipping you with skills in Python, Agentic AI, Physical AI, and cloud-native microservices, followed by advanced topics like PyTorch, Kubernetes and fine-tuning large language models.</p>
          <p>At the program's end, choose from specialized tracks in fields like Healthcare, Finance, Cybersecurity, IoT, and the Metaverse to align your skills with high-demand industries.</p>
          <button className='btn-primary'>Learn More</button>
        </div>
        <div className="overview-right">
          {cards.map((card, index) => (
              <Card key={index} icon={card.icon} heading={card.heading} desc={card.text} color={card.color} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Overview
