import { Link } from "react-router-dom";
import { ArrowRight, MapPin, IceCream, Sparkles, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import hero from "@/assets/hero-cone.png";

const Index = () => {
  const featured = products.filter((p) => p.highlight);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-primary-glow/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-10 w-96 h-96 rounded-full bg-cream/60 blur-3xl" />

        <div className="container-soft relative grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 bg-white/70 backdrop-blur px-4 py-1.5 rounded-full text-xs font-semibold text-primary-deep shadow-soft">
              <Sparkles className="h-3.5 w-3.5" /> Sorvetes artesanais desde 2014
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary-deep mt-5 leading-[1.05]">
              Um pedacinho de
              <span className="block text-primary"> felicidade gelada</span>
              em Maceió.
            </h1>
            <p className="mt-5 text-lg text-foreground/70 max-w-lg leading-relaxed">
              Sabores criados com carinho, ingredientes selecionados e aquele
              capricho que faz toda diferença. Simplesmente deliciosos.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary-deep shadow-soft text-base h-12 px-7">
                <Link to="/cardapio">
                  Ver cardápio <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-primary/30 text-primary-deep hover:bg-secondary text-base h-12 px-7">
                <Link to="/lojas">
                  <MapPin className="mr-1 h-4 w-4" /> Encontrar loja
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-white/60 shadow-glow" />
            </div>
            <img
              src={hero}
              alt="Casquinha de sorvete artesanal Belo Monte"
              className="relative w-72 md:w-[420px] drop-shadow-2xl animate-float rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container-soft py-16 md:py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-primary">Os queridinhos</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-deep mt-2">Mais pedidos da casa</h2>
          </div>
          <Link to="/cardapio" className="text-sm font-semibold text-primary hover:text-primary-deep transition-smooth inline-flex items-center gap-1">
            Ver tudo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Brand presentation */}
      <section className="bg-gradient-cream py-16 md:py-24">
        <div className="container-soft grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-primary">Nossa história</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-deep mt-2">
              Feito por gente daqui, para o coração da gente.
            </h2>
            <p className="mt-5 text-foreground/70 leading-relaxed">
              Desde 2014 a Belo Monte transforma ingredientes simples em momentos
              inesquecíveis. Cada sabor é pensado para reunir famílias, amigos e
              quem ama um bom sorvete artesanal.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-4">
              {[
                { icon: IceCream, label: "30+ sabores" },
                { icon: MapPin, label: "4 lojas em Maceió" },
                { icon: Heart, label: "Desde 2014" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="bg-white/70 backdrop-blur rounded-2xl p-4 text-center shadow-soft">
                  <Icon className="h-6 w-6 text-primary mx-auto mb-2" />
                  <span className="text-xs font-semibold text-primary-deep">{label}</span>
                </div>
              ))}
            </div>
            <Button asChild className="mt-8 rounded-full bg-primary hover:bg-primary-deep">
              <Link to="/sobre">Conhecer a marca <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={products[2].image} alt="" className="rounded-3xl shadow-card aspect-square object-cover translate-y-6" />
            <img src={products[3].image} alt="" className="rounded-3xl shadow-card aspect-square object-cover" />
            <img src={products[5].image} alt="" className="rounded-3xl shadow-card aspect-square object-cover" />
            <img src={products[7].image} alt="" className="rounded-3xl shadow-card aspect-square object-cover translate-y-6" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-soft py-16 md:py-24">
        <div className="bg-gradient-primary rounded-[2.5rem] p-10 md:p-16 text-center shadow-soft relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-16 -left-10 w-72 h-72 rounded-full bg-white/10" />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground">Tá calor? A gente resolve.</h2>
            <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
              Passe em uma das nossas lojas e escolha o seu sabor preferido.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full bg-white text-primary hover:bg-cream h-12 px-8 text-base font-semibold">
              <Link to="/lojas"><MapPin className="mr-2 h-4 w-4" /> Encontrar a loja mais próxima</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
