"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";

const dishes = [
  { image: "cover", name: "Jerk chicken", href: "/cravings/jerk" },
  { image: "seafood", name: "Escovitch fish", href: "/cravings/seafood" },
  { image: "cook-shop", name: "Oxtail", href: "/browse?q=oxtail" },
  { image: "patties", name: "Beef patties", href: "/cravings/patties" }
];

export function CoverDish() {
  const [index, setIndex] = useState(0);
  const dish = dishes[index];
  return <>
    <div className="cover-photo" aria-hidden="true">
      <Image key={dish.image} alt="" src={`/images/editorial/${dish.image}.webp`} fill
        sizes={index ? "(max-width: 720px) 750px, 80vw" : "(max-width: 1100px) 1260px, 100vw"} priority={index === 0} className={index ? "close-up" : ""} />
    </div>
    <div className="cover-picker" role="group" aria-label="Featured dishes">
      <span aria-live="polite" aria-atomic="true"><Link href={dish.href}>{dish.name} <Icon name="arrow-right-up" size={18} /></Link></span>
      <button type="button" aria-label="Previous dish" onClick={() => setIndex((index + dishes.length - 1) % dishes.length)}><Icon name="arrow-left" size={23} /></button>
      <button type="button" aria-label="Next dish" onClick={() => setIndex((index + 1) % dishes.length)}><Icon name="arrow-right" size={23} /></button>
    </div>
  </>;
}
