import { useRef, useState } from "react";
import { Link } from "@/site/router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { ContentModal } from "@/site/components/ContentModal";
import { MaskedLines } from "@/site/components/MaskedLines";
import { Reveal } from "@/site/components/Reveal";
import { Marquee } from "@/site/components/Marquee";
import { IntentCards } from "@/site/components/IntentCards";
import { WeeklySchedule } from "@/site/components/WeeklySchedule";
import { Gallery } from "@/site/components/Gallery";
import { VideosSection } from "@/site/components/VideosSection";
import { HeroVideo } from "@/site/components/HeroVideo";
import { SectionHeading } from "@/site/components/SectionHeading";
import { site, imagens } from "@/site/data/site";
import { galeria } from "@/site/data/galeria";
import { useAgenda } from "@/site/hooks/useAgenda";
import { proximosEventos } from "@/site/utils/ical";
import { ministerios } from "@/site/data/ministerios";

const Hero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[85vh] max-h-[760px] items-center overflow-hidden bg-noite sm:min-h-screen sm:max-h-none max-md:min-h-[62vh] max-md:max-h-[560px]" data-testid="home-hero">
      <motion.div style={{ y, scale }} className="absolute inset-0" aria-hidden="true">
        <img src={imagens.hero} alt="" className="h-full w-full object-cover opacity-55" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-noite/80 via-noite/45 to-noite/85" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-x relative z-10 pb-24 pt-20 sm:pb-20 sm:pt-24 max-md:pb-16 max-md:pt-16">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow mb-4 sm:mb-6"
        >
          Igreja Presbiteriana do Brasil
        </motion.p>

        <MaskedLines
          as="h1"
          lines={["Igreja Presbiteriana Central", "de Vilar dos Teles"]}
          className="max-w-4xl font-display text-3xl font-medium leading-[1.08] tracking-tight text-clara sm:text-5xl lg:text-6xl max-md:text-2xl"
          delay={0.35}
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="mt-7"
        >
          <HeroVideo />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="mt-6 grid grid-cols-1 gap-3 sm:mt-9 md:flex md:flex-wrap md:items-center md:gap-4 max-md:grid-cols-2 max-md:gap-2"
        >
          <Link to="/quero-visitar" data-testid="hero-cta-visite" className="btn-primary !bg-gold !text-noite hover:!bg-gold-deep hover:!border-gold-deep">
            Planeje sua visita <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/quem-somos" data-testid="hero-cta-conheca" className="btn-ghost !border-clara/40 !text-clara hover:!border-gold hover:!text-gold">
            Conheça nossa igreja
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 z-10 border-t border-clara/15 bg-noite/55 backdrop-blur-sm"
      >
        <div className="container-x flex flex-col gap-1 py-3 font-sans text-xs text-clara/80 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-4 sm:text-sm">
          <span className="flex items-center gap-2">
            <MapPin size={14} className="text-gold" aria-hidden="true" /> {site.localidade}
          </span>
          <span className="flex items-center gap-2" data-testid="hero-schedule-hint">
            <Clock size={14} className="text-gold" aria-hidden="true" />
            Domingo · 9h Culto Matutino · 10h Escola Bíblica · 18h Vespertino
          </span>
        </div>
      </motion.div>

    </section>
  );
};


