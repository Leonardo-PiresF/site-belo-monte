import { Layout } from "@/components/Layout";
import { stores } from "@/data/stores";
import { Clock, MapPin, Phone } from "lucide-react";

const Lojas = () => (
  <Layout>
    <section className="container-soft py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs uppercase tracking-widest font-semibold text-primary">Onde nos encontrar</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-deep mt-2">
          Nossas lojas em Maceió
        </h1>
        <p className="mt-4 text-foreground/70">
          Estamos pertinho de você. Passe para um sorvete!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        {stores.map((s) => (
          <article key={s.id} className="bg-card rounded-3xl overflow-hidden shadow-card border border-border/40 hover:shadow-soft transition-smooth">
            <div className="aspect-video">
              <iframe
                title={`Mapa - ${s.name}`}
                src={s.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
            <div className="p-6">
              <h2 className="font-display text-2xl font-bold text-primary-deep">{s.name}</h2>
              <ul className="mt-4 space-y-3 text-sm text-foreground/80">
                <li className="flex items-start gap-3"><MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {s.address}</li>
                <li className="flex items-start gap-3"><Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {s.hours}</li>
                <li className="flex items-start gap-3"><Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" /> {s.phone}</li>
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  </Layout>
);

export default Lojas;
