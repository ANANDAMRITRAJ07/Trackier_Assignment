import { useState } from 'react'
import { faqs } from '../data/faqs'
import './Faq.css'

function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="faq">
      <div className="container faq-inner">
        <h2>Frequently Asked, Clearly Answered</h2>

        {faqs.map((faq, index) => {
          const isOpen = index === openIndex

          return (
            <div key={faq.question} className={isOpen ? 'faq-item open' : 'faq-item'}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {faq.question}
                <span>{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p>{faq.answer}</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Faq