export default function Home() {
  const agenda = useAgenda();
  const eventosProximos = proximosEventos(agenda.eventos, agenda.agora, 3);
  usePageTitle(
    "IP Central de Vilar dos Teles — Igreja Presbiteriana do Brasil",
    "Portal da Igreja Presbiteriana Central de Vilar dos Teles: cultos, doutrina reformada, ministérios, ações sociais e como visitar."
  );
  const [previa, setPrevia] = useState(null);

  return (
    <>
      <Hero />
      <Marquee />

      <section className="py-12 sm:py-20 lg:py-28 max-md:py-8" data-testid="home-intents-section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Por onde começar?"
            titulo="Três caminhos, um só destino."
            desc="Escolha por onde quer começar — o portal conduz você ao restante."
          />
          <div className="mt-8 sm:mt-14">
            <IntentCards />
          </div>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-20 lg:py-28" data-testid="home-cultos-section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Cultos e vida da igreja"
            titulo="A igreja reunida, semana a semana."
            desc="Nossa adoração é centrada na Palavra: leitura bíblica, pregação, oração, salmos e hinos."
          />
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-6 md:grid-cols-12 lg:gap-8 max-md:mt-5 max-md:gap-3">
            <Reveal className="md:col-span-7" delay={0.05}>
              <Link to="/programacoes" data-testid="bento-culto-card" className="group relative block h-52 max-h-[380px] overflow-hidden border border-line sm:h-96 max-md:h-44">
                <img src={imagens.comunidade} alt="Comunidade reunida em adoração dominical" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-noite/90 via-noite/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5 sm:p-9 max-md:p-3">
                  <p className="eyebrow mb-2">Domingo · 9h e 18h</p>
                  <p className="font-display text-2xl font-semibold text-clara sm:text-4xl max-md:text-lg">Cultos de domingo</p>
                  <span className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                    Ver programação completa <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>

            <Reveal className="md:col-span-5" delay={0.15}>
              <div className="h-full border border-line bg-elevated p-5 sm:p-9 max-md:p-3">
                <h3 className="mb-4 font-display text-xl font-semibold text-ink sm:mb-6 sm:text-2xl max-md:text-base">Programação semanal</h3>
                <WeeklySchedule compacto />
                <Link to="/programacoes" data-testid="bento-ver-programacao" className="link-sub mt-5 sm:mt-7">
                  Ver todos os dias <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="md:col-span-5" delay={0.1}>
              <div className="flex h-full flex-col justify-between bg-pine p-5 text-clara sm:p-9" data-testid="bento-catecismo-card">
                <span className="font-display text-5xl leading-none text-gold sm:text-6xl" aria-hidden="true">“</span>
                <blockquote className="font-display text-xl italic leading-snug sm:text-[28px]">
                  O principal fim do homem é glorificar a Deus, e gozá-lo para sempre.
                </blockquote>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-clara/60 sm:mt-6">
                  Catecismo Breve de Westminster · Pergunta 1
                </p>
              </div>
            </Reveal>

            <Reveal className="md:col-span-7" delay={0.2}>
              <div className="h-full border border-line bg-elevated" data-testid="bento-map-card">
                <iframe
                  title="Mapa — localização da igreja"
                  src={site.endereco.mapsEmbed}
                  width="100%"
                  height="256"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-48 w-full rounded-lg grayscale-[0.35] sm:h-64 max-md:h-36"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:gap-4 sm:p-7 max-md:gap-2 max-md:p-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-ink sm:text-xl">{site.endereco.linha1}</p>
                    <p className="mt-1 text-xs text-inkmid">{site.endereco.cidade}</p>
                  </div>
                  <Link to="/quero-visitar" hash="localizacao" data-testid="bento-como-chegar" className="link-sub !text-base">
                    Como chegar <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-20 lg:py-28" data-testid="home-videos-section">
        <div className="container-x">
          <SectionHeading eyebrow="Mídia" titulo="Vídeos e pregações." />
          <div className="mt-8 sm:mt-12">
            <VideosSection />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28" data-testid="home-eventos-section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6">
            <SectionHeading eyebrow="Próximos encontros" titulo="Eventos e datas" />
            <Reveal delay={0.15}>
              <Link to="/programacoes" hash="eventos" data-testid="home-ver-calendario" className="link-sub">
                Calendário completo <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <ul className="mt-6 divide-y divide-linesoft border-y border-linesoft sm:mt-12 max-md:mt-4">
            {eventosProximos.map((e, i) => (
              <Reveal key={e.id} delay={i * 0.08}>
                <li className="flex items-center gap-3 py-3 sm:gap-8 sm:py-5" data-testid="home-event-row">
                  <div className="flex w-12 shrink-0 flex-col items-center py-1.5 text-noite sm:w-14 sm:py-2" style={{ background: "rgb(var(--gold))" }}>
                    <span className="font-display text-xl font-bold leading-none sm:text-2xl">{e.data.date()}</span>
                    <span className="font-mono text-[9px] uppercase tracking-widest">{e.data.format("MMM")}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-base font-semibold text-ink sm:text-lg sm:text-xl">{e.titulo}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-inkmid sm:text-sm">{e.hora} · {e.local}</p>
                  </div>
                  <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-gold sm:inline">
                    {e.categoria === "Agenda" ? "" : e.categoria}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
          {eventosProximos.length === 0 && (
            <p className="py-4 text-center text-sm text-inkmid sm:py-5">
              {agenda.status === "erro" ? "Agenda oficial indisponível no momento." : "Carregando a agenda oficial…"}
            </p>
          )}
        </div>
      </section>

      {/* Prévia dos Ministérios (com link "ver mais") */}
      <section className="bg-surface py-12 sm:py-20 lg:py-28" data-testid="home-ministerios-section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4 sm:gap-6">
            <SectionHeading
              eyebrow="Ministérios"
              titulo="Um lugar para servir."
              desc="Conheça alguns dos ministérios da igreja."
            />
            <Reveal delay={0.15}>
              <Link to="/ministerios" data-testid="home-ver-ministerios" className="link-sub">
                ver mais <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-5 max-md:mt-5 max-md:gap-2">
            {previaMinisterios.map((m, i) => (
              <Reveal key={m.slug} delay={i * 0.06}>
                <button
                  type="button"
                  data-testid={`home-ministry-${m.slug}`}
                  onClick={() => setPrevia(m)}
                  className="group flex w-full flex-col items-center gap-2 border border-line bg-elevated px-3 py-5 text-center transition-all max-md:px-2 max-md:py-3 duration-300 hover:-translate-y-1 hover:border-gold/60 sm:gap-3 sm:px-4 sm:py-8"
                >
                  <span className="flex h-10 w-10 items-center justify-center border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-noite sm:h-12 sm:w-12">
                    <m.icone size={18} strokeWidth={1.5} aria-hidden="true" className="sm:hidden" />
                    <m.icone size={20} strokeWidth={1.5} aria-hidden="true" className="hidden sm:block" />
                  </span>
                  <span className="font-display text-sm font-semibold text-ink group-hover:text-gold sm:text-base sm:text-lg">
                    {m.nome}
                  </span>
                  {m.faixaEtaria && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-gold">
                      {m.faixaEtaria}
                    </span>
                  )}
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-noite py-16 sm:py-24 lg:py-32 max-md:py-9" data-testid="home-confession-banner">
        <ParallaxBg img={imagens.escritura} />
        <div className="container-x relative z-10 text-center">
          <Reveal>
            <p className="eyebrow mb-5 sm:mb-8">O que confessamos</p>
            <blockquote className="mx-auto max-w-4xl font-display text-2xl italic leading-snug text-clara sm:text-4xl lg:text-5xl max-md:text-xl">
              “A Escritura é a única regra infalível de fé e prática.”
            </blockquote>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-gold sm:mt-8">
              Confissão de Fé de Westminster · I.2 (síntese)
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-28" data-testid="home-gallery-section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Nossa comunidade"
            titulo="A vida da igreja em imagens."
            desc="Fotografias de referência, temporárias, até chegarmos às imagens oficiais da igreja."
          />
          <div className="mt-8 sm:mt-12">
            <Gallery strip comBadge completa fotos={galeria.fotos} />
          </div>
        </div>
      </section>

      <section className="bg-pine py-12 text-center sm:py-20 lg:py-28 max-md:py-8" data-testid="home-final-cta">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4 sm:mb-6">Você é bem-vindo</p>
            <h2 className="mx-auto max-w-3xl font-display text-2xl font-medium leading-tight text-clara sm:text-5xl max-md:text-xl">
              Venha ouvir a Palavra conosco, neste domingo.
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4 max-md:grid max-md:grid-cols-2 max-md:gap-2">
              <Link to="/quero-visitar" data-testid="final-cta-visite" className="btn-ghost !border-clara/40 !text-clara hover:!border-gold hover:!text-gold">
                Como funciona sua primeira visita
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ContentModal
        open={!!previa}
        onClose={() => setPrevia(null)}
        titulo={previa?.nome || ""}
        eyebrow={previa ? `${previa.categoria}` : ""}
        testid="home-ministry-modal"
      >
        {previa && (
          <div>
            <p className="font-sans text-base leading-relaxed text-inkmid">{previa.descricaoCompleta}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link to="/ministerios" onClick={() => setPrevia(null)} data-testid="home-ministry-modal-link" className="btn-primary">
                Ver todos os ministérios <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}

import { Calendar, Camera, Music, Radio, Users, Volume2 } from "lucide-react";

const previaMinisterios = [
  { ...ministerios.find((m) => m.slug === "grupo-de-louvor"), icone: Music },
  { ...ministerios.find((m) => m.slug === "midias"), icone: Camera },
  { ...ministerios.find((m) => m.slug === "transmissao"), icone: Radio },
  { ...ministerios.find((m) => m.slug === "tecnica-de-som"), icone: Volume2 },
  { ...ministerios.find((m) => m.slug === "comissao-de-eventos"), icone: Calendar },
  { ...ministerios.find((m) => m.slug === "coral"), icone: Users },
];

const ParallaxBg = ({ img }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <motion.img src={img} alt="" style={{ y }} className="h-[124%] w-full object-cover opacity-40" loading="lazy" />
      <div className="absolute inset-0 bg-noite/60" />
    </div>
  );
};