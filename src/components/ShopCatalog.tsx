"use client";

import Image from "next/image";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

const types = Array.from(new Set(products.map((product) => product.type)));
const packSizes = Array.from(new Set(products.map((product) => product.weight)));
const priceRanges = [
  { id: "under-300", label: "Under ₹300", min: 0, max: 300 },
  { id: "301-500", label: "₹301 - ₹500", min: 301, max: 500 },
  { id: "over-500", label: "₹501 and above", min: 501, max: Infinity },
];

type ShopCatalogProps = {
  initialQuery: string;
  initialType: string;
};

export default function ShopCatalog({ initialQuery, initialType }: ShopCatalogProps) {
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    () => types.includes(initialType) ? [initialType] : [],
  );
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedPackSizes, setSelectedPackSizes] = useState<string[]>([]);
  const [sort, setSort] = useState("featured");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMinPrice, setAppliedMinPrice] = useState<number | null>(null);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number | null>(null);
  const [priceError, setPriceError] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { language, t } = useLanguage();

  const searchFiltered = useMemo(() => {
    const query = initialQuery.trim().toLocaleLowerCase(language === "ta" ? "ta-IN" : "en-IN");
    return products.filter((product) => !query || [
      product.name,
      product.nameTanglish,
      product.nameTa,
      product.type,
      product.typeTa,
      product.description,
      product.descriptionTa,
    ].join(" ").toLocaleLowerCase(language === "ta" ? "ta-IN" : "en-IN").includes(query));
  }, [initialQuery, language]);

  const filtered = useMemo(() => {
    return searchFiltered.filter((product) => {
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(product.type);
      const matchesPriceRange = selectedPriceRanges.length === 0 || selectedPriceRanges.some((rangeId) => {
        const range = priceRanges.find((item) => item.id === rangeId);
        return range !== undefined && product.price >= range.min && product.price <= range.max;
      });
      const matchesCustomPrice =
        (appliedMinPrice === null || product.price >= appliedMinPrice) &&
        (appliedMaxPrice === null || product.price <= appliedMaxPrice);
      const matchesPackSize = selectedPackSizes.length === 0 || selectedPackSizes.includes(product.weight);

      return matchesType && matchesPriceRange && matchesCustomPrice && matchesPackSize;
    });
  }, [
    appliedMaxPrice,
    appliedMinPrice,
    selectedPackSizes,
    selectedPriceRanges,
    selectedTypes,
    searchFiltered,
  ]);

  const visible = useMemo(() => [...filtered].sort((a, b) =>
    sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : a.id - b.id,
  ), [filtered, sort]);

  const hasFilters =
    Boolean(initialQuery) ||
    selectedTypes.length > 0 ||
    selectedPriceRanges.length > 0 ||
    selectedPackSizes.length > 0 ||
    appliedMinPrice !== null ||
    appliedMaxPrice !== null;

  function applyCustomPrice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);
    if ((min !== null && (!Number.isFinite(min) || min < 0)) ||
        (max !== null && (!Number.isFinite(max) || max < 0))) {
      setPriceError(t("Enter a valid non-negative price."));
      return;
    }
    if (min !== null && max !== null && min > max) {
      setPriceError(t("Minimum price must not exceed maximum price."));
      return;
    }
    setPriceError("");
    setAppliedMinPrice(min);
    setAppliedMaxPrice(max);
  }

  function toggleValue(values: string[], value: string, setValues: (next: string[]) => void) {
    setValues(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  }

  function clearFilters() {
    setSelectedTypes([]);
    setSelectedPriceRanges([]);
    setSelectedPackSizes([]);
    setMinPrice("");
    setMaxPrice("");
    setAppliedMinPrice(null);
    setAppliedMaxPrice(null);
    setPriceError("");
  }

  return (
    <main className="shop-page">
      <h1 className="visually-hidden">{t("Honey, in its many forms")}</h1>

      <nav className="shop-category-strip" aria-label={t("Browse product categories")}>
        <button
          type="button"
          className={`shop-category-chip ${selectedTypes.length === 0 ? "active" : ""}`}
          aria-pressed={selectedTypes.length === 0}
          onClick={() => setSelectedTypes([])}
        >
          <span className="shop-category-circle shop-category-all">ALL</span>
          <span>{t("Shop All")}</span>
        </button>
        {types.map((type) => {
          const product = products.find((item) => item.type === type);
          if (!product) return null;
          const selected = selectedTypes.length === 1 && selectedTypes[0] === type;
          return (
            <button
              type="button"
              key={type}
              className={`shop-category-chip ${selected ? "active" : ""}`}
              aria-pressed={selected}
              onClick={() => setSelectedTypes(selected ? [] : [type])}
            >
              <span className="shop-category-circle">
                <Image src={product.image} alt="" fill sizes="64px" quality={75} />
              </span>
              <span>{language === "ta" ? product.typeTa : type}</span>
            </button>
          );
        })}
      </nav>

      <div className="shop-toolbar container">
        <button
          className="shop-filter-toggle"
          type="button"
          aria-expanded={filtersOpen}
          aria-controls="shop-filters"
          onClick={() => setFiltersOpen((open) => !open)}
        >
          <SlidersHorizontal size={16} />
          {t("Filter")}
        </button>
        <p className="shop-results-count" role="status">
          <span>{visible.length === 0 ? "0" : `1-${visible.length}`} {t("of")} {searchFiltered.length} {t("Results")}</span>
          {initialQuery && <Link href="/shop">{t("Clear search")}</Link>}
        </p>
        <label className="shop-sort">
          <span>{t("Sort by")}:</span>
          <select aria-label={t("Sort products")} value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">{t("Default")}</option>
            <option value="low">{t("Price: low to high")}</option>
            <option value="high">{t("Price: high to low")}</option>
          </select>
        </label>
      </div>

      <div className="shop-workspace container">
        <aside id="shop-filters" className={`shop-filter-panel ${filtersOpen ? "open" : ""}`}>
          <details open>
            <summary>{t("Categories")}<span aria-hidden="true">−</span></summary>
            <div className="shop-filter-options">
              {types.map((type) => {
                const product = products.find((item) => item.type === type);
                const count = products.filter((item) => item.type === type).length;
                return (
                  <label key={type}>
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => toggleValue(selectedTypes, type, setSelectedTypes)}
                    />
                    <span>{language === "ta" && product ? product.typeTa : type}</span>
                    <small>({count})</small>
                  </label>
                );
              })}
            </div>
          </details>

          <details open>
            <summary>{t("Price")}<span aria-hidden="true">−</span></summary>
            <div className="shop-filter-options">
              {priceRanges.map((range) => (
                <label key={range.id}>
                  <input
                    type="checkbox"
                    checked={selectedPriceRanges.includes(range.id)}
                    onChange={() => toggleValue(selectedPriceRanges, range.id, setSelectedPriceRanges)}
                  />
                  <span>{t(range.label)}</span>
                </label>
              ))}
            </div>
            <form className="shop-price-form" onSubmit={applyCustomPrice}>
              <label>
                <span className="visually-hidden">{t("Minimum price")}</span>
                <input type="number" min="0" inputMode="numeric" placeholder={t("Min")} value={minPrice} onChange={(event) => setMinPrice(event.target.value)} />
              </label>
              <span aria-hidden="true">-</span>
              <label>
                <span className="visually-hidden">{t("Maximum price")}</span>
                <input type="number" min="0" inputMode="numeric" placeholder={t("Max")} value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} />
              </label>
              <button type="submit">{t("Apply")}</button>
            </form>
            {priceError && <p className="shop-filter-error" role="alert">{priceError}</p>}
          </details>

          <details open>
            <summary>{t("Pack size")}<span aria-hidden="true">−</span></summary>
            <div className="shop-filter-options">
              {packSizes.map((packSize) => {
                const product = products.find((item) => item.weight === packSize);
                return (
                  <label key={packSize}>
                    <input
                      type="checkbox"
                      checked={selectedPackSizes.includes(packSize)}
                      onChange={() => toggleValue(selectedPackSizes, packSize, setSelectedPackSizes)}
                    />
                    <span>{language === "ta" && product ? product.weightTa : packSize}</span>
                    <small>({products.filter((item) => item.weight === packSize).length})</small>
                  </label>
                );
              })}
            </div>
          </details>

          {hasFilters && (
            <button className="shop-clear-filters" type="button" onClick={clearFilters}>
              {t("Clear filters")}
            </button>
          )}
        </aside>

        <section className="shop-products" aria-label={t("Products")}>
          {visible.length ? (
            <div className="product-grid">
              {visible.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="shop-empty-state">
              <h2>{t("No products found")}</h2>
              <p>{t("Try another search or browse the full catalogue.")}</p>
              <button type="button" className="reference-button reference-button-gold" onClick={clearFilters}>{t("Clear filters")}</button>
              {initialQuery && <Link className="bee-text-link" href="/shop">{t("Clear search")}</Link>}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
