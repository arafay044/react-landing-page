import '../../styles/program.css'
import programs from '../../data/programData'

const Program = () => {
  return (
    <div className="my-program">
      <div className='program-container'>
        {programs.map((program,index) => (
          <div key={index} className='card-container'>
              <img src={program.img} className='card-image'/>
              <h2 className='card-title'>{program.heading}</h2>
              <p className='card-desc'>{program.description}</p>
              <div className="line-left"></div>
              <div className="line-right"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Program
