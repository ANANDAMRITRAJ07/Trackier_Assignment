import { useState } from 'react'
import { FaRoute, FaHourglassHalf, FaBullhorn, FaWrench, FaCirclePlay, FaClock, FaShieldHalved, FaChartColumn, FaFileInvoiceDollar, FaCodeCompare, FaCubes, FaTags } from 'react-icons/fa6'
import Faq from '../components/Faq'
import { goals, sources, cards } from '../data/pricing'
import './Pricing.css'

const icons = [FaRoute, FaHourglassHalf, FaBullhorn, FaWrench, FaCirclePlay, FaClock, FaShieldHalved, FaChartColumn, FaFileInvoiceDollar, FaCodeCompare, FaCubes, FaTags]

function Pricing() {
  const [picked, setPicked] = useState([])
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')

  const toggle = (goal) =>
    setPicked(picked.includes(goal) ? picked.filter((g) => g !== goal) : [...picked, goal])

  const submit = (event) => {
    event.preventDefault()
    setOpen(false)
    setMessage(picked.length ? 'Demo form: nothing was sent.' : 'Please choose at least one goal.')
  }

  return (
    <main className="pricing">
      <section className="price-hero">
        <h1>Your Goals. Your Growth. <span>Your Prices.</span></h1>
        <p>Get your personalised price estimate</p>

        <div className="container quote-box">
          <img src="/images/pricing-form-img.png" alt="" />
          <form onSubmit={submit}>
            <fieldset>
              <legend>Do you already run a partner program?*</legend>
              {['Yes', 'No'].map((answer) => (
                <label key={answer} className="choice">
                  <input type="radio" name="program" value={answer} required /> {answer}
                </label>
              ))}
            </fieldset>

            <div className="field">
              <span>What’s your primary goal?*</span>
              <button type="button" className="select" aria-expanded={open} onClick={() => setOpen(!open)}>
                {picked.length ? picked.join(', ') : 'Select one or more'} ▾
              </button>
              {open && (
                <div className="options">
                  {goals.map((goal) => (
                    <label key={goal}>
                      <input type="checkbox" checked={picked.includes(goal)} onChange={() => toggle(goal)} /> {goal}
                    </label>
                  ))}
                </div>
              )}
            </div>

            <label className="field">
              How do you manage campaigns and partners?
              <input type="text" placeholder="Enter your current solution" />
            </label>

            <label className="field">
              How did you hear about us?
              <select defaultValue="">
                <option value="">Select one</option>
                {sources.map((source) => <option key={source}>{source}</option>)}
              </select>
            </label>

            <button type="submit" className="quote-button">Get My Quote</button>
            <p role="status">{message}</p>
          </form>
        </div>
      </section>

      <div className="container trial">
        <h2>Track Your First 10,000 Conversions Free</h2>
        <a href="#" className="quote-button">30-Day Free Trial</a>
      </div>

      <section className="container">
        <h2 className="center">Turn Clicks Into Conversions<br /><span>With These Features</span></h2>
        <div className="cards">
          {cards.map(([title, text], index) => {
            const Icon = icons[index]
            return (
              <article key={title}>
                <div><i><Icon aria-hidden="true" /></i><h3>{title}</h3></div>
                <p>{text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <Faq />

      <div className="container help">
        <div>
          <h2>Still Comparing? We’ll Help You Decide</h2>
          <p>Book a demo and get guidance for your campaigns.</p>
          <a href="#">Book a Demo</a>
        </div>
        <img src="/images/pricing-help.avif" alt="" />
      </div>
    </main>
  )
}

export default Pricing