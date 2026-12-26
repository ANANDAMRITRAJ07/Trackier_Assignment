import { useEffect, useState } from 'react'
import LogoStrip from '../components/LogoStrip'
import { badges } from '../data/demo'
import './RequestDemo.css'

const sources = ['Search Engine (Google, Bing, etc.)', 'Social Media (LinkedIn, Facebook, Instagram, etc.)', 'Email Campaign', 'Referral (Friend, Colleague, or Partner)', 'Event or Webinar', 'Other']

const points = ['Guided onboarding and support as you grow.', 'Measure ROI and improve your strategy with analytics.', 'Start for free.']

const reviews = [1, 2, 3, 4, 5, 6]

const inputs = [
  ['firstName', 'First Name', 'text', 'given-name'],
  ['lastName', 'Last Name', 'text', 'family-name'],
  ['website', 'Company Website', 'text', 'url'],
  ['email', 'Work Email', 'email', 'email'],
  ['company', 'Company Name', 'text', 'organization'],
]

function RequestDemo() {
  const [message, setMessage] = useState('')
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setSlide((slide + 1) % reviews.length), 3500)
    return () => clearTimeout(timer)
  }, [slide, paused])

  const submit = (event) => {
    event.preventDefault()
    event.target.reset()
    setMessage('Demo form: your details were not sent anywhere.')
  }

  return (
    <main>
      <section className="rd-hero">
        <div className="container rd-grid">
          <div>
            <span className="rd-tag">Book a Demo</span>
            <h1>Find new opportunities and scale with performance marketing software.</h1>
            <p>Simplify partner operations, use your data and spend your budget where it works.</p>
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            <p><strong>Request your demo now!</strong></p>
            <a href="/" className="rd-explore">Explore the Platform</a>
            <div className="rd-badges">
              <div><span className="rd-stars">★★★★★</span><br />Sample rating</div>
              {badges.map((badge) => <img key={badge.name} src={badge.image} alt={badge.name} />)}
            </div>
          </div>

          <form className="rd-form" onSubmit={submit}>
            {inputs.map(([name, label, type, auto]) => (
              <input key={name} className={name === 'company' ? 'rd-wide' : ''} name={name} type={type} autoComplete={auto} placeholder={`${label}*`} aria-label={label} required />
            ))}
            <div className="rd-wide rd-phone">
              <select aria-label="Country code"><option>+91</option><option>+1</option><option>+44</option><option>+971</option></select>
              <input type="tel" autoComplete="tel-national" placeholder="XXXXX XXXXX" aria-label="Phone number" required />
            </div>
            <select className="rd-wide" aria-label="Where did you hear about us?" defaultValue="" required>
              <option value="" disabled>Where did you hear about us?</option>
              {sources.map((source) => <option key={source}>{source}</option>)}
            </select>
            <label><input type="radio" name="plan" required /> For Brands</label>
            <label><input type="radio" name="plan" defaultChecked /> For Ad Agencies / Networks</label>
            <label className="rd-wide rd-agree"><input type="checkbox" required /> I agree to the Privacy Policy and to receive emails.</label>
            <button type="submit" className="rd-wide">SUBMIT</button>
            <p className="rd-wide" role="status">{message}</p>
          </form>
        </div>
      </section>

      <LogoStrip />

      <section className="rd-reviews">
        <div className="container">
          <span className="rd-label">Testimonials</span>
          <h2>What Our Clients Have to Say</h2>
          <div className="rd-window" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="rd-track" style={{ '--slide': slide }}>
              {[...reviews, 1, 2].map((number, index) => (
                <div key={index} className="rd-slot">
                  <article>
                    <span className="rd-stars">★★★★★</span>
                    <h3>Customer Name {number}</h3>
                    <small>Job Title, Company</small>
                    <p>“Placeholder review {number}. An approved customer quote will go here.”</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <div className="rd-dots">
            {reviews.map((number, index) => (
              <button key={number} type="button" aria-label={`Show review ${number}`} className={index === slide ? 'on' : ''} onClick={() => setSlide(index)} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default RequestDemo