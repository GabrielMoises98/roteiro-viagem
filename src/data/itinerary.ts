export type StopType = 'nature' | 'city' | 'gastro' | 'night' | 'park' | 'drive' | 'sleep';
export type DayColor = 'nature' | 'city' | 'gastro' | 'night' | 'park' | 'neutral';

export interface Stop {
  id: string;
  type: StopType;
  name: string;
  desc: string;
}

export interface Day {
  id: string;
  color: DayColor;
  title: string;
  km: string;
  tip: string;
  stops: Stop[];
}

export const COLORS: Record<string, { bg: string; color: string }> = {
  nature:  { bg: '#d8f3dc', color: '#2d6a4f' },
  city:    { bg: '#dde9f7', color: '#1d3557' },
  gastro:  { bg: '#fde8df', color: '#b5451b' },
  night:   { bg: '#f0e6f7', color: '#6b2d8b' },
  park:    { bg: '#fef6d9', color: '#7b5e00' },
  neutral: { bg: '#ede9e2', color: '#4a4540' },
  drive:   { bg: '#ede9e2', color: '#4a4540' },
  sleep:   { bg: '#dde9f7', color: '#1d3557' },
};

export const ICONS: Record<string, string> = {
  nature: '🌿', city: '🏛️', gastro: '🍽️', night: '🎶',
  park: '🎡', drive: '🚗', sleep: '🏨',
};

export const TAGS: Record<string, { label: string; color: string; bg: string }[]> = {
  nature: [{ label: 'Natureza', color: '#2d6a4f', bg: '#d8f3dc' }],
  city:   [{ label: 'Turismo cultural', color: '#1d3557', bg: '#dde9f7' }],
  gastro: [{ label: 'Gastronomia', color: '#7a2e0a', bg: '#fde8df' }],
  night:  [{ label: 'Vida noturna', color: '#4a1a6a', bg: '#f0e6f7' }],
  park:   [{ label: 'Parque', color: '#5a4200', bg: '#fef6d9' }],
  drive:  [],
  sleep:  [],
};

