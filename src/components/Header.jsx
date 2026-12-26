import { useState } from 'react'
import {
  FaChartPie, FaFileInvoice, FaBullhorn, FaGear, FaUserSecret,
  FaBagShopping, FaBuildingColumns, FaWallet, FaPlane, FaCircleNodes,
  FaCloud, FaUsers, FaArrowRight, FaBook, FaBlog, FaFileContract,
  FaBookOpen, FaChartColumn, FaListCheck, FaRotate, FaFileLines,
  FaYoutube, FaCircleQuestion, FaBriefcase, FaNewspaper, FaHeadset,
  FaArrowRightArrowLeft, FaUserLock, FaHandHoldingHeart,
} from 'react-icons/fa6'
import { headerMenu } from '../data/menu'
import { brandName, headerLogo, footerLogo } from '../data/site'
import './Header.css'

const icons = {
  'Marketing Analytics': FaChartPie,
  'Automated Invoicing': FaFileInvoice,
  'Campaign Management': FaBullhorn,
  'Marketing Automation': FaGear,
  'Fraud Prevention': FaUserSecret,
  'E-Commerce': FaBagShopping,
  Banking: FaBuildingColumns,
  Fintech: FaWallet,
  Travel: FaPlane,
  'Media & Networks': FaCircleNodes,
  SaaS: FaCloud,
  'Performance Marketing Software': FaChartPie,
  'Affiliate Tracking Software': FaCircleNodes,
  'Partner Ecosystem': FaUsers,
  Glossary: FaBook,
  Blogs: FaBlog,
  'Case Studies': FaFileContract,
  'E-Books and Guides': FaBookOpen,
  'Industry Reports': FaChartColumn,
  Checklist: FaListCheck,
  'Product Updates': FaRotate,
  Whitepaper: FaFileLines,
  Watchroom: FaYoutube,
  'Who We Are': FaCircleQuestion,
  Careers: FaBriefcase,
  Newsroom: FaNewspaper,
  'Contact Us': FaHeadset,
  'Compare Us': FaArrowRightArrowLeft,
  'Security and Compliance': FaUserLock,
  'Social Impact': FaHandHoldingHeart,
}

function Header({ light }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openItem, setOpenItem] = useState(null)

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">
          <img
            src={light ? footerLogo : headerLogo}
            alt={`${brandName} practice project`}
            style={{ height: '36px' }}
          />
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
              {headerMenu.map((item) => {
                const isMega = item.title === 'Platform'
                let itemClass = 'nav-item'
                if (isMega) itemClass += ' mega'
                if (openItem === item.title) itemClass += ' open'

                return (
                  <li key={item.title} className={itemClass}>
                    {item.groups ? (
                      <button
                        type="button"
                        className="nav-link"
                        onClick={() => setOpenItem(openItem === item.title ? null : item.title)}
                      >
                        {item.title} ▾
                      </button>
                    ) : (
                      <a href={item.title === 'Pricing' ? '/pricing' : '#'} className="nav-link">
                        {item.title}
                      </a>
                    )}

                    {item.groups && (
                      <div className={isMega ? 'dropdown mega-menu' : 'dropdown icon-menu'}>
                        {item.groups.map((group, index) => (
                          <ul key={index}>
                            {group.heading && <li className="dropdown-heading">{group.heading}</li>}
                            {group.links.map((link) => {
                              const Icon = icons[link]
                              return (
                                <li key={link}>
                                  <a href="#">
                                    {Icon && <span className="mega-icon"><Icon aria-hidden="true" /></span>}
                                    <span>{link}</span>
                                    {isMega && index === 2 && <FaArrowRight className="mega-arrow" aria-hidden="true" />}
                                  </a>
                                </li>
                              )
                            })}
                          </ul>
                        ))}
                        {isMega && <img src="/images/menu-bear.png" alt="" className="mega-bear" />}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="header-buttons">
            <a href="/demo" className="btn btn-filled">Request Demo</a>
            <a href="/trial" className="btn btn-outline">Free Trial</a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header