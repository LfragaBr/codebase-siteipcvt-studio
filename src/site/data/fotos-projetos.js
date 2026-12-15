import preview1 from "@/assets/previa-video-1.jpg.asset.json";
import preview2 from "@/assets/previa-video-2.jpg.asset.json";
import preview3 from "@/assets/previa-video-3.jpg.asset.json";
import preview6 from "@/assets/previa-video-6.jpg.asset.json";

// Imagens provisórias já disponíveis no projeto; não são registros das ações.
// Substitua as URLs e descrições pelas fotos oficiais de cada projeto.
const referencias = [
  { url: preview1.url, alt: "Foto de referência da vida cristã" },
  { url: preview6.url, alt: "Foto de referência de oração" },
  { url: preview2.url, alt: "Foto de referência de adoração" },
  { url: preview3.url, alt: "Foto de referência de fé" },
];

export const fotosProjetos = {
  "projeto-generosidade": [...referencias],
  "visita-ao-abrigo": [...referencias],
  bazar: [...referencias],
};