import { createFileRoute } from "@tanstack/react-router";
import Page from "@/site/pages/AcoesSociais";
import { imagens } from "@/site/data/site";

export const Route = createFileRoute("/acoes-sociais")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: imagens.voluntarios2 },
      { name: "twitter:image", content: imagens.voluntarios2 },
      { title: "Ações Sociais — IP Central de Vilar dos Teles" },
      { name: "description", content: "A diaconia em ação: Projeto Generosidade, Visita ao Abrigo de Idosos e Bazar — e como ajudar." },
      { property: "og:title", content: "Ações Sociais — IP Central de Vilar dos Teles" },
      { property: "og:description", content: "A diaconia em ação: Projeto Generosidade, Visita ao Abrigo de Idosos e Bazar — e como ajudar." },
    ],
  }),
  component: Page,
});
