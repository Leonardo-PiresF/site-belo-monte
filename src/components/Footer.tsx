import { Instagram, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo-belo-monte.jpg";

export const Footer = () => (
  <footer className="mt-24 bg-primary-deep text-primary-foreground">
    <div className="container-soft py-14 grid gap-10 md:grid-cols-3">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <img src={logo} alt="" className="h-12 w-12 rounded-full" />
          <span className="font-display font-bold text-xl">Belo Monte</span>
        </div>
        <p className="text-sm text-primary-foreground/80 leading-relaxed">
          Sorvetes artesanais, simplesmente deliciosos. Em Maceió desde 2014.
        </p>
      </div>

      <div>
        <h4 className="font-display font-semibold text-lg mb-4">Navegação</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/80">
          <li><Link to="/cardapio" className="hover:text-white transition-smooth">Cardápio</Link></li>
          <li><Link to="/lojas" className="hover:text-white transition-smooth">Nossas lojas</Link></li>
          <li><Link to="/sobre" className="hover:text-white transition-smooth">Nossa história</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="font-display font-semibold text-lg mb-4">Contato</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/80">
          <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Maceió – AL</li>
          <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> (82) 9 9999-0000</li>
          <li className="flex items-center gap-2"><Instagram className="h-4 w-4" /> @belomontesorveteria</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="container-soft py-5 text-xs text-primary-foreground/60 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} Belo Monte Sorveteria. Todos os direitos reservados.</span>
        <span>Feito com ♥ em Maceió</span>
      </div>
    </div>
  </footer>
);
