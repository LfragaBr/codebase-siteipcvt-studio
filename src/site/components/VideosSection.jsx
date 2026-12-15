import { useEffect, useState } from "react";
import { ArrowRight, Play, Youtube } from "lucide-react";
import { site } from "@/site/data/site";
import { Reveal } from "./Reveal";
import { VideoCarousel } from "./VideoCarousel";

const CANAL_HANDLE = "@IPCVTIgrejaPresbiteriana";
const CANAL_URL = "https://www.youtube.com/@IPCVTIgrejaPresbiteriana";
const AVATAR_LOCAL = `${import.meta.env.BASE_URL}avatar-youtube.png`;
const DESCRICAO_PADRAO =
  "Canal da Igreja Presbiteriana Central em Vilar dos Teles...";
const DADOS_PADRAO = {
  avatar: "",
  inscritos: "1,56 mil inscritos",
  videos: "571 vídeos",
  descricao: DESCRICAO_PADRAO,
};

const extrairMeta = (html, propriedade) => {
  const escaped = propriedade.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = html.match(
    new RegExp(`<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']|<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`, "i"),
  );
  return match?.[1] || match?.[2] || "";
};

const extrairTextoYouTube = (html, chave) => {
  const index = html.indexOf(`"${chave}"`);
  if (index < 0) return "";
  const trecho = html.slice(index, index + 1200);
  const simples = trecho.match(/"simpleText"\s*:\s*"([^"]+)"/);
  if (simples?.[1]) return simples[1];
  const runs = trecho.match(/"runs"\s*:\s*\[\s*\{\s*"text"\s*:\s*"([^"]+)"/);
  return runs?.[1] || "";
};

const limparTexto = (valor) =>
  String(valor || "")
    .replace(/\\u003c/gi, "<")
    .replace(/\\u003e/gi, ">")
    .replace(/\\u0026/gi, "&")
    .replace(/\\n/g, " ")
    .replace(/\\u([0-9a-f]{4})/gi, (_, codigo) =>
      String.fromCharCode(parseInt(codigo, 16)),
    )
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();

const buscarDadosCanal = async (signal) => {
  const pagina = `https://www.youtube.com/${CANAL_HANDLE}`;
  const proxy = `https://api.allorigins.win/get?url=${encodeURIComponent(pagina)}`;
  const resposta = await fetch(proxy, { signal });
  if (!resposta.ok) throw new Error("Não foi possível consultar o canal.");
  const payload = await resposta.json();
  const html = String(payload?.contents || "");
  if (!html) throw new Error("Página do canal vazia.");

  const avatar =
    extrairMeta(html, "og:image") ||
    html.match(/"avatar":\s*\{[^}]*"url":\s*"([^"]+)"/)?.[1] ||
    "";
  const descricao =
    extrairMeta(html, "og:description") ||
    extrairMeta(html, "description") ||
    "";
  const inscritos = extrairTextoYouTube(html, "subscriberCountText");
  const videos =
    extrairTextoYouTube(html, "videoCountText") ||
    extrairTextoYouTube(html, "videosCountText");

  return {
    avatar: limparTexto(avatar).replace(/\\u0026/g, "&"),
    inscritos: limparTexto(inscritos) || DADOS_PADRAO.inscritos,
    videos: limparTexto(videos) || DADOS_PADRAO.videos,
    descricao: limparTexto(descricao) || DADOS_PADRAO.descricao,
  };
};

