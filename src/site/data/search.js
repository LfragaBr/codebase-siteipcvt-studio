// Índice de busca interna — alimentado pelos mesmos arquivos de
// dados. Ao atualizar qualquer conteúdo, a busca acompanha.

export const searchIndex = [
  // ── Páginas do portal ──
  { tipo: "Página", titulo: "Tela Inicial", desc: "Portal da IP Central de Vilar dos Teles", rota: "/" },
  { tipo: "Página", titulo: "Quem Somos", desc: "História da igreja, denominação, liderança, missão e valores", rota: "/quem-somos" },
  { tipo: "Seção", titulo: "Nossa Doutrina Reformada", desc: "As 5 Solas, Confissão de Westminster, Catecismos e credos", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Página", titulo: "Programações", desc: "Cultos de domingo, Escola Bíblica Dominical, Culto da Família e PGs", rota: "/programacoes" },
  { tipo: "Página", titulo: "Ministérios", desc: "Louvor, mídias, transmissão, som, eventos e coral", rota: "/ministerios" },
  { tipo: "Página", titulo: "Sociedades Internas", desc: "UCP, UPA, UMP, SAF e UPH", rota: "/sociedades" },
  { tipo: "Página", titulo: "Ações Sociais", desc: "Diaconia: Projeto Generosidade, Abrigo de Idosos e Bazar", rota: "/acoes-sociais" },
  { tipo: "Seção", titulo: "Eventos", desc: "Calendário de conferências, cultos especiais e encontros em Programações", rota: "/programacoes", hash: "eventos" },
  { tipo: "Página", titulo: "Quero Visitar", desc: "O que esperar no primeiro culto, roteiro e perguntas frequentes", rota: "/quero-visitar" },
  { tipo: "Seção", titulo: "Endereço", desc: "WhatsApp, secretaria e canais oficiais em Quero Visitar", rota: "/quero-visitar", hash: "endereco" },
  // ── Programações fixas ──
  { tipo: "Página", titulo: "Quem Somos", desc: "História da igreja, denominação e liderança", rota: "/quem-somos" },
  { tipo: "Seção", titulo: "Nossa Doutrina Reformada", desc: "Fé reformada, 5 Solas e padrões confessionais", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Página", titulo: "Programações", desc: "Cultos, Escola Bíblica Dominical e PGs", rota: "/programacoes" },
  { tipo: "Página", titulo: "Ministérios", desc: "Louvor, mídias, transmissão, som, eventos, coral", rota: "/ministerios" },
  { tipo: "Página", titulo: "Ações Sociais", desc: "Projeto Generosidade, abrigo de idosos e Bazar", rota: "/acoes-sociais" },
  { tipo: "Seção", titulo: "Eventos", desc: "Calendário de conferências e encontros em Programações", rota: "/programacoes", hash: "eventos" },
  { tipo: "Página", titulo: "Quero Visitar", desc: "O que esperar no primeiro culto", rota: "/quero-visitar" },
  { tipo: "Programação", titulo: "Culto Matutino", desc: "Horário — domingo, 9h", rota: "/programacoes" },
  { tipo: "Programação", titulo: "Escola Bíblica Dominical", desc: "Horário — domingo, 10h", rota: "/programacoes" },
  { tipo: "Programação", titulo: "Culto Vespertino", desc: "Horário — domingo, 18h", rota: "/programacoes" },
  { tipo: "Programação", titulo: "Culto da Família", desc: "Horário — quarta, 19h30", rota: "/programacoes" },
  { tipo: "Programação", titulo: "PGs — Pequenos Grupos", desc: "A igreja nas casas", rota: "/programacoes" },
  { tipo: "Fé", titulo: "Sola Scriptura", desc: "A Escritura como única regra infalível de fé e prática", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Sola Fide", desc: "Justificados pela fé em Cristo, não por obras", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Sola Gratia", desc: "A salvação é dom gratuito de Deus", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Solus Christus", desc: "Um só Mediador entre Deus e os homens", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Soli Deo Gloria", desc: "Toda a vida para a glória de Deus", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Confissão de Fé de Westminster", desc: "Padrão doutrinário histórico (1646)", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Catecismo Breve", desc: "107 perguntas e respostas do essencial da fé", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Fé", titulo: "Credos Ecumênicos", desc: "Credo Apostólico e Credo Niceno", rota: "/quem-somos", hash: "nossa-doutrina" },
  { tipo: "Ministério", titulo: "Grupo de Louvor", desc: "Adoração com salmos e hinos", rota: "/ministerios" },
  { tipo: "Ministério", titulo: "Mídias", desc: "Comunicação digital da igreja", rota: "/ministerios" },
  { tipo: "Ministério", titulo: "Transmissão", desc: "Transmissão dos cultos ao vivo", rota: "/ministerios" },
  { tipo: "Ministério", titulo: "Técnica de Som", desc: "Mesa de som e áudio dos cultos", rota: "/ministerios" },
  { tipo: "Ministério", titulo: "Comissão de Eventos", desc: "Planejamento de conferências e encontros", rota: "/ministerios" },
  { tipo: "Ministério", titulo: "Coral", desc: "Coro da igreja", rota: "/ministerios" },
  { tipo: "Sociedade", titulo: "UCP — Crianças", desc: "União de Crianças Presbiterianas", rota: "/sociedades" },
  { tipo: "Sociedade", titulo: "UPA — Adolescentes", desc: "União Presbiteriana de Adolescentes", rota: "/sociedades" },
  { tipo: "Sociedade", titulo: "UMP — Mocidade", desc: "União de Mocidade Presbiteriana", rota: "/sociedades" },
  { tipo: "Sociedade", titulo: "SAF — Mulheres", desc: "Sociedade Auxiliadora Feminina", rota: "/sociedades" },
  { tipo: "Sociedade", titulo: "UPH — Homens", desc: "União de Homens Presbiterianos", rota: "/sociedades" },
  { tipo: "Ação Social", titulo: "Projeto Generosidade", desc: "Doações para famílias", rota: "/acoes-sociais" },
  { tipo: "Ação Social", titulo: "Visita ao Abrigo de Idosos", desc: "Carinho e companhia aos idosos", rota: "/acoes-sociais" },
  { tipo: "Ação Social", titulo: "Bazar", desc: "Roupas a preços simbólicos", rota: "/acoes-sociais" },
  { tipo: "Visita", titulo: "O que esperar no primeiro culto", desc: "Roteiro do visitante", rota: "/quero-visitar" },
  { tipo: "Endereço", titulo: "Localização da igreja", desc: "Vilar dos Teles, São João de Meriti — RJ", rota: "/quero-visitar", hash: "localizacao" },
  { tipo: "Contato", titulo: "WhatsApp da igreja", desc: "Canal direto com a secretaria", rota: "/quero-visitar", hash: "endereco" },
  { tipo: "Contato", titulo: "Redes oficiais", desc: "Instagram, YouTube e Facebook", rota: "/quero-visitar", hash: "endereco" },
];

// Predefinições de busca (exibidas quando a busca abre vazia)
export const sugestoes = [
  "Culto",
  "Nossa Doutrina",
  "Ministérios",
  "Ações Sociais",
  "Eventos",
  "Quero Visitar",
  "Endereço",
  "PGs",
  "Confissão de Westminster",
  "WhatsApp",
];

export const normalizar = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
