import megatrufa from "@/assets/sorvete-megatrufado.png";
import oreo from "@/assets/sorvete-oreo.png";
import pacoca from "@/assets/sorvete-pacoca.png";
import milkshake from "@/assets/milkshake.png";
import maracuja from "@/assets/picole-maracuja.png";
import morango from "@/assets/picole-morango.png";
import uva from "@/assets/picole-uva.png";
import skimoCoco from "@/assets/skimo-coco.png";

export type Product = {
  id: string;
  name: string;
  description: string;
  category: "Sorvetes" | "Milkshakes" | "Picolés" | "Sobremesas";
  image: string;
  highlight?: boolean;
};

export const products: Product[] = [
  { id: "megatrufa", name: "Pote Mega Trufa", description: "Creme de leite com calda e raspas de chocolate.", category: "Sorvetes", image: megatrufa, highlight: true },
  { id: "oreo", name: "Pote Cookies & Cream", description: "Sorvete de baunilha com pedaços generosos de biscoito.", category: "Sorvetes", image: oreo, highlight: true },
  { id: "pacoca", name: "Copo Paçoca Crocante", description: "Cremoso de paçoca com castanhas trituradas por cima.", category: "Sobremesas", image: pacoca, highlight: true },
  { id: "milkshake", name: "Milkshake Cookies", description: "Milkshake cremoso com chantilly e calda de chocolate.", category: "Milkshakes", image: milkshake, highlight: true },
  { id: "maracuja", name: "Skimo Maracujá", description: "Picolé cremoso de maracujá com pedaços da fruta.", category: "Picolés", image: maracuja },
  { id: "morango", name: "Picolé de Morango", description: "Refrescante picolé feito com morangos selecionados.", category: "Picolés", image: morango },
  { id: "uva", name: "Picolé de Uva", description: "Sabor intenso de uva, gelado na medida certa.", category: "Picolés", image: uva },
  { id: "skimo-coco", name: "Skimo Coco com Chocolate", description: "Picolé de coco coberto com chocolate ao leite.", category: "Picolés", image: skimoCoco },
];

export const categories = ["Sorvetes", "Milkshakes", "Picolés", "Sobremesas"] as const;
