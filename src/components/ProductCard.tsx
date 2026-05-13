import type { Product } from "@/data/products";

export const ProductCard = ({ product }: { product: Product }) => (
  <article className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-soft transition-smooth hover:-translate-y-1 border border-border/40">
    <div className="aspect-square overflow-hidden bg-secondary">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="w-full h-full object-cover transition-smooth group-hover:scale-105"
      />
    </div>
    <div className="p-5">
      <span className="text-xs font-semibold uppercase tracking-wider text-primary">{product.category}</span>
      <h3 className="font-display text-xl font-semibold mt-1 text-foreground">{product.name}</h3>
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{product.description}</p>
    </div>
  </article>
);
