import Link from "next/link";
import { CoverDish } from "./cover-dish";
import { Icon } from "@/components/ui/icon";

export function HeroSection({ foodSpotCountLabel }: { foodSpotCountLabel: string | null }) {
  return (
    <section className="cover" aria-labelledby="cover-title">
      <CoverDish />
      <div className="container cover-content">
        <p className="cover-kicker"><span aria-hidden="true" className="ja-flag" /> Jamaica’s independent food guide</p>
        <h1 id="cover-title" aria-label="If the food bad, me a go tell you straight.">
          <span aria-hidden="true">If the food bad,</span>{" "}
          <span aria-hidden="true">me a go tell you</span>{" "}
          <em aria-hidden="true">straight.</em>
        </h1>
        <form className="cover-search" role="search" action="/browse" method="get">
          <Icon name="magnifier" size={23}/>
          <label htmlFor="hero-search-input" className="sr-only">Search food spots</label>
          <input id="hero-search-input" type="search" name="q" placeholder="What yuh hungry for?" autoComplete="off" />
          <button type="submit">Search <Icon name="arrow-right" size={20}/></button>
        </form>
        <div className="cover-links">
          <Link href="/nearby"><Icon name="map-point" size={18}/> Near me</Link>
          <Link href="/browse">Explore {foodSpotCountLabel ?? "all"} food spots <Icon name="arrow-right-up" size={16}/></Link>
        </div>
      </div>
    </section>
  );
}
