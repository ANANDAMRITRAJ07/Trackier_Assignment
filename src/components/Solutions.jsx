import { solutions } from '../data/solutions'
import './Solutions.css'

function Solutions() {
  return (
    <section className="solutions">
      <div className="container">
        <h2>
          Endless Ways to Grow, Manage and Improve<br />
          Your Performance Marketing
        </h2>

        <div className="solutions-grid">
          {solutions.map((item) => (
            <article key={item.title} className="solution-card">
              <span className="solution-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href="#" className="learn-more">Learn More →</a>
            </article>
          ))}
        </div>
      </div>

      <img src="/images/svgexport-38.svg" alt="" className="solutions-decor" />
    </section>
  )
}

export default Solutions