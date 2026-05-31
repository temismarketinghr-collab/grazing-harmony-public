"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Product = {
  id: string;
  numeral: string;
  name: string;
  priceFrom: string;
  blurb: string;
  tags: string[];
  /** product photo (in /public/products) */
  image: string;
  /** brand gradient shown behind the photo while it loads */
  panel: string;
};

const PRODUCTS: Product[] = [
  {
    id: "cups",
    numeral: "I",
    name: "Charcuterie Cups",
    priceFrom: "$15",
    blurb:
      "Individually composed cups — cured meats, aged cheeses, and seasonal fruit, portioned for effortless grazing.",
    tags: ["Prosciutto", "Manchego", "Honeycomb", "Fig"],
    image: "/products/cups.webp",
    panel:
      "linear-gradient(150deg, #6B2737 0%, #8a3a4c 45%, #D4A574 140%)",
  },
  {
    id: "boards",
    numeral: "II",
    name: "Signature Boards",
    priceFrom: "$85",
    blurb:
      "Hand-arranged boards layered with abundance — a centerpiece built to be admired before it is shared.",
    tags: ["Soppressata", "Brie", "Marcona", "Quince"],
    image: "/products/boards.webp",
    panel:
      "linear-gradient(150deg, #2B2B2B 0%, #6B2737 60%, #D4A574 150%)",
  },
  {
    id: "tables",
    numeral: "III",
    name: "Grazing Tables",
    priceFrom: "$270",
    blurb:
      "A full table set with intention — flowing arrangements that turn a gathering into an occasion.",
    tags: ["Charcuterie", "Crudité", "Artisan Bread", "Florals"],
    image: "/products/tables.webp",
    panel:
      "linear-gradient(150deg, #D4A574 0%, #b9824f 55%, #6B2737 150%)",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14 },
  },
};

const item = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Products() {
  return (
    <section
      id="collection"
      className="relative bg-cream px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center md:mb-24"
        >
          <span className="font-body text-xs uppercase tracking-wide2 text-honey">
            The Collection
          </span>
          <h2 className="mt-5 font-display text-5xl font-light leading-[1.05] text-charcoal md:text-7xl">
            Curated for the gathering
          </h2>
          <p className="mx-auto mt-6 max-w-xl font-body text-base font-light leading-relaxed text-charcoal/70">
            Three ways to set your table — from a single handheld cup to a table
            that becomes the evening&apos;s centerpiece.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7"
        >
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white/40 shadow-sm transition-shadow duration-500 hover:shadow-burgundy"
    >
      {/* Visual panel */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden"
        style={{ background: product.panel }}
      >
        {/* product photo */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* readability scrim — darkens top corner (numeral) and bottom band (chips) */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/65 via-charcoal/5 to-charcoal/25" />

        {/* burgundy glow — subtle at rest, blooms on hover */}
        <span className="pointer-events-none absolute inset-0 bg-burgundy/10 transition-colors duration-500 group-hover:bg-burgundy/35" />

        {/* faint serif numeral */}
        <span className="pointer-events-none absolute right-5 top-3 font-display text-[7rem] font-light leading-none text-cream/70 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] md:text-[8rem]">
          {product.numeral}
        </span>

        {/* sheen sweep on hover */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

        {/* Floating ingredient tag chips — rise in on hover */}
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5">
          {product.tags.map((tag, i) => (
            <span
              key={tag}
              className="translate-y-3 rounded-full border border-cream/30 bg-cream/15 px-3 py-1 font-body text-[0.7rem] tracking-wide text-cream opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Caption */}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl font-medium text-charcoal md:text-3xl">
            {product.name}
          </h3>
          <span className="whitespace-nowrap font-body text-sm tracking-wide text-burgundy">
            {product.priceFrom}
            <span className="text-charcoal/45">+</span>
          </span>
        </div>
        <p className="mt-4 font-body text-sm font-light leading-relaxed text-charcoal/70">
          {product.blurb}
        </p>

        <a
          href="#collection"
          className="mt-7 inline-flex items-center gap-2 font-body text-xs uppercase tracking-luxe text-charcoal transition-colors hover:text-burgundy"
        >
          Order
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </div>

      {/* burgundy glow ring on hover */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent transition-all duration-500 group-hover:ring-burgundy/40" />
    </motion.article>
  );
}
