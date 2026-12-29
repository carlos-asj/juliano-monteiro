import { useState, useEffect } from 'react'
import { nav } from '../data/content'
export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={solid || open ? 'header solid' : 'header'}>
      <a href="#inicio"><img src="/images/logo.png" alt="Carlos Alberto" height="36" /></a>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? 'open' : ''}>
        {nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  )
}
