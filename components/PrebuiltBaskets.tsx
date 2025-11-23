// components/PrebuiltBaskets.tsx
"use client";

import { useCart } from "./CartContext";

const baskets = [
  {
    id: "small",
    name: "Small Basket",
    price: 1200,
    tagline: "A little something thoughtful.",
    href: "/small",
    image:
      "https://images.pexels.com/photos/5721914/pexels-photo-5721914.jpeg?auto=compress&cs=tinysrgb&w=800",
    contents: ["Mini candle", "2 snacks", "Handwritten note"],
  },
  {
    id: "medium",
    name: "Medium Basket",
    price: 2400,
    tagline: "Balanced, cozy and generous.",
    href: "/medium",
    image:
      "https://images.pexels.com/photos/3951628/pexels-photo-3951628.jpeg?auto=compress&cs=tinysrgb&w=800",
    contents: ["Scented candle", "4 snacks", "Soft towel", "Personal note"],
  },
  {
    id: "large",
    name: "Large Basket",
    price: 3900,
    tagline: "Our fullest, most luxurious option.",
    href: "/large",
    image:
      "https://images.pexels.com/photos/5721900/pexels-photo-5721900.jpeg?auto=compress&cs=tinysrgb&w=800",
    contents: [
      "Large candle",
      "Blanket",
      "6+ snacks",
      "Gift mug",
      "Personal note",
    ],
  },
];

export default function PrebuiltBaskets() {
  const { addItem } = useCart();

  return (
    <section
      id="prebuilt"
      className="py-16 bg-white border-t border-border"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Section heading */}
        <h2 className="text-3xl font-semibold text-center mb-2 text-foreground">
          Prebuilt Baskets
        </h2>
        <p className="text-muted text-center mb-10">
          Choose from our ready-made basket sizes.
        </p>

        {/* Basket cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {baskets.map((basket) => (
            <div
              key={basket.id}
              className="relative overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:-translate-y-1 hover:shadow-md group"
            >
              {/* Default state: image + name */}
              <div className="p-6 space-y-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-border/40">
                  <img
                    src={basket.image}
                    alt={basket.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {basket.name}
                  </h3>
                  <p className="text-sm text-muted">{basket.tagline}</p>
                  <p className="mt-2 text-sm font-semibold text-primary">
                    ₹{basket.price.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Hover overlay: contents + Add to cart */}
              <div className="absolute inset-0 flex flex-col justify-between bg-background/95 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {basket.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.25em] text-muted mb-3">
                    What&apos;s inside
                  </p>
                  <ul className="space-y-1 text-sm text-muted">
                    {basket.contents.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border p-6">
                  <button
                    onClick={() =>
                      addItem(
                        {
                          id: basket.id,
                          name: basket.name,
                          price: basket.price,
                          image: basket.image,
                          type: "prebuilt",
                        },
                        1
                      )
                    }
                    className="block w-full text-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
