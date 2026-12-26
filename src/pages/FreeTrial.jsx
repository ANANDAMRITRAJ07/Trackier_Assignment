import { useState } from 'react'
import LogoStrip from '../components/LogoStrip'
import Testimonials from '../components/Testimonials'
import { badges } from '../data/demo'
import './RequestDemo.css'
import './FreeTrial.css'

const sources = ['Search Engine (Google, Bing, etc.)', 'Social Media (LinkedIn, Facebook, Instagram, etc.)', 'Email Campaign', 'Referral (Friend, Colleague, or Partner)', 'Event or Webinar', 'Other']

const points = ['Track and analyse performance across all campaigns.', 'See your data in one place for better decisions.', 'Use live insights to improve profit.']

const faqs = [
  ['What features are included in the free trial?', 'Placeholder answer: list the tracking, campaign and reporting features in the trial.'],
  ['Do I need a credit card to start?', 'Placeholder answer: state whether a card is needed.'],
  ['How long is the free trial?', 'The trial shown on this page lasts 30 days.'],
  ['Can I get help during the trial?', 'Placeholder answer: describe the support available.'],
  ['What happens after the trial ends?', 'Placeholder answer: explain the plans and what happens to your data.'],
]

const inputs = [
  ['firstName', 'First Name', 'text', 'given-name'],
  ['lastName', 'Last Name', 'text', 'family-name'],
  ['website', 'Company Website', 'text', 'url'],
  ['email', 'Work Email', 'email', 'email'],
  ['company', 'Company Name', 'text', 'organization'],
]

function FreeTrial() {
  const [message, setMessage] = useState('')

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
            <span className="rd-tag">30 Days Free Trial</span>
            <h1>Make data-driven decisions with affiliate marketing software.</h1>
            <p>Turn insights into action with live affiliate tracking.</p>
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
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
      <Testimonials />

      <section className="trial-faq">
        <h2>Frequently Asked, Clearly Answered</h2>
        {faqs.map(([question, answer], index) => (
          <details key={question} name="trial-faq" open={index === 0}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </main>
  )
}

export default FreeTrial