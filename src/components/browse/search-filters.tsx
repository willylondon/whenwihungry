"use client";

import { Icon } from "@/components/ui/icon";
import { useEffect, type FormEvent } from "react";

type SearchFiltersProps = {
  parishes: string[];
  categories: string[];
  activeQuery?: string;
  activeParish?: string;
  activeCategory?: string;
  activePrice?: string;
  activeRating?: string;
  activeSort?: string;
  activeView?: string;
};

export function SearchFilters({ activeCategory, activeParish, activePrice, activeQuery,
  activeRating, activeSort, activeView = "grid", categories, parishes }: SearchFiltersProps) {

  // Streaming can insert results after the browser has already tried the fragment.
  useEffect(() => {
    if (window.location.hash === "#results") {
      document.getElementById("results")?.scrollIntoView({ behavior: "instant" });
    }
  }, [activeView, activeQuery, activeParish, activeCategory, activePrice, activeRating, activeSort]);
  const activeCount = [activeParish, activeCategory, activePrice, activeRating, activeSort].filter(Boolean).length;
  // A view switch applies the whole form. Let diners combine filters before submitting.
  const applyOnChange = (event: FormEvent<HTMLFormElement>) => {
    const target = event.target as HTMLElement;
    if (target instanceof HTMLInputElement && target.type === "radio") event.currentTarget.requestSubmit();
  };
  return (
    <form action="/browse#results" method="get" className="filters card directory-filters" onChange={applyOnChange} key={[activeQuery, activeCategory, activeParish, activePrice, activeRating, activeSort, activeView].join("|")}>
      <label className="find-field">
        <Icon name="magnifier" size={22} />
        <span className="sr-only">Search food spots</span>
        <input defaultValue={activeQuery} name="q" placeholder="Dish, spot or parish" type="search" />
      </label>
      <button className="btn btn-primary" type="submit">Show results</button>
      <fieldset className="view-controls">
        <legend className="sr-only">Results view</legend>
        {(["grid", "list", "map"] as const).map(view => (
          <label key={view}>
            <input defaultChecked={activeView === view} name="view" type="radio" value={view} />
            <span><Icon name={view === "grid" ? "widget-4" : view} size={17} />{view}</span>
          </label>
        ))}
      </fieldset>
      <details className="refine">
        <summary className="filters-toggle">
          <Icon name="tuning-2" /> Filters{activeCount > 0 && <span className="filters-toggle-count">{activeCount}<span className="sr-only"> active</span></span>}
        </summary>
        <div className="refinements">
          <label className="filter-field"><span>Parish</span>
            <select className="filter-input" defaultValue={activeParish ?? ""} name="parish">
              <option value="">All parishes</option>
              {Array.from(new Set([...parishes, ...(activeParish ? [activeParish] : [])])).map(parish => <option key={parish} value={parish}>{parish}</option>)}
            </select>
          </label>
          <label className="filter-field"><span>Category</span>
            <select className="filter-input" defaultValue={activeCategory?.toLowerCase() ?? ""} name="category">
              <option value="">All categories</option>
              {Array.from(new Set([...categories.map(category => category.toLowerCase()), ...(activeCategory ? [activeCategory.toLowerCase()] : [])])).map(category => <option key={category} value={category.toLowerCase()}>{category}</option>)}
            </select>
          </label>
          <label className="filter-field"><span>Price</span>
            <select className="filter-input" defaultValue={activePrice ?? ""} name="price">
              <option value="">Any price</option>
              {["$", "$$", "$$$", "$$$$"].map(price => <option key={price} value={price}>{price}</option>)}
            </select>
          </label>
          <label className="filter-field"><span>Minimum rating (out of 5)</span>
            <select className="filter-input" defaultValue={activeRating ?? ""} name="rating">
              <option value="">Any rating</option>
              {["4.8", "4.6", "4.4"].map(rating => <option key={rating} value={rating}>{rating} and up</option>)}
            </select>
          </label>
          <label className="filter-field"><span>Sort by</span>
            <select className="filter-input" defaultValue={activeSort ?? ""} name="sort">
              <option value="">Recommended / relevance</option>
              <option value="popular">Most ratings</option><option value="rating">Highest rated</option>
              <option value="az">A to Z</option><option value="price-low">Price low to high</option><option value="price-high">Price high to low</option>
            </select>
          </label>
          <small className="rating-key">Ratings use approved community reviews where available, otherwise public ratings with a known count. Critic scores are separate.</small>
          <button className="btn btn-primary" type="submit">Apply filters</button>
        </div>
      </details>
    </form>
  );
}
