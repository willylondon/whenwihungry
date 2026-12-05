import Link from "next/link";
import { cravingHref, featuredCravings } from "@/lib/cravings";

export function CategorySection() {
  return (
    <section className="section alt">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>Browse by craving</h2>
          </div>
        </div>
        <div className="category-grid">
          {featuredCravings.map(({ slug, label }) => (
            <Link
              className="category-chip card"
              href={cravingHref(slug)}
              key={slug}
            >
              <strong>{label}</strong>
              <span>{getCategoryLine(label)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function getCategoryLine(category: string) {
  const lines: Record<string, string> = {
    Jerk: "Smoke, spice, festival, and no dry chicken business.",
    "Cook Shop": "Rice, peas, gravy, queue moving, cash ready.",
    Seafood: "Fry fish, bammy, pepper sauce, and sea breeze.",
    "Cheap Eats": "Big value without the sad plate energy.",
  };

  return lines[category] ?? "See the places worth checking first.";
}
