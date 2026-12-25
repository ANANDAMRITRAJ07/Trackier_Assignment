import { brands } from '../data/brands'
import './LogoStrip.css'

function LogoStrip() {
  return (
    <section className="logo-strip">
      <div className="logo-window">
        <div className="logo-track" style={{ animationDuration: `${brands.length * 6}s` }}>
          {[...brands, ...brands].map((brand, index) => (
            <div key={index} className="logo-slot">
              <img src={brand.logo} alt={brand.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogoStrip