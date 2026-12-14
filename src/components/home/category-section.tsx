import Image from "next/image";
import Link from "next/link";
import { cravingHref } from "@/lib/cravings";
import { Icon } from "@/components/ui/icon";

const categories = [
  ["jerk", "Jerk"],
  ["seafood", "Seafood"],
  ["cook-shop", "Cook shops"],
  ["patties", "Patties"]
] as const;

export function CategorySection() {
  return (
    <section className="container craving-index" id="cravings" aria-labelledby="cravings-title">
      <div className="index-heading">
        <h2 id="cravings-title">Browse by craving</h2>
        <Link href="/browse">All food spots <Icon name="arrow-right" /></Link>
      </div>
      <div className="craving-covers">
        {categories.map(([slug, label]) => (
          <Link key={slug} href={cravingHref(slug)}>
            <Image src={`/images/editorial/${slug}.webp`} alt="" fill sizes="(max-width: 720px) 46vw, 320px" />
            <strong>{label}</strong><Icon name="arrow-right-up" size={27}/>
          </Link>
        ))}
      </div>
    </section>
  );
}