export const INITIAL_DAYS: Day[] = [
  {
    id: 'd1', color: 'city',
    title: 'Dia 24 — Jaguariúna → Curitiba',
    km: '~380 km · 4–5h',
    tip: '💡 Saia de manhã cedo para chegar ao meio-dia e aproveitar bem a tarde. Jardim Botânico e Ópera de Arame cabem tranquilamente antes do jantar com os parentes.',
    stops: [
      { id: 's1', type: 'drive', name: 'Saída de Jaguariúna — manhã', desc: 'Pegue a Anhanguera/Bandeirantes sentido sul. Trânsito tranquilo fora do horário de pico. ~4h de viagem.' },
      { id: 's2', type: 'park', name: 'Jardim Botânico de Curitiba — tarde', desc: 'Ícone da cidade com a famosa estufa de ferro Art Nouveau e jardins impecáveis. Entrada gratuita, ótimo para fotos.' },
      { id: 's3', type: 'city', name: 'Ópera de Arame + Parque Tanguá', desc: 'A Ópera de Arame é uma estrutura única em metal e vidro sobre um lago artificial. O Parque Tanguá ao lado tem mirante, túnel e cascata — vale o passeio.' },
      { id: 's4', type: 'city', name: 'Visita aos parentes', desc: 'Aproveite o final da tarde e a noite para ver a família. Curitiba é uma cidade muito agradável para passeios noturnos.' },
      { id: 's5', type: 'gastro', name: 'Jantar em Curitiba — pernoite', desc: 'Dica: Santa Felicidade (bairro italiano) tem os melhores frangos com polenta da cidade. Ou experimente um restaurante polonês no centro histórico.' },
    ]
  },
  {
    id: 'd2', color: 'nature',
    title: 'Dia 25 — Curitiba → Serra Gaúcha (rumo à Trilha)',
    km: '~450 km · 5–6h',
    tip: '💡 A Trilha do Rio do Boi fica na região de Praia Grande/SC, bem próximo de Torres (RS). Pernoite em Torres ou Praia Grande para sair cedo na manhã seguinte.',
    stops: [
      { id: 's6', type: 'drive', name: 'Saída de Curitiba — manhã', desc: 'Siga pela BR-376 sentido sul, depois BR-101 até Torres (RS) ou Praia Grande (SC). Paisagem de Mata Atlântica na descida da serra.' },
      { id: 's7', type: 'gastro', name: 'Almoço em Joinville ou Garuva', desc: 'Cidades no caminho com boas opções de almoço. Culinária com influência alemã e italiana.' },
      { id: 's8', type: 'nature', name: 'Torres (RS) — chegada e passeio à tarde', desc: 'Cidade litorânea com pedras basálticas únicas no litoral gaúcho. A Praia Grande e as Torres de pedra são um espetáculo. Vale uma caminhada pela orla.' },
      { id: 's9', type: 'sleep', name: 'Pernoite em Torres (RS) ou Praia Grande (SC)', desc: 'Prefira Praia Grande se quiser estar mais perto da trilha. Torres tem mais opções de pousada e restaurante. Ambas a ~20 min do acesso à Trilha do Rio do Boi.' },
    ]
  },
  {
    id: 'd3', color: 'nature',
    title: 'Dia 26 — Trilha do Rio do Boi → Urubici',
    km: 'Trilha + ~200 km · 2–3h',
    tip: '💡 Saia para a trilha bem cedo (7h–8h) para aproveitar o frescor da manhã e chegar em Urubici ainda com luz do dia. A trilha dura em média 3–4h.',
    stops: [
      { id: 's10', type: 'nature', name: 'Trilha do Rio do Boi — manhã', desc: 'Uma das trilhas mais bonitas do Sul do Brasil. Rio de água cristalina, cachoeiras e cânions de basalto. Trilha leve a moderada de ~8 km. Leve água, lanche e roupa para se molhar.' },
      { id: 's11', type: 'gastro', name: 'Almoço em Praia Grande ou Meleiro', desc: 'Após a trilha, almoço merecido com a culinária do extremo sul catarinense. Peixes e frutos do mar são destaque na região.' },
      { id: 's12', type: 'drive', name: 'Rota para Urubici — tarde', desc: 'Siga pela SC-438 e SC-370 cortando a Serra Catarinense. A paisagem vai mudando do litoral para os campos de altitude com araucárias.' },
      { id: 's13', type: 'sleep', name: 'Chegada em Urubici — noite', desc: 'Cidade mais fria do Brasil, a ~1.400 m de altitude. Chegando à noite, instale-se na pousada e aproveite um jantar com cordeiro ou fondue ao lado da lareira.' },
    ]
  },
  {
    id: 'd4', color: 'nature',
    title: 'Dia 27 — Urubici livre',
    km: 'Dia local',
    tip: '💡 Leve agasalho mesmo no verão — as manhãs em Urubici são sempre muito frias. Confira a previsão de neblina antes de subir ao Morro da Igreja.',
    stops: [
      { id: 's14', type: 'nature', name: 'Morro da Igreja + Pedra Furada — manhã', desc: 'Ponto mais alto de Santa Catarina (~1.822 m). Vista privilegiada do Vale do Rio Canoas e da Serra Catarinense. Chegue cedo para pegar o nascer do sol acima das nuvens.' },
      { id: 's15', type: 'nature', name: 'Cachoeira do Avencal — tarde', desc: 'Uma das maiores quedas d\'água de SC, com 60 m de altura. Trilha curta e fácil de ~1 km. Muito fotogênica, especialmente no fim de tarde.' },
      { id: 's16', type: 'city', name: 'Centro de Urubici + Mercado Municipal', desc: 'Caminhe pelo centro histórico, compre produtos artesanais, queijos serranos, geleias e cachaças especiais da região.' },
      { id: 's17', type: 'gastro', name: 'Jantar e noite em Urubici', desc: 'Última noite na Serra. Aproveite um jantar caprichado: truta ao molho de ervas, cordeiro assado ou fondue de queijo. Vinho quente para fechar a noite fria.' },
    ]
  },
  {
    id: 'd5', color: 'city',
    title: 'Dia 28 — Urubici → Florianópolis',
    km: '~200 km · 2–3h',
    tip: '💡 A viagem é curta — podem sair à tarde e ainda aproveitar Floripa à noite. Reservem pousada ou hotel na Lagoa da Conceição para ficar perto da vida noturna.',
    stops: [
      { id: 's18', type: 'nature', name: 'Pedra do Segredo + Vale do Caminhos — manhã', desc: 'Antes de partir, visita rápida à Pedra do Segredo, formação rochosa única com vista para o vale. O roteiro Caminhos da Neve é lindo no início da manhã.' },
      { id: 's19', type: 'drive', name: 'Saída para Florianópolis — tarde', desc: 'Rota pela SC-390 e BR-282. ~200 km de estrada com paisagens da Serra Catarinense antes de chegar ao litoral.' },
      { id: 's20', type: 'city', name: 'Chegada em Florianópolis — noite', desc: 'Instalem-se no hotel e saiam para explorar. O Mercado Público é opção para jantar com ostras frescas e camarão. Vista noturna da Ponte Hercílio Luz é imperdível.' },
      { id: 's21', type: 'night', name: 'Vida noturna — Lagoa da Conceição', desc: 'Maior polo de bares e restaurantes de Floripa. Música ao vivo, drinks à beira da lagoa iluminada. Dica: Bar do Arante, Café Cultura e Rua das Rendeiras.' },
    ]
  },
  {
    id: 'd6', color: 'night',
    title: 'Dia 29 — Florianópolis livre',
    km: 'Dia local',
    tip: '💡 Floripa tem mais de 40 praias — escolham a que mais combina com o clima do dia. Praia da Joaquina é a mais famosa; Campeche é mais tranquila e paradisíaca.',
    stops: [
      { id: 's22', type: 'nature', name: 'Praia da Joaquina ou Campeche — manhã', desc: 'Joaquina tem dunas incríveis para fotos e vista panorâmica. Campeche é mais preservada com mar azul-turquesa. Ambas no sul da ilha, a ~30 min do centro.' },
      { id: 's23', type: 'city', name: 'Centro Histórico + Mercado Público — almoço', desc: 'Explore a Praça XV, a Catedral Metropolitana e o Mercado Público para almoçar com as melhores ostras e camarões da cidade.' },
      { id: 's24', type: 'night', name: 'Beira-Mar Norte + Beiramar Shopping — tarde', desc: 'Orla animada com quiosques, lojas de surf, moda catarinense e sorveterias. Ótima pedida para compras e um café da tarde romântico.' },
      { id: 's25', type: 'night', name: 'Última noite em Floripa', desc: 'Aproveite bem a noite: jantar especial de frutos do mar e balada ou bar na Lagoa. Dica: o Costão do Santinho tem show de luzes ao pôr do sol.' },
    ]
  },
  {
    id: 'd7', color: 'park',
    title: 'Dia 30 — Floripa → Balneário Camboriú + Beto Carrero',
    km: '~90 km até BC · 30 min até Penha',
    tip: '💡 Beto Carrero fica em Penha, a apenas 30 min de BC. Se for direto ao parque pela manhã, ainda sobra tarde inteira para aproveitar Balneário.',
    stops: [
      { id: 's26', type: 'park', name: 'Beto Carrero World — manhã', desc: 'O maior parque temático da América Latina, em Penha/SC. Abrindo às 9h, dá para aproveitar as principais atrações antes do almoço. Compre ingressos online.' },
      { id: 's27', type: 'drive', name: 'Balneário Camboriú — tarde', desc: 'A ~30 min de Penha. A orla de BC é das mais movimentadas do Brasil — praia, calçadão e um visual impressionante com os arranha-céus à beira-mar.' },
      { id: 's28', type: 'park', name: 'Bondinho Aéreo de BC — tarde', desc: 'Vista deslumbrante da cidade e do oceano. Liga a orla central à Praia de Laranjeiras. Um dos bondinhos mais famosos do Brasil. Reserve com antecedência.' },
      { id: 's29', type: 'night', name: 'Compras na Avenida Brasil + jantar', desc: 'BC é referência em compras no Sul: lojas de marca, surfwear, bijuterias. Jantar com frutos do mar na orla para fechar o dia com chave de ouro.' },
    ]
  },
  {
    id: 'd8', color: 'neutral',
    title: 'Dia 31 — Balneário Camboriú livre + Retorno',
    km: '~780 km · 8–9h',
    tip: '💡 Saindo de BC às 12h–13h, vocês chegam em Jaguariúna por volta das 20h–21h pela BR-101 + Bandeirantes. Façam uma parada em Joinville ou Curitiba para descansar.',
    stops: [
      { id: 's30', type: 'nature', name: 'Praia Central de BC — manhã', desc: 'Uma última manhã na praia mais famosa de SC. Água calma, orla longa e muita gente bonita. Aproveite antes de arrumar as malas.' },
      { id: 's31', type: 'city', name: 'Morro do Careca + Mirante — manhã', desc: 'Vista panorâmica de BC de cima. Subida rápida a pé ou de bondinho. Imperdível para fotos finais da viagem.' },
      { id: 's32', type: 'gastro', name: 'Almoço de despedida em BC', desc: 'Última refeição à beira-mar antes do retorno. Frutos do mar, peixe fresco ou uma churrascaria para repor as energias para a viagem.' },
      { id: 's33', type: 'drive', name: 'Retorno para Jaguariúna', desc: 'Siga pela BR-101 Norte até São Francisco do Sul, depois BR-280 + SP-055 + Bandeirantes. Parada recomendada em Joinville (~1h de BC) para combustível e lanche.' },
    ]
  },
];
