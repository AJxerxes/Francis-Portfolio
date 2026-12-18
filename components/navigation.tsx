"use client"

import { useEffect, useState } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"

const items = [
  { id: "about", label: "About" },
  { id: "work", label: "Selected work" },
  { id: "experience", label: "Experience" },
  { id: "approach", label: "Approach" },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")

  useEffect(() => {
    const onScroll = () => {
      const current = ["home", ...items.map((item) => item.id), "contact"]
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((entry): entry is { id: string; el: HTMLElement } => Boolean(entry.el))
        .filter(({ el }) => el.getBoundingClientRect().top <= 150)
        .at(-1)
      if (current) setActive(current.id)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return <header className="site-header"><div className="nav-inner"><a className="wordmark" href="#home" onClick={() => setOpen(false)}>FA<span>.</span></a><nav className={open ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">{items.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} className={active === item.id ? "active" : ""}>{item.label}</a>)}<a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a></nav><button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div></header>
}
