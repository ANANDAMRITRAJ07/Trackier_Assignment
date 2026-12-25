import { badges, demoImage } from '../data/demo'
import './DemoBanner.css'

function DemoBanner() {
  return (
    <section className="demo">
      <div className="container demo-box">
        <div className="demo-text">
          <h2>
            Curious to See<br />
            <strong>How Trackier Performs?</strong>
          </h2>
          <div className="badges">
            {badges.map((badge) => (
              <img key={badge.name} src={badge.image} alt={badge.name} />
            ))}
          </div>
          <a href="#" className="demo-button">Book a Demo →</a>
        </div>

        <div className="demo-art">
          <img src={demoImage} alt="" />
        </div>
      </div>
    </section>
  )
}

export default DemoBanner