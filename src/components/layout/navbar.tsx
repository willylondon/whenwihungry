"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";

const links = [
  { href: "/browse", label: "Food spots" },
  { href: "/reviews", label: "Reviews" },
  { href: "/#cravings", label: "Cravings" },
  { href: "/#parishes", label: "Parishes" },
  { href: "/about", label: "About" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <header className="mast" onKeyDown={event => {
      if (event.key === "Escape" && open) { close(); toggle.current?.focus(); }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <div className="container mast-row">
        <Link href="/" className="wordmark" aria-label="WhenWiHungry home" onClick={close}>When<span>Wi</span>Hungry</Link>
        <nav aria-label="Primary" className={open ? "mast-links is-open" : "mast-links"} id="primary-nav">
          {links.map(({ href, label }, index) => <Link ref={index === 0 ? firstLink : undefined} key={href} href={href} onClick={close}
            aria-current={pathname === href || pathname.startsWith(href + "/") ? "page" : undefined}>{label}</Link>)}
          <Link className="narrow-only" href="/nearby" onClick={close}>Near me</Link>
          <Link className="narrow-only" href="/account" onClick={close}>Account</Link>
          <Link className="narrow-only" href="/get-reviewed" onClick={close}>Get reviewed</Link>
        </nav>
        <div className="mast-actions">
          <Link href="/saved" aria-label="Saved spots" title="Saved spots" onClick={close}><Icon name="bookmark" size={23}/></Link>
          <Link className="wide-only" href="/account" aria-label="Account" title="Account"><Icon name="user-circle" size={25}/></Link>
          <Link href="/get-reviewed" className="wide-only pitch">Get reviewed <Icon name="arrow-right-up" /></Link>
          <button ref={toggle} type="button" className="narrow-only" aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-nav" aria-expanded={open} onClick={() => { setOpen(!open); if (!open) requestAnimationFrame(() => firstLink.current?.focus({ preventScroll: true })); }}>
            <Icon name={open ? "close-circle" : "hamburger-menu"} size={27} />
          </button>
        </div>
      </div>
    </header>
  );
}
