import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5527999999999?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Ferrugine.";

const links = [
  { href: "#home", label: "Home" },
  { href: "#ambientes", label: "Ambientes" },
  { href: "#outlet", label: "Outlet" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#contato", label: "Contato" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-sand/85 backdrop-blur-md border-b border-border/60 shadow-[0_1px_0_rgba(36,27,22,0.04)]"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 md:px-10 lg:px-14">
        <a href="#home" aria-label="Ferrugine — início" className="text-ink">
          <span className="font-display text-2xl tracking-wide sm:text-3xl">
            Ferrugine Móveis
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-line text-[13px] font-medium tracking-wide text-ink/80 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-medium tracking-wide text-sand transition-all duration-200 hover:bg-rust"
          >
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full bg-[color:var(--sage)]"
            />
            Falar no WhatsApp
          </a>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-sand/70 text-ink lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="mx-4 mb-4 rounded-2xl border border-border/60 bg-sand/95 p-6 shadow-2 backdrop-blur">
            <nav className="flex flex-col gap-4" aria-label="Móvel">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/50 pb-3 font-display text-2xl text-ink"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-rust text-sm font-medium text-white"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export { WHATSAPP_URL };
