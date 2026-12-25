import { useState } from 'react'
import { features } from '../data/features'
import { pointIcons } from '../data/pointIcons'
import './Features.css'

function Features() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = features[activeIndex]

  return (
    <section className="features">
      <div className="container">
        <h2>Elevate Partnerships, Amplify Performance</h2>

        <div className="tabs">
          {features.map((feature, index) => {
            const isActive = index === activeIndex

            return (
              <button
                key={feature.title}
                type="button"
                className={isActive ? 'tab active' : 'tab'}
                onClick={() => setActiveIndex(index)}
              >
                <span className="tab-icon">
                  <img src={isActive ? feature.iconActive : feature.iconNormal} alt="" />
                </span>
                <span>{feature.title}</span>
              </button>
            )
          })}
        </div>

        <div className="tab-content">
          <div>
            <p>{active.text}</p>
            <ul>
              {active.points.map((point) => (
                <li key={point.title}>
                  <span className="point-icon">
                    <img src={pointIcons[point.title] || '/images/icon1.svg'} alt="" />
                  </span>
                  <div>
                    <strong>{point.title}:</strong>
                    <span>{point.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="tab-art">
            <img src={active.image} alt={active.title} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features