export const VideosSection = ({ titulo = "Vídeos e pregações" }) => {
  const recentes = (site.midia.videosRecentes || []).filter((v) => v.id);
  const [aoVivo, setAoVivo] = useState(false);
  const [dadosCanal, setDadosCanal] = useState(DADOS_PADRAO);
  const [avatarComErro, setAvatarComErro] = useState(false);

  useEffect(() => {
    const canalId = site.midia?.canalId;
    if (!canalId) return undefined;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    const liveUrl = `https://www.youtube.com/channel/${canalId}/live`;
    const proxyLive = `https://api.allorigins.win/get?url=${encodeURIComponent(liveUrl)}`;

    buscarDadosCanal(controller.signal)
      .then((dados) => setDadosCanal((atuais) => ({ ...atuais, ...dados })))
      .catch(() => {
        // Mantém os dados padrão para o card nunca ficar vazio.
      });

    fetch(proxyLive, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const html = String(data?.contents || "");
        setAoVivo(
          html.includes('"isLive":true') ||
            html.includes('"isLiveNow":true') ||
            html.includes("hqdefault_live.jpg"),
        );
      })
      .catch(() => setAoVivo(false));

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const canalId = site.midia?.canalId || "UCTStCoaZBPHcZfp-c_RVqlg";
  const urlAoVivo = `https://www.youtube.com/channel/${canalId}/live`;
  const urlInscricao = `https://www.youtube.com/channel/${canalId}?sub_confirmation=1`;

  return (
    <div data-testid="videos-section">
      <VideoCarousel />
      <Reveal>
        <div className="overflow-hidden border border-line bg-elevated">
          <div className="flex flex-wrap items-center gap-4 border border-gold/25 bg-pine px-6 py-5 text-clara sm:gap-6 sm:px-8 sm:py-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gold/40 bg-gold text-noite sm:h-20 sm:w-20">
              {!avatarComErro ? (
                <img
                  src={AVATAR_LOCAL}
                  alt="Foto oficial do canal IPCVT"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover"
                  onError={() => setAvatarComErro(true)}
                />
              ) : (
                <Youtube size={32} aria-hidden="true" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-1 font-display text-xl font-bold text-clara sm:text-2xl">
                ipcvt - Igreja Presbiteriana
              </p>
              <p className="text-xs text-clara/80 sm:text-sm">
                {CANAL_HANDLE} <span aria-hidden="true">•</span>{" "}
                {dadosCanal.inscritos} <span aria-hidden="true">•</span>{" "}
                {dadosCanal.videos}
              </p>
              <p
                className="mt-1 line-clamp-1 text-xs text-clara/65"
                title={dadosCanal.descricao}
              >
                {dadosCanal.descricao}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2 sm:ml-auto">
              {aoVivo && (
                <a
                  href={urlAoVivo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="videos-live-badge"
                  className="inline-flex items-center gap-2 rounded-full border border-red-400/50 bg-red-600/20 px-3 py-2 font-sans text-xs font-semibold text-red-200 transition-colors hover:bg-red-600 hover:text-white"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
                  Ao vivo agora
                </a>
              )}
              <a
                href={urlInscricao}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="videos-subscribe-cta"
                className="inline-flex items-center justify-center rounded-full bg-clara px-4 py-2 font-sans text-xs font-semibold text-noite transition-colors hover:bg-gold"
              >
                Inscrever-se
              </a>
              <a
                href={CANAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="videos-channel-cta"
                className="inline-flex items-center gap-1 rounded-full border border-clara/30 px-4 py-2 font-sans text-xs font-semibold text-clara transition-colors hover:border-gold hover:bg-gold hover:text-noite"
              >
                Acessar canal <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {recentes.length > 0 && (
            <div className="border-t border-line">
              <p className="border-b border-line bg-surface px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-inkmid">
                Últimos vídeos
              </p>
              <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
                {recentes.slice(0, 3).map((v, i) => (
                  <a
                    key={v.id}
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`video-card-${i}`}
                    className="group bg-elevated p-5 transition-colors hover:bg-surface max-md:p-2"
                  >
                    <div className="relative aspect-video overflow-hidden bg-surface">
                      <img
                        src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                        alt={v.titulo}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-noite">
                          <Play size={16} fill="currentColor" aria-hidden="true" />
                        </span>
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 font-display text-sm font-semibold leading-snug text-ink group-hover:text-gold">
                      {v.titulo}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
};
