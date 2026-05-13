import { useState } from "react";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/data/products";
import { cn } from "@/lib/utils";

const Cardapio = () => {
  const [active, setActive] = useState<(typeof categories)[number] | "Todos">("Todos");
  const filtered = active === "Todos" ? products : products.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="container-soft py-12 md:py-16">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-widest font-semibold text-primary">Nosso cardápio</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-deep mt-2">
            Sabores para todos os gostos
          </h1>
          <p className="mt-4 text-foreground/70">
            Sorvetes, milkshakes, picolés e sobremesas feitos com muito carinho.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mt-10">
          {(["Todos", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={cn(
                "px-5 py-2 rounded-full text-sm font-semibold transition-smooth",
                active === c
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-secondary text-primary-deep hover:bg-primary/10"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Cardapio;
