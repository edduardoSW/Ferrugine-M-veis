import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Star, MessageCircle, MapPin, Truck, Wrench, Sparkles, ShieldCheck, HeartHandshake, Instagram } from "lucide-react";
import { SiteHeader, WHATSAPP_URL } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

import hero from "@/assets/hero.jpg";
import ambSala from "@/assets/amb-sala.jpg";
import ambQuarto from "@/assets/amb-quarto.jpg";
import ambCozinha from "@/assets/amb-cozinha.jpg";
import ambEscritorio from "@/assets/amb-escritorio.jpg";
import ambGourmet from "@/assets/amb-gourmet.jpg";
import colSofa from "@/assets/col-sofa.jpg";
import colMesa from "@/assets/col-mesa.jpg";
import colPoltrona from "@/assets/col-poltrona.jpg";
import outEstante from "@/assets/out-estante.jpg";
import outPoltrona from "@/assets/out-poltrona.jpg";
import outMesa from "@/assets/out-mesa.jpg";
import ctaImg from "@/assets/cta.jpg";
import catalogImg from "@/assets/catalog.jpg";
import ig1 from "@/assets/ig-1.jpg";
import ig2 from "@/assets/ig-2.jpg";
import ig3 from "@/assets/ig-3.jpg";
import ig4 from "@/assets/ig-4.jpg";
import ig5 from "@/assets/ig-5.jpg";
import ig6 from "@/assets/ig-6.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <SiteHeader />
      <main id="home">
        <Hero />
        <Ambientes />
        <Colecoes />
        <Outlet />
        <Catalogo />
        <PorQue />
        <Avaliacoes />
        <InstagramGrid />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  );
}

/* ============================ HERO ============================ */
function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-sand pt-28 lg:pt-24">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pt-14 pb-16 md:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:pt-24 lg:pb-24">
        <div className="lg:col-span-6 lg:pt-10 xl:pt-16">
          <p className="eyebrow rule-lead reveal">Ferrugine — Coleção 2026</p>
          <h1 className="reveal mt-8 font-display text-[46px] leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-[76px]" style={{ ["--reveal-delay" as never]: "120ms" }}>
            Ambientes<br />
            <span className="italic text-rust">feitos para durar.</span>
          </h1>
          <p className="reveal mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg" style={{ ["--reveal-delay" as never]: "260ms" }}>
            Móveis, decoração e curadoria para transformar qualquer espaço em
            um lugar que pareça, de fato, seu.
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center gap-3" style={{ ["--reveal-delay" as never]: "400ms" }}>
            <a
              href="#ambientes"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-sm font-medium tracking-wide text-sand transition-all duration-300 hover:bg-rust"
            >
              Conhecer Ambientes
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sand/10 transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center gap-3 rounded-full border border-ink/20 bg-transparent px-6 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-ink hover:text-sand"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Falar no WhatsApp
            </a>
          </div>

          <div className="reveal mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-border/60 pt-8 text-ink" style={{ ["--reveal-delay" as never]: "560ms" }}>
            {[
              ["70+", "anos de casa"],
              ["+3 mil", "lares atendidos"],
              ["4,9", "avaliação Google"],
            ].map(([n, l]) => (
              <div key={l as string}>
                <p className="font-display text-3xl leading-none">{n}</p>
                <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="reveal-slow relative aspect-[4/5] overflow-hidden rounded-lg bg-areia">
              <img
                src={hero}
                alt="Sala de jantar em madeira maciça com luz de fim de tarde"
                className="hero-zoom h-full w-full object-cover"
                width={1600}
                height={1800}
                fetchPriority="high"
              />
            </div>
            <div className="absolute -bottom-8 -left-6 hidden w-64 rounded-lg border border-border/70 bg-sand p-5 shadow-2 lg:block reveal" style={{ ["--reveal-delay" as never]: "800ms" }}>
              <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-rust">Peça em destaque</p>
              <p className="mt-3 font-display text-xl leading-tight text-ink">
                Mesa Carapina · Nogueira maciça
              </p>
              <p className="mt-2 text-xs text-muted-foreground">6 lugares · latão escovado</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-rust link-line"
              >
                Consultar preço
                <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* thin ticker rule */}
      <div className="border-t border-border/60 bg-sand">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-[11px] tracking-[0.24em] uppercase text-muted-foreground md:px-10 lg:px-14">
          <span>Curadoria própria</span>
          <span className="hidden sm:inline">·</span>
          <span>Entrega + montagem</span>
          <span className="hidden sm:inline">·</span>
          <span>Atendimento pessoal</span>
          <span className="hidden md:inline">·</span>
          <span className="hidden md:inline">Serra · Espírito Santo</span>
        </div>
      </div>
    </section>
  );
}

/* ========================= AMBIENTES ========================== */
const AMBIENTES = [
  { title: "Sala", desc: "Conforto que recebe visita.", img: ambSala },
  { title: "Quarto", desc: "Refúgio silencioso para o descanso.", img: ambQuarto },
  { title: "Cozinha", desc: "O coração aberto da casa.", img: ambCozinha },
  { title: "Escritório", desc: "Foco com atmosfera de casa.", img: ambEscritorio },
  { title: "Área Gourmet", desc: "Encontros que se estendem.", img: ambGourmet },
] as const;

function Ambientes() {
  return (
    <section id="ambientes" className="bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow rule-lead">01 — Ambientes</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
              Cada cômodo, <span className="italic">um jeito</span> de morar.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Selecionamos peças que conversam entre si — do tecido ao acabamento
            — para que sua casa tenha coerência do primeiro ao último cômodo.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          {AMBIENTES.map((a, i) => (
            <a
              key={a.title}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className={[
                "group relative flex flex-col overflow-hidden rounded-lg bg-paper card-lift",
                i === 0 ? "lg:col-span-3 lg:row-span-2" : "lg:col-span-3",
              ].join(" ")}
            >
              <div className={["relative overflow-hidden bg-areia", i === 0 ? "aspect-[4/5]" : "aspect-[4/3]"].join(" ")}>
                <img
                  src={a.img}
                  alt={a.title}
                  loading="lazy"
                  className="img-ken h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-sand/90 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-ink backdrop-blur">
                  0{i + 1}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <div>
                  <h3 className="font-display text-2xl text-ink">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.desc}</p>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-rust group-hover:border-rust group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================= COLEÇÕES =========================== */
const COLECOES = [
  { name: "Sofá Modular Carapina", cat: "Estofados", img: colSofa },
  { name: "Mesa Nogueira 6 lugares", cat: "Sala de Jantar", img: colMesa },
  { name: "Poltrona Serra", cat: "Poltronas", img: colPoltrona },
] as const;

function Colecoes() {
  return (
    <section id="colecoes" className="bg-areia py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow rule-lead">02 — Coleções em destaque</p>
            <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
              Peças assinadas pela<br />
              <span className="italic">nossa curadoria</span>.
            </h2>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="link-line self-start text-sm font-medium text-ink md:self-end"
          >
            Ver todas as coleções <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {COLECOES.map((p) => (
            <article key={p.name} className="group card-lift overflow-hidden rounded-lg bg-paper">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  className="img-ken h-full w-full object-cover"
                />
              </div>
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-rust">
                    {p.cat}
                  </p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-ink">
                    {p.name}
                  </h3>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ver detalhes de ${p.name}`}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-rust group-hover:bg-rust group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================== OUTLET =========================== */
const OUTLET = [
  { name: "Estante Modular", tag: "Peça única", img: outEstante },
  { name: "Poltrona Cognac", tag: "-30%", img: outPoltrona },
  { name: "Mesa Lateral Latão", tag: "Última peça", img: outMesa },
] as const;

function Outlet() {
  return (
    <section id="outlet" className="bg-ink py-24 text-sand md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow rule-lead !text-latao">03 — Outlet Ferrugine</p>
            <h2 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight md:text-6xl">
              Oportunidades <span className="italic text-latao">únicas.</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-sand/70">
              Peças de mostruário, coleções encerradas e edições limitadas — o
              mesmo padrão Ferrugine, com condições que só saem daqui.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex h-14 items-center gap-3 rounded-full bg-rust pl-6 pr-2 text-sm font-medium tracking-wide text-white transition hover:brightness-110"
            >
              Ver Outlet
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {OUTLET.map((p, i) => (
                <a
                  key={p.name}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={[
                    "group relative flex flex-col overflow-hidden rounded-lg bg-sand text-ink card-lift",
                    i === 1 ? "sm:translate-y-8" : "",
                  ].join(" ")}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-areia">
                    <img src={p.img} alt={p.name} loading="lazy" className="img-ken h-full w-full object-cover" />
                    <span className="absolute right-3 top-3 rounded-full bg-latao px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-ink">
                      {p.tag}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl leading-tight">{p.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Consultar preço</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================== CATÁLOGO ========================== */
function Catalogo() {
  return (
    <section id="catalogo" className="bg-sand py-24 md:py-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        <div className="lg:col-span-5">
          <p className="eyebrow rule-lead">04 — Catálogo Digital</p>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
            Explore nossa <span className="italic">coleção</span>.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
            Um passeio calmo pelas peças da loja — com medidas, materiais e
            acabamentos — para você escolher com o mesmo cuidado de quem visita
            pessoalmente.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-sm font-medium tracking-wide text-sand transition hover:bg-rust"
            >
              Abrir Catálogo
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sand/10">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-border/70 bg-paper shadow-2">
            {/* fake browser chrome */}
            <div className="flex items-center gap-2 border-b border-border/60 bg-areia/40 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-rust/60" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-latao/70" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-sage/70" aria-hidden />
              <span className="ml-4 font-mono text-[11px] tracking-wide text-muted-foreground">
                ferrugine.com.br/catalogo
              </span>
            </div>

            <div className="grid grid-cols-1 gap-0 md:grid-cols-5">
              <div className="hidden border-r border-border/60 bg-sand p-5 text-xs md:col-span-1 md:block">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-rust">Filtros</p>
                <ul className="mt-4 space-y-3 text-ink/80">
                  {["Sala", "Quarto", "Cozinha", "Outlet", "Sob medida"].map((f, idx) => (
                    <li key={f} className={idx === 0 ? "font-medium text-rust" : ""}>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-4">
                <div className="relative aspect-[4/3]">
                  <img src={catalogImg} alt="Prévia do catálogo digital" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="grid grid-cols-3 gap-px bg-border/60">
                  {[colSofa, colMesa, colPoltrona].map((s, i) => (
                    <div key={i} className="relative aspect-square bg-paper">
                      <img src={s} alt="" aria-hidden className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================== POR QUE =========================== */
const BENEFITS = [
  { icon: Sparkles, title: "Curadoria especializada", desc: "Peças escolhidas com critério, uma a uma." },
  { icon: Truck, title: "Entrega própria", desc: "Nossa equipe, nosso caminhão, nossa palavra." },
  { icon: Wrench, title: "Montagem inclusa", desc: "Recebeu, sentou, jantou. Sem improviso." },
  { icon: HeartHandshake, title: "Atendimento próximo", desc: "Os donos ainda atendem no balcão." },
  { icon: ShieldCheck, title: "Qualidade e garantia", desc: "Se um dia falhar, a gente resolve." },
  { icon: MapPin, title: "Loja física para visitar", desc: "Sentar, tocar, sentir. Serra/ES." },
] as const;

function PorQue() {
  return (
    <section id="por-que" className="bg-areia py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow rule-lead">05 — Por que Ferrugine</p>
            <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
              O padrão está <span className="italic">nos detalhes</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Não competimos por menor preço — competimos por confiança, entrega
            no prazo e pós-venda que atende do mesmo jeito.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative flex flex-col justify-between gap-8 bg-sand p-8 transition-colors duration-300 hover:bg-paper md:p-10">
              <Icon className="h-8 w-8 text-rust" aria-hidden strokeWidth={1.4} />
              <div>
                <h3 className="font-display text-2xl leading-tight text-ink">{title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== AVALIAÇÕES ========================= */
const REVIEWS = [
  {
    name: "Cláudia Ferreira",
    role: "Serra/ES",
    text: "Reformamos a casa toda com a Ferrugine. Atendimento próximo, entrega no dia combinado e montagem impecável. Voltamos sempre.",
    rating: 5,
  },
  {
    name: "Studio Enzzo Arquitetura",
    role: "Arquitetos",
    text: "Parceiros de vários projetos. Fichas técnicas completas, prazos cumpridos e um canal direto que faz diferença no dia a dia.",
    rating: 5,
  },
  {
    name: "Osvaldo Martins",
    role: "Empresário",
    text: "Mobiliei três imóveis com eles. Nota fiscal correta, prazo cumprido e um único ponto de contato. Recomendo sem dúvida.",
    rating: 5,
  },
] as const;

function Avaliacoes() {
  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow rule-lead">06 — Clientes Ferrugine</p>
            <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
              4,9 no Google.<br />
              <span className="italic">Mais no boca a boca.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-border/70 bg-paper px-5 py-3">
            <div className="flex" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-rust text-rust" />
              ))}
            </div>
            <p className="font-mono text-[11px] tracking-wider uppercase text-ink">
              4,9 · +380 avaliações
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-lg border border-border/70 bg-paper p-8">
              <div className="flex" aria-label={`${r.rating} de 5 estrelas`}>
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-rust text-rust" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-6 flex-1 font-display text-xl leading-snug text-ink">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-border/70 pt-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-areia font-display text-sm text-ink">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================== INSTAGRAM ========================== */
const IG = [ig1, ig2, ig3, ig4, ig5, ig6];

function InstagramGrid() {
  return (
    <section className="bg-areia py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow rule-lead">07 — @ferruginemoveis</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
              Um feed com <span className="italic">cara de loja</span>.
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="link-line inline-flex items-center gap-2 text-sm font-medium text-ink"
          >
            <Instagram className="h-4 w-4" aria-hidden />
            Ver perfil no Instagram
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {IG.map((src, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-md bg-paper"
              aria-label={`Foto ${i + 1} do Instagram`}
            >
              <img src={src} alt="" aria-hidden loading="lazy" className="img-ken h-full w-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-ink/0 text-white opacity-0 transition-all duration-500 group-hover:bg-ink/40 group-hover:opacity-100">
                <Instagram className="h-6 w-6" aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================== FINAL CTA ========================= */
function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-sand py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="relative overflow-hidden rounded-2xl bg-ink">
          <img
            src={ctaImg}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/30" aria-hidden />
          <div className="relative grid gap-10 p-10 text-sand md:p-16 lg:grid-cols-12 lg:p-24">
            <div className="lg:col-span-8">
              <p className="eyebrow rule-lead !text-latao">08 — Vamos conversar</p>
              <h2 className="mt-6 font-display text-4xl leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
                Vamos transformar<br />
                <span className="italic text-latao">seu ambiente?</span>
              </h2>
              <p className="mt-8 max-w-md text-sm text-sand/75 md:text-base">
                Um vendedor da família Ferrugine responde pessoalmente no
                WhatsApp — ou receba você mesmo na loja em Carapina.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-14 items-center gap-3 rounded-full bg-rust pl-6 pr-2 text-sm font-medium text-white transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Falar no WhatsApp
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </a>
                <a
                  href="https://maps.google.com/?q=Av.+Pres.+Castelo+Branco,+64+Carapina+Serra+ES"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-14 items-center gap-3 rounded-full border border-sand/30 px-6 text-sm text-sand transition hover:bg-sand/5"
                >
                  <MapPin className="h-4 w-4" aria-hidden />
                  Como chegar
                </a>
              </div>
            </div>
            <aside className="hidden self-end rounded-xl border border-sand/15 bg-sand/5 p-6 backdrop-blur lg:col-span-4 lg:block">
              <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-latao">
                Horário de atendimento
              </p>
              <div className="mt-4 space-y-2 text-sm text-sand/85">
                <p className="flex justify-between"><span>Segunda a Sexta</span><span className="font-mono">08h — 18h</span></p>
                <p className="flex justify-between"><span>Sábado</span><span className="font-mono">08h — 16h</span></p>
                <p className="flex justify-between"><span>Domingo</span><span className="font-mono">Fechado</span></p>
              </div>
              <div className="mt-6 h-px bg-sand/15" />
              <p className="mt-6 text-xs text-sand/70">
                Av. Pres. Castelo Branco, 64<br />
                BR-101 · Carapina · Serra/ES
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
