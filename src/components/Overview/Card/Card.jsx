import '../../../styles/card.css'

const Card = ({icon, heading, desc, color}) => {
  return (
    <>
      <div className="card-container">
        <div className="card-icon" style={{backgroundColor: color}}>{icon}</div>
        <h1 className='card-heading'>{heading}</h1>
        <p className='card-desc'>{desc}</p>
      </div>
    </>
  )
}

export default Card
