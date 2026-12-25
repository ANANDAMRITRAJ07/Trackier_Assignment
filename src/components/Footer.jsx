import { FaLinkedinIn, FaFacebookF, FaInstagram, FaYoutube, FaXTwitter } from 'react-icons/fa6'
import { footerColumns, policyLinks } from '../data/footer'
import { brandName, footerLogo, socialLinks } from '../data/site'
import './Footer.css'

const icons = {
  LinkedIn: FaLinkedinIn,
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  X: FaXTwitter,
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#">
            <img src={footerLogo} alt={`${brandName} practice project`} style={{ height: '36px' }} />
          </a>
          <div className="socials">
            {socialLinks.map((social) => {
              const Icon = icons[social.name]
              return (
                <a key={social.name} href={social.url} aria-label={social.name}>
                  <Icon aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="footer-columns">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>Practice project. Not affiliated with Trackier.</span>
          {policyLinks.map((link) => (
            <a key={link} href="#">{link}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer