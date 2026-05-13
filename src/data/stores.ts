export type Store = {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  mapEmbed: string;
};

export const stores: Store[] = [
  {
    id: "santa-lucia",
    name: "Belo Monte - Santa Lúcia",
    address: "Av. Francisco Afonso de Melo, 27 - Santa Lúcia, Maceió - AL, 57082-065",
    hours: "Seg a Dom · 11h às 20h",
    phone: "(82) 98141-0420",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4815.6503525340195!2d-35.755256519167155!3d-9.579506582790726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x70149edd4b388b7%3A0xb383d869b4f93af2!2sSorveteria%20belo%20Monte!5e0!3m2!1spt-BR!2sbr!4v1778705427152!5m2!1spt-BR!2sbr",
  },
  {
    id: "antares",
    name: "Belo Monte – Antares",
    address: "Av. Dr. Milton Hênio Netto De Gouveia, 417 - quadra a - Antares, Maceió - AL, 57048-719",
    hours: "Seg a Qui · 12h às 22h, Sex · 12h às 17h, Sáb · 17:30h às 23h, Dom · 12h às 23h",
    phone: "(82) 98874-5212",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20408.178222320726!2d-35.759678527623805!3d-9.576798219192161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x70149a35f4f0a1b%3A0xb36d6eb6f18b608c!2sSorveteria%20Belo%20Monte!5e0!3m2!1spt-BR!2sbr!4v1778705665522!5m2!1spt-BR!2sbr",
  },
  {
    id: "serraria",
    name: "Belo Monte – Serraria",
    address: "R. Ariosvaldo Pereira Cintra, 285b - Serraria, Maceió - AL, 57046-670",
    hours: "Sab a Qui · 12h às 21:30h, Sex · 12h às 21h",
    phone: "não informado",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31471.025690705388!2d-35.73848821268206!3d-9.60575399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x701478a81c7c119%3A0x700f409244063b31!2sSorveteria%20Belo%20Monte%20-%20Serraria!5e0!3m2!1spt-BR!2sbr!4v1778705862943!5m2!1spt-BR!2sbr",
  },
  {
    id: "jacintinho",
    name: "Belo Monte – Jacintinho",
    address: "R. Comendador José Geraldo da Silva - Jacintinho, Maceió - AL, 57040-410",
    hours: "Seg a Sab · 11h às 21h, Dom · 11h às 17h",
    phone: "(82) 991742535",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31467.260593565676!2d-35.75585128916015!3d-9.646172399999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x701457088c5e20f%3A0xe2bb2980b59761cf!2sSorveteria%20Belo%20Monte%20Jacintinho!5e0!3m2!1spt-BR!2sbr!4v1778706020089!5m2!1spt-BR!2sbr",
  },
];
