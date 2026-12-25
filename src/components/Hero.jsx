import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="hero-tag">Partner Marketing Platform</span>
          <h1>
  One Platform-<br />
  Multiple Solutions for
  <span className="rotator">
    <span className="rotator-list">
      <span className="word-blue">Ad Networks</span>
      <span className="word-pink">Brands</span>
      <span className="word-green">Ad Agencies</span>
      <span className="word-blue" aria-hidden="true">Ad Networks</span>
    </span>
  </span>
</h1>
          <p>
            Track partners, compare results and understand your campaign
            performance from one place.
          </p>
          <div className="hero-buttons">
            <a href="#" className="btn btn-filled">Book a Demo</a>
            <a href="#" className="btn btn-outline">Explore the Platform</a>
          </div>
        </div>

        <div className="hero-media">
          <img src="/images/Hero.png" alt="Dashboard overview" />
        </div>
      </div>

      <img src="/images/banner-decor.svg" alt="" className="hero-decor" />
    </section>
  )
}

export default Hero