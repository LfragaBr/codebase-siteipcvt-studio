import { useState } from "react";
import { ArrowRight, HandHeart, Shirt, ShoppingBasket } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { ContentModal } from "@/site/components/ContentModal";
import { MinistryPhotoCarousel } from "@/site/components/MinistryPhotoCarousel";
import { fotosProjetos } from "@/site/data/fotos-projetos";
import { imagens } from "@/site/data/site";
import { projetos, comoAjudar } from "@/site/data/acoes";

const icones = { basket: ShoppingBasket, hand: HandHeart, shirt: Shirt };

export default function AcoesSociais() {
  usePageTitle(
    "Ações Sociais — IP Central de Vilar dos Teles",
    "A diaconia em ação: Projeto Generosidade, Visita ao Abrigo de Idosos e Bazar — e como ajudar."
  );
  const [ativo, setAtivo] = useState(null);

  return (
    <>
      <PageHero
        img={imagens.voluntarios2}
        eyebrow="Ações Sociais"
        titulo={["O amor de Cristo", "de mãos dadas", "ao próximo."]}
        desc="A diaconia organiza o serviço prático da igreja em favor da comunidade de Vilar dos Teles."
      />

      <section className="bg-surface py-20 sm:py-28 max-md:py-8" data-testid="acoes-projetos">
        <div className="container-x">
          <SectionHeading
            eyebrow="Projetos"
            titulo="Frentes de serviço ao bairro."
            desc="Conheça as iniciativas da diaconia e veja como fazer parte de cada uma delas."
          />
          <div className="mt-14 flex flex-col gap-8 max-md:mt-5 max-md:gap-4">
            {projetos.map((p, i) => {
              const Icone = icones[p.icone] || HandHeart;
              const fotos = fotosProjetos[p.slug] || [];
              return (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <article
                    data-testid={`projeto-card-${p.slug}`}
                    className="border border-line bg-elevated p-8 transition-colors duration-300 hover:border-gold/50 max-md:p-4"
                  >
                    <div className="flex items-start gap-5 max-md:gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/30 bg-noite/70 text-gold max-md:h-10 max-md:w-10">
                        <Icone size={23} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex items-center gap-3">
                          <span className="font-mono text-xs tracking-wider text-gold">0{i + 1}</span>
                          <span className="h-px flex-1 bg-line" />
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-ink max-md:text-lg">
                          {p.titulo}
                        </h3>
                        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-inkmid max-md:text-xs">
                          {p.descricaoCurta}
                        </p>
                      </div>
                    </div>

                    {fotos.length > 0 && (
                      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 max-md:mt-4 max-md:gap-2">
                        {fotos.slice(0, 4).map((foto, index) => (
                          <button
                            key={`${foto.url}-preview-${index}`}
                            type="button"
                            onClick={() => setAtivo(p)}
                            aria-label={`Abrir galeria de ${p.titulo}, foto ${index + 1}`}
                            className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-noite/70 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                          >
                            <img
                              src={foto.url}
                              alt={foto.alt}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="pointer-events-none absolute inset-0 bg-noite/0 transition-colors group-hover:bg-noite/15" />
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 flex justify-end max-md:mt-4">
                      <button
                        type="button"
                        onClick={() => setAtivo(p)}
                        className="inline-flex items-center gap-2 border border-gold/50 bg-noite/70 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-noite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        Ver mais
                        <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" data-testid="acoes-como-ajudar">
        <div className="container-x">
          <SectionHeading eyebrow="Participe" titulo="Três formas de ajudar, hoje." />
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 max-md:mt-5 max-md:grid-cols-2 max-md:gap-3">
            {comoAjudar.map((c, i) => (
              <Reveal key={c.numero} delay={i * 0.1}>
                <div className="border-t-2 border-gold pt-6" data-testid={`ajudar-step-${i}`}>
                  <span className="font-mono text-sm text-gold">{c.numero}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-ink max-md:text-base">{c.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkmid max-md:text-xs">{c.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-wrap items-center gap-4">
              <span className="text-sm text-inkmid">
                A Junta Diaconal responderá pelo canal oficial da igreja.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <ContentModal
        open={!!ativo}
        onClose={() => setAtivo(null)}
        titulo={ativo?.titulo || ""}
        eyebrow="AÇÃO SOCIAL • DIACONIA"
        testid="projeto-modal"
      >
        {ativo && (
          <div>
            <p className="font-sans text-base leading-relaxed text-inkmid">
              {ativo.descricaoCompleta}
            </p>
            <MinistryPhotoCarousel key={ativo.slug} fotos={fotosProjetos[ativo.slug] || []} nome={ativo.titulo} testid="project-photo" />
            <div className="mt-7 border-l-2 border-gold bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Como participar
              </p>
              <p className="mt-1.5 font-sans text-sm text-inkmid">{ativo.comoParticipar}</p>
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}
