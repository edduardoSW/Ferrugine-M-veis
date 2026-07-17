import { MapPin, Instagram, Phone, Clock } from "lucide-react";
import { WHATSAPP_URL } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer id="contato" className="bg-ink text-sand">
      <div className="mx-auto max-w-[1320px] px-6 pt-24 pb-10 md:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-3xl tracking-wide text-sand">
              Ferrugine Móveis
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-sand/70">
              Peças que atravessam gerações. Atendimento próximo, entrega
              própria e montagem por nossa equipe.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow rule-lead !text-latao">Loja</p>
            <div className="mt-6 space-y-4 text-sm text-sand/80">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-latao" aria-hidden />
                <span>
                  Av. Pres. Castelo Branco, 64 <br />
                  BR-101 · Carapina · Serra/ES
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-latao" aria-hidden />
                <span>
                  Seg–Sex 8h às 18h <br />
                  Sáb 8h às 16h
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow rule-lead !text-latao">Navegar</p>
            <ul className="mt-6 space-y-3 text-sm text-sand/80">
              {[
                ["#ambientes", "Ambientes"],
                ["#colecoes", "Coleções"],
                ["#outlet", "Outlet"],
                ["#catalogo", "Catálogo"],
                ["#por-que", "Diferenciais"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="link-line">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow rule-lead !text-latao">Fale com a gente</p>
            <div className="mt-6 space-y-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-rust text-sm font-medium tracking-wide text-white transition hover:brightness-110"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Falar no WhatsApp
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-sand/25 text-sm text-sand/90 transition hover:bg-sand/5"
              >
                <Instagram className="h-4 w-4" aria-hidden />
                @ferruginemoveis
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-sand/10" />
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[11px] tracking-wide text-sand/50 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Ferrugine Móveis. Todos os direitos reservados.</p>
          <p className="font-mono uppercase">Serra · Espírito Santo · Brasil</p>
        </div>
      </div>
    </footer>
  );
}
