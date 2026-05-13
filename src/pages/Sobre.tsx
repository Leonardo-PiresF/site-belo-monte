import { Layout } from "@/components/Layout";
import { Heart, Leaf, Smile, Star } from "lucide-react";
import logo from "@/assets/logo-belo-monte.jpg";

const values = [
  { icon: Leaf, title: "Artesanal", text: "Receitas feitas em pequenos lotes, com ingredientes selecionados." },
  { icon: Heart, title: "Feito com carinho", text: "Cada sabor passa por mãos que amam o que fazem." },
  { icon: Smile, title: "Para todo mundo", text: "Famílias, amigos, momentos do dia a dia – sempre tem um sabor pra você." },
  { icon: Star, title: "Qualidade local", text: "Orgulho alagoano há mais de uma década." },
];

const Sobre = () => (
  <Layout>
    <section className="container-soft py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-primary">Nossa história</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-deep mt-2">
            Simplesmente deliciosos desde 2014.
          </h1>
          <div className="mt-6 space-y-4 text-foreground/75 leading-relaxed">
            <p>
              A Belo Monte nasceu em 2014, em Maceió, com uma ideia simples: fazer
              sorvete de verdade, com sabor de verdade. Começamos pequenos, com
              uma única loja e muita vontade de servir bem.
            </p>
            <p>
              Mais de uma década depois, somos parte da rotina de milhares de
              alagoanos. Crescemos, abrimos novas unidades, criamos novos
              sabores, mas continuamos com o mesmo capricho do primeiro dia.
            </p>
            <p>
              Aqui, sorvete não é só uma sobremesa: é encontro, é memória, é
              aquele sorriso depois do primeiro gole do milkshake. É o nosso
              jeitinho de levar um pedacinho de felicidade pra cada cliente.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-primary rounded-[3rem] -rotate-3 opacity-20" />
          <div className="relative bg-white rounded-[3rem] p-10 shadow-card text-center">
            <img src={logo} alt="Belo Monte logo" className="h-32 w-32 mx-auto rounded-full shadow-soft" />
            <p className="font-display text-2xl text-primary-deep mt-6 italic">
              "Sorvetes artesanais, simplesmente deliciosos."
            </p>
            <p className="text-sm text-muted-foreground mt-3">— Belo Monte Sorveteria</p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-gradient-cream py-16 md:py-20">
      <div className="container-soft">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-deep text-center">
          O que nos move
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-white rounded-3xl p-6 shadow-soft text-center hover:-translate-y-1 transition-smooth">
              <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mx-auto">
                <Icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary-deep mt-4">{title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Sobre;
