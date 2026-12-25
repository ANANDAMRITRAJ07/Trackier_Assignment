import { useEffect, useRef, useState } from 'react'
import './AiAssistant.css'

function AiAssistant() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShow(entry.isIntersecting),
      { threshold: 0.2 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="ai" ref={ref}>
      <div className={show ? 'container ai-fade show' : 'container ai-fade'}>
        <img src="/images/star.svg" alt="" className="ai-icon" />
        <h2>
          Now Inside Your <strong>AI Assistant</strong>
        </h2>
        <p>
          Connect Claude, ChatGPT or Gemini to your panel and get campaign insights the moment you need them. Just type a question about clicks, conversions, payouts or anything else, and receive an answer from your live data in seconds.
        </p>
        <a href="#" className="ai-button">Discover the Integration →</a>
      </div>
    </section>
  )
}

export default AiAssistant