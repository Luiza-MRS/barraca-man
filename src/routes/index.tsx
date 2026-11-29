import { createFileRoute } from "@tanstack/react-router";
import { Flame, MessageCircle, ShoppingBag, UtensilsCrossed } from "lucide-react";

import barraca from "@/assets/barraca.jpg.asset.json";
import chapa from "@/assets/chapa.jpg.asset.json";
import logo from "@/assets/logo.jpg.asset.json";
import pastelPhoto from "@/assets/pastel.jpg.asset.json";
import { CartProvider, CartSheet, QuantityControl, useCart } from "@/components/cart";
import { MENU, type MenuCategory } from "@/lib/menu";
import { formatPrice } from "@/lib/order";

const DESCRIPTION =
  "Pastel frito na hora, churrasco completo, pirão de aipim e lanches. Monte seu pedido e envie pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Barraca das Manas — Peça pastéis, churrasco e lanches pelo WhatsApp" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Barraca das Manas — Sabor de casa, tempero de mainha!" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <CartProvider>
      <div className="min-h-screen pb-24 md:pb-0">
        <Header />
        <main>
          <Hero />
          <Highlights />
          <Menu />
          <HowToOrder />
        </main>
        <Footer />
        <MobileCartBar />
        <CartSheet />
      </div>
    </CartProvider>
  );
}

function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-ink-foreground transition-transform hover:scale-105"
    >
      <ShoppingBag className="size-4" />
      Meu pedido
      {count > 0 && (
        <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
          {count}
        </span>
      )}
    </button>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-2.5">
        <a href="#topo" className="flex min-w-0 items-center gap-3">
          <img
            src={logo.url}
            alt=""
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-full object-cover ring-2 ring-primary"
          />
          <span className="truncate font-display text-2xl text-primary">Barraca das Manas</span>
        </a>
        <div className="flex items-center gap-5">
          <nav className="hidden items-center gap-5 text-sm font-semibold md:flex">
            <a href="#cardapio" className="hover:text-primary">
              Cardápio
            </a>
            <a href="#como-pedir" className="hover:text-primary">
              Como pedir
            </a>
          </nav>
          <CartButton />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="topo" className="bg-sun-gradient relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs font-bold tracking-widest text-ink-foreground uppercase">
            <Flame className="size-4" /> Pastel frito na hora
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] text-primary sm:text-6xl lg:text-7xl">
            Sabor de casa, <span className="text-ink">tempero de mainha!</span>
          </h1>
          <p className="mt-5 max-w-md text-lg font-medium text-ink">
            Pastéis, churrasco completo, pirão de aipim e lanches. Escolha no cardápio, mande pelo WhatsApp
            e retire na barraca.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#cardapio"
              className="shadow-pop inline-flex h-13 items-center gap-2 rounded-full bg-primary px-7 text-lg font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              <UtensilsCrossed className="size-5" /> Fazer meu pedido
            </a>
            <a
              href="#como-pedir"
              className="inline-flex h-13 items-center rounded-full border-2 border-ink px-6 text-lg font-bold text-ink transition-colors hover:bg-ink hover:text-ink-foreground"
            >
              Como funciona
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="bg-gingham rotate-2 rounded-3xl p-3 shadow-pop">
            <img
              src={barraca.url}
              alt="A Barraca das Manas montada na praça, com toldo verde e toalha xadrez"
              fetchPriority="high"
              width={1280}
              height={960}
              className="aspect-4/3 w-full rounded-2xl object-cover"
            />
          </div>
          <img
            src={logo.url}
            alt="Logo da Barraca das Manas: aqui tem amor, sabor e tradição"
            width={160}
            height={160}
            className="absolute -bottom-6 -left-3 size-28 -rotate-6 rounded-full border-4 border-card object-cover shadow-pop sm:size-36"
          />
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2">
      <a
        href="#pasteis"
        className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 overflow-hidden rounded-3xl bg-ink p-4 text-ink-foreground"
      >
        <img
          src={pastelPhoto.url}
          alt="Faixa da barraca: pastel frito na hora, quente, crocante e recheado"
          loading="lazy"
          width={960}
          height={1280}
          className="aspect-3/4 w-28 rounded-2xl object-cover transition-transform group-hover:scale-105 sm:w-36"
        />
        <div className="min-w-0">
          <h2 className="font-display text-3xl sm:text-4xl">Pastel frito na hora</h2>
          <p className="mt-2 text-sm opacity-90 sm:text-base">
            Quente, crocante e recheado. 13 sabores, do de carne ao de camarão com catupiry.
          </p>
          <p className="mt-3 font-bold">A partir de {formatPrice(15)} →</p>
        </div>
      </a>
      <a
        href="#churrasco"
        className="group grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 overflow-hidden rounded-3xl bg-primary p-4 text-primary-foreground"
      >
        <img
          src={chapa.url}
          alt="Carne na chapa da Barraca das Manas"
          loading="lazy"
          width={1280}
          height={960}
          className="aspect-3/4 w-28 rounded-2xl object-cover transition-transform group-hover:scale-105 sm:w-36"
        />
        <div className="min-w-0">
          <h2 className="font-display text-3xl sm:text-4xl">Churrasco completo</h2>
          <p className="mt-2 text-sm opacity-90 sm:text-base">
            Feijão tropeiro, arroz, farofa, salada, carne, frango e toscana, no prato ou na quentinha.
          </p>
          <p className="mt-3 font-bold">A partir de {formatPrice(25)} →</p>
        </div>
      </a>
    </section>
  );
}

