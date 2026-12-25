import { useEffect, useState } from 'react'
import { ratings, testimonials } from '../data/testimonials'
import { certificates } from '../data/certificates'
import './Testimonials.css'

function Testimonials() {
  const [start, setStart] = useState(0)

  // Move to the next quote every 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => setStart((start + 1) % testimonials.length), 4000)
    return () => clearTimeout(timer)
  }, [start])

  const visible = [0, 1, 2].map(
    (step) => testimonials[(start + step) % testimonials.length]
  )

  return (
    <section className="testimonials">
      <div className="container testimonials-box">
        <div>
          <h2>Accolades &amp;<br />Appreciations</h2>

          <div className="ratings">
            {ratings.map((rating) => (
              <div key={rating.source}>
                <strong>{rating.score}</strong>
                <span>{rating.source}</span>
              </div>
            ))}
          </div>

          <div className="certificates">
            {certificates.map((image, index) => (
              <img key={image} src={image} alt={`Certificate placeholder ${index + 1}`} />
            ))}
          </div>
        </div>

        <div className="dots">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show review ${item.id}`}
              className={index === start ? 'dot active' : 'dot'}
              onClick={() => setStart(index)}
            />
          ))}
        </div>

        <div className="quotes">
          {visible.map((item) => (
            <blockquote key={item.id}>
              <p>{item.quote}</p>
              <cite>{item.name}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials