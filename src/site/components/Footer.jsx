import { Link } from "@/site/router";
import { Cross, MapPin, Instagram, Youtube, Facebook } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/site/data/site";

const nav = [
  { to: "/", label: "Tela Inicial", end: true },
  { to: "/programacoes", label: "Programações" },
  { to: "/ministerios", label: "Ministérios" },
  { to: "/sociedades", label: "Sociedades Internas" },
  { to: "/acoes-sociais", label: "Ações Sociais" },
  { to: "/quero-visitar", label: "Quero Visitar" },
  { to: "/quem-somos", label: "Quem Somos" },
];

const socialIcons = {
  Instagram,
  YouTube: Youtube,
  Facebook,
};

export const Footer = () => (
  <footer className="bg-pine text-clara" data-testid="site-footer">
    <div className="container-x grid grid-cols-1 gap-8 py-10 sm:gap-12 sm:py-16 md:grid-cols-12 sm:py-20 max-md:gap-5 max-md:py-7">
      <div className="md:col-span-5">
        <Logo tone="text-clara" />
        <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-clara/70 sm:mt-6 max-md:mt-3 max-md:text-xs">
          Uma igreja da tradição reformada em Vilar dos Teles, São João de Meriti — parte da Igreja
          Presbiteriana do Brasil, fiel às Escrituras desde a origem da denominação.
        </p>
        <p className="mt-4 flex items-center gap-3 font-display text-lg italic text-gold sm:text-xl sm:mt-6 max-md:mt-3 max-md:text-base">
          <Cross size={16} aria-hidden="true" /> {site.lema}
        </p>

        <div className="mt-5 max-md:mt-4">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
            Canais digitais
          </p>
          <div className="flex flex-wrap gap-2">
            {site.redes.map((rede) => {
              const Icon = socialIcons[rede.nome];
              return (
                <a
                  key={rede.nome}
                  href={rede.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-clara/25 bg-noite/25 px-3.5 py-2 text-xs font-medium text-clara transition-colors hover:border-gold hover:bg-gold hover:text-noite"
                  aria-label={`Acessar ${rede.nome} da igreja (abre em nova aba)`}
                >
                  {Icon && <Icon size={14} strokeWidth={1.8} aria-hidden="true" />}
                  {rede.nome}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <nav className="md:col-span-3" aria-label="Rodapé — navegação">
        <p className="eyebrow mb-3 sm:mb-5">Navegação</p>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:flex md:flex-col md:space-y-2.5">
          {nav.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                data-testid={`footer-link-${l.to.replace("/", "") || "inicio"}`}
                className="font-sans text-sm text-clara/80 transition-colors hover:text-gold"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="md:col-span-4">
        <p className="eyebrow mb-3 sm:mb-5">Cultos & contato</p>
        <ul className="space-y-3 font-sans text-sm text-clara/80 max-md:space-y-2 max-md:text-xs">
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Domingo · Culto Matutino</span>
            <span className="font-mono text-gold">09h00</span>
          </li>
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Domingo · Escola Bíblica Dominical</span>
            <span className="font-mono text-gold">10h00</span>
          </li>
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Domingo · Culto Vespertino</span>
            <span className="font-mono text-gold">18h00</span>
          </li>
          <li className="flex justify-between gap-6 border-b border-clara/10 pb-3">
            <span>Quarta · Culto da Família</span>
            <span className="font-mono text-gold">19h30</span>
          </li>
        </ul>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-clara/50">
          Programação provisória — confirmação em breve
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 max-md:mt-4">
          <span className="flex items-center gap-2 text-xs text-clara/60">
            <MapPin size={13} aria-hidden="true" /> {site.localidade}
          </span>
        </div>
      </div>
    </div>

    <div className="border-t border-clara/10">
      <div className="container-x flex flex-col items-start justify-between gap-2 py-4 font-sans text-xs max-md:py-3 max-md:text-[10px] text-clara/50 sm:flex-row sm:items-center sm:py-6">
        <p>© {new Date().getFullYear()} {site.nome} · {site.denominacao}</p>
        <p>Portal com conteúdos provisórios aguardando a revisão da liderança.</p>
      </div>
    </div>
  </footer>
);
