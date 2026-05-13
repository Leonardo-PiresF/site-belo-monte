import { Link, NavLink as RouterNavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-belo-monte.jpg";

const links = [
  { to: "/", label: "Início" },
  { to: "/cardapio", label: "Cardápio" },
  { to: "/lojas", label: "Lojas" },
  { to: "/sobre", label: "Sobre" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60">
      <div className="container-soft flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="Belo Monte Sorveteria" className="h-11 w-11 rounded-full object-cover shadow-soft transition-smooth group-hover:scale-105" />
          <span className="font-display font-bold text-lg text-primary-deep hidden sm:block">Belo Monte</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <RouterNavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-smooth ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-foreground/80 hover:text-primary hover:bg-secondary"
                }`
              }
            >
              {l.label}
            </RouterNavLink>
          ))}
        </nav>

        <button
          aria-label="Abrir menu"
          className="md:hidden p-2 rounded-full hover:bg-secondary transition-smooth"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border/60 bg-background animate-fade-up">
          <div className="container-soft py-3 flex flex-col gap-1">
            {links.map((l) => (
              <RouterNavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-2xl text-base font-semibold transition-smooth ${
                    isActive ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                  }`
                }
              >
                {l.label}
              </RouterNavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
