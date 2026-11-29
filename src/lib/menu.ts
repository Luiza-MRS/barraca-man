// Cardápio da Barraca das Manas. Preços em reais.
export type MenuItem = {
  id: string;
  /** Nome curto, mostrado dentro da categoria. */
  name: string;
  /** Nome completo, usado no pedido enviado pelo WhatsApp. */
  orderName: string;
  description?: string;
  price: number;
};

export type MenuCategory = {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

const pastel = (id: string, name: string, price: number, description?: string): MenuItem => ({
  id: `pastel-${id}`,
  name,
  orderName: `Pastel de ${name}`,
  price,
  ...(description ? { description } : {}),
});

export const MENU: MenuCategory[] = [
  {
    id: "pasteis",
    title: "Pastéis",
    note: "Fritos na hora: quentes, crocantes e recheados.",
    items: [
      pastel("carne", "Carne", 15),
      pastel("frango", "Frango", 15),
      pastel("misto", "Misto", 15),
      pastel("queijo-goiaba", "Queijo c/ Goiaba", 15),
      pastel("carne-queijo", "Carne c/ Queijo", 18),
      pastel("frango-queijo", "Frango c/ Queijo", 18),
      pastel("frango-catupiry", "Frango c/ Catupiry", 18),
      pastel("calabresa-queijo", "Calabresa c/ Queijo", 18),
      pastel("mussarela", "Queijo Mussarela", 18),
      pastel("sertanejo", "Sertanejo", 20, "Carne seca, banana e queijo"),
      pastel("nordestino", "Nordestino", 20, "Carne seca, aipim e queijo"),
      pastel("camarao-catupiry", "Camarão c/ Catupiry", 25),
      pastel("camarao-queijo", "Camarão c/ Queijo", 25),
    ],
  },
  {
    id: "churrasco",
    title: "Churrasco completo",
    note: "Acompanha feijão tropeiro, arroz, farofa, salada, carne, frango e toscana.",
    items: [
      { id: "churrasco-pequeno", name: "Prato pequeno", orderName: "Churrasco completo — prato pequeno", price: 25 },
      { id: "churrasco-medio", name: "Prato médio", orderName: "Churrasco completo — prato médio", price: 30 },
      { id: "churrasco-quentinha", name: "Na quentinha", orderName: "Churrasco completo — na quentinha", price: 35 },
      { id: "carne-fritas", name: "Carne com fritas", orderName: "Carne com fritas", price: 55 },
    ],
  },
  {
    id: "pirao",
    title: "Pirão de aipim",
    note: "Com salada, batata palha e carne mista.",
    items: [
      { id: "pirao-pequeno", name: "Pequeno", orderName: "Pirão de aipim pequeno", price: 20 },
      { id: "pirao-grande", name: "Grande", orderName: "Pirão de aipim grande", price: 35 },
    ],
  },
  {
    id: "lanches",
    title: "Lanches",
    items: [
      { id: "batata-frita", name: "Porção de batata frita", orderName: "Porção de batata frita", price: 15 },
      {
        id: "hamburguer",
        name: "Hambúrguer",
        orderName: "Hambúrguer",
        description: "Pão, carne, salada e molhos",
        price: 8,
      },
      {
        id: "x-burguer",
        name: "X Burguer",
        orderName: "X Burguer",
        description: "Pão, carne, queijo, salada e molhos",
        price: 12,
      },
      {
        id: "misto",
        name: "Misto",
        orderName: "Misto (lanche)",
        description: "Pão, queijo e presunto",
        price: 8,
      },
    ],
  },
  {
    id: "bebidas",
    title: "Bebidas",
    items: [
      {
        id: "refri-1l",
        name: "Refri 1 L",
        orderName: "Refri 1 L",
        description: "Pepsi ou Antarctica",
        price: 10,
      },
      { id: "coca-1l", name: "Coca-Cola 1 L", orderName: "Coca-Cola 1 L", price: 12 },
      { id: "refri-lata", name: "Refri lata", orderName: "Refri lata", price: 8 },
      { id: "agua-1l", name: "Água 1 L", orderName: "Água 1 L", price: 8 },
      { id: "agua-500", name: "Água 500 ml", orderName: "Água 500 ml", price: 4 },
      { id: "agua-gas", name: "Água c/ gás 500 ml", orderName: "Água c/ gás 500 ml", price: 5 },
      { id: "suco-yulo", name: "Suco Yulo", orderName: "Suco Yulo", price: 3 },
      { id: "suco-fruta", name: "Suco da fruta 300 ml", orderName: "Suco da fruta 300 ml", price: 5 },
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = MENU.flatMap((category) => category.items);