function CategorySection({ category }: { category: MenuCategory }) {
  return (
    <section id={category.id} className="scroll-mt-36">
      <div className="mb-4">
        <h3 className="inline-block rounded-full bg-ink px-5 py-1.5 text-sm font-extrabold tracking-widest text-ink-foreground uppercase">
          {category.title}
        </h3>
        {category.note && <p className="mt-2 text-sm text-muted-foreground">{category.note}</p>}
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {category.items.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-4"
          >
            <div className="min-w-0">
              <p className="font-bold leading-tight">{item.name}</p>
              {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
              <p className="mt-1 font-extrabold text-primary tabular-nums">{formatPrice(item.price)}</p>
            </div>
            <QuantityControl item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Menu() {
  return (
    <section id="cardapio" className="scroll-mt-16 bg-secondary py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-5xl text-primary">Cardápio</h2>
        <p className="mt-2 text-muted-foreground">Toque em “Adicionar” para montar seu pedido.</p>
      </div>
      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-16 z-30 mt-6 border-y border-border bg-secondary/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2.5">
          {MENU.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {category.title}
            </a>
          ))}
        </div>
      </nav>
      <div className="mx-auto mt-8 max-w-6xl space-y-12 px-4">
        {MENU.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: UtensilsCrossed,
    title: "Escolha no cardápio",
    text: "Adicione os pastéis, pratos, lanches e bebidas que quiser.",
  },
  {
    icon: ShoppingBag,
    title: "Confira seu pedido",
    text: "Veja o total, informe seu nome e a forma de pagamento.",
  },
  {
    icon: MessageCircle,
    title: "Envie pelo WhatsApp",
    text: "O pedido chega prontinho para a gente. É só retirar na barraca.",
  },
];

function HowToOrder() {
  return (
    <section id="como-pedir" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16">
      <h2 className="font-display text-5xl text-primary">Como pedir</h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="rounded-3xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                <step.icon className="size-5" />
              </span>
              <span className="font-display text-3xl text-sun">{index + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-extrabold">{step.title}</h3>
            <p className="mt-1 text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="bg-gingham h-4" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center">
        <img
          src={logo.url}
          alt=""
          loading="lazy"
          width={96}
          height={96}
          className="size-24 rounded-full object-cover"
        />
        <p className="font-display text-3xl">Barraca das Manas</p>
        <p className="text-sm opacity-80">Aqui tem amor, sabor e tradição. Aceitamos Pix.</p>
      </div>
    </footer>
  );
}

function MobileCartBar() {
  const { count, total, setOpen } = useCart();
  if (count === 0) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 p-3 md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="shadow-pop grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-left font-bold text-primary-foreground"
      >
        <span className="truncate">
          Ver pedido · {count} {count === 1 ? "item" : "itens"}
        </span>
        <span className="tabular-nums">{formatPrice(total)}</span>
      </button>
    </div>
  );
}
