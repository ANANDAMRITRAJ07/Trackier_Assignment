import { useState } from 'react'
import { headerMenu } from '../data/menu'
import { brandName, headerLogo } from '../data/site'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openItem, setOpenItem] = useState(null)

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#" className="logo">
              <img src={headerLogo} alt={`${brandName} practice project`} style={{ height: '36px' }} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={menuOpen ? 'menu show' : 'menu'}>
          <nav>
            <ul className="nav-list">
              {headerMenu.map((item) => (
                <li
                  key={item.title}
                  className={openItem === item.title ? 'nav-item open' : 'nav-item'}
                >
                  {item.groups ? (
                    <button
                      type="button"
                      className="nav-link"
                      onClick={() => setOpenItem(openItem === item.title ? null : item.title)}
                    >
                      {item.title} ▾
                    </button>
                  ) : (
                    <a href="#" className="nav-link">{item.title}</a>
                  )}

                  {item.groups && (
                    <div className="dropdown">
                      {item.groups.map((group, index) => (
                        <ul key={index}>
                          {group.heading && <li className="dropdown-heading">{group.heading}</li>}
                          {group.links.map((link) => (
                            <li key={link}><a href="#">{link}</a></li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-buttons">
            <a href="#" className="btn btn-filled">Request Demo</a>
            <a href="#" className="btn btn-outline">Free Trial</a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header