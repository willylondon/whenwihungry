import Link from "next/link";

const FOOTER_LINKS: { heading: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  { heading: "Eat", links: [
    { href: "/reviews", label: "Reviews" },
    { href: "/browse", label: "All food spots" },
    { href: "/cravings/jerk", label: "Jerk" },
    { href: "/cravings/seafood", label: "Seafood" },
    { href: "/cravings/cook-shop", label: "Cook shops" },
    { href: "/cravings/cheap-eats", label: "Cheap eats" }
  ] },
  { heading: "WhenWiHungry", links: [
    { href: "/about", label: "About the critic" },
    { href: "/get-reviewed", label: "Get your spot reviewed" },
    { href: "/restaurants/kingston", label: "Restaurants in Kingston" },
    { href: "/restaurants/portland", label: "Restaurants in Portland" },
    { href: "/privacy", label: "Privacy and contact" }
  ] },
  { heading: "Follow", links: [
    { href: "https://tiktok.com/@whenwihungry", label: "TikTok", external: true },
    { href: "https://instagram.com/whenwihungry", label: "Instagram", external: true },
    { href: "https://youtube.com/@whenwihungry", label: "YouTube", external: true }
  ] }
];

export function Footer() {
  return (
    <footer className="board-footer">
      <div className="board-footer-inner">
        <div className="board-footer-brand">
          <Link href="/" className="wordmark" aria-label="WhenWiHungry home">When<span>Wi</span>Hungry</Link>
          <p>Jamaican food, reviewed honestly. No paid verdicts, and every hosted meal disclosed.</p>
        </div>
        {FOOTER_LINKS.map(section => <nav key={section.heading} aria-label={section.heading}>
          <h2>{section.heading}</h2>
          <ul>
            {section.links.map(link => <li key={link.href}>
              {link.external
                ? <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<span className="sr-only"> (opens in a new tab)</span></a>
                : <Link href={link.href}>{link.label}</Link>}
            </li>)}
          </ul>
        </nav>)}
      </div>
      <div className="board-footer-base">
        <span>Cover and craving artwork created with AI. Review photos are from our visits.</span>
        <a href="https://www.figma.com/community/file/1166831539721848736" rel="noreferrer">Solar icons by 480 Design</a>
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        <span>© {new Date().getFullYear()} WhenWiHungry</span>
        <span>Critic reviews are the critic&apos;s own independent opinion. Spots without a verdict are listings only.</span>
      </div>
    </footer>
  );
}
