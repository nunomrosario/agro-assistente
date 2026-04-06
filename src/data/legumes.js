// Dados de sementeiras para Portugal (clima mediterrânico)
// meses: 1=Jan ... 12=Dez
// tipos: 'ideal' | 'possivel' | 'colheita'

const LEGUMES_RAW = [
  {
    id: 1,
    nome: 'Tomate',
    emoji: '🍅',
    familia: 'Solanáceas',
    sementeira: [
      { mes: 2, tipo: 'possivel' },
      { mes: 3, tipo: 'ideal' },
      { mes: 4, tipo: 'ideal' },
      { mes: 5, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
    ],
    notas: 'Necessita calor. Semear em estufa/interior. Transplante após últimas geadas.',
    pragas: [
      { nome: 'Míldio', como: 'Pulverizar com cobre preventivamente. Evitar molhar as folhas na rega.' },
      { nome: 'Traça do tomate', como: 'Armadilhas de feromona e pulverização com Bacillus thuringiensis (Bt).' },
      { nome: 'Pulgões', como: 'Pulverizar com sabão de potassa diluído ou jato de água forte.' },
      { nome: 'Mosca branca', como: 'Armadilhas amarelas pegajosas. Pulverizar com neem ao anoitecer.' },
    ],
  },
  {
    id: 2,
    nome: 'Alface',
    emoji: '🥬',
    familia: 'Asteráceas',
    sementeira: [
      { mes: 1, tipo: 'possivel' },
      { mes: 2, tipo: 'ideal' },
      { mes: 3, tipo: 'ideal' },
      { mes: 8, tipo: 'ideal' },
      { mes: 9, tipo: 'ideal' },
      { mes: 10, tipo: 'ideal' },
      { mes: 11, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 4, tipo: 'colheita' },
      { mes: 5, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
      { mes: 11, tipo: 'colheita' },
      { mes: 12, tipo: 'colheita' },
    ],
    notas: 'Cultura de tempo fresco. Evitar semear em pleno verão.',
    pragas: [
      { nome: 'Caracóis e lesmas', como: 'Armadilhas com cerveja ou cinza à volta das plantas. Recolha manual ao anoitecer.' },
      { nome: 'Míldio', como: 'Garantir bom arejamento entre plantas. Pulverizar com cobre se necessário.' },
      { nome: 'Pulgões', como: 'Sabão de potassa diluído. Introduzir joaninhas como predadores naturais.' },
    ],
  },
  {
    id: 3,
    nome: 'Cenoura',
    emoji: '🥕',
    familia: 'Apiáceas',
    sementeira: [
      { mes: 2, tipo: 'possivel' },
      { mes: 3, tipo: 'ideal' },
      { mes: 4, tipo: 'ideal' },
      { mes: 8, tipo: 'ideal' },
      { mes: 9, tipo: 'ideal' },
      { mes: 10, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 6, tipo: 'colheita' },
      { mes: 7, tipo: 'colheita' },
      { mes: 11, tipo: 'colheita' },
      { mes: 12, tipo: 'colheita' },
    ],
    notas: 'Semear diretamente. Solo solto e profundo. Não tolera transplante.',
    pragas: [
      { nome: 'Mosca da cenoura', como: 'Cobrir com rede anti-inseto fina. Plantar cebola próxima (efeito repelente).' },
      { nome: 'Alternária (mancha foliar)', como: 'Rotação de culturas. Pulverizar com cobre em caso de infeção.' },
      { nome: 'Nematodes', como: 'Plantar calêndula adjacente como repelente natural. Rotação de culturas.' },
    ],
  },
  {
    id: 4,
    nome: 'Ervilha',
    emoji: '🫛',
    familia: 'Leguminosas',
    sementeira: [
      { mes: 10, tipo: 'ideal' },
      { mes: 11, tipo: 'ideal' },
      { mes: 12, tipo: 'possivel' },
      { mes: 1, tipo: 'possivel' },
      { mes: 2, tipo: 'ideal' },
      { mes: 3, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 4, tipo: 'colheita' },
      { mes: 5, tipo: 'colheita' },
      { mes: 6, tipo: 'colheita' },
    ],
    notas: 'Cultura de frio. Não tolera calor intenso. Tutores necessários.',
    pragas: [
      { nome: 'Pulgões', como: 'Sabão de potassa diluído. Remover manualmente colónias nas extremidades dos caules.' },
      { nome: 'Oídio', como: 'Pulverizar com bicarbonato de sódio diluído (5g/litro). Melhorar arejamento.' },
      { nome: 'Míldio', como: 'Evitar rega foliar. Pulverizar com cobre preventivamente em tempo húmido.' },
    ],
  },
  {
    id: 5,
    nome: 'Feijão',
    emoji: '🫘',
    familia: 'Leguminosas',
    sementeira: [
      { mes: 4, tipo: 'possivel' },
      { mes: 5, tipo: 'ideal' },
      { mes: 6, tipo: 'ideal' },
      { mes: 7, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
    ],
    notas: 'Semear diretamente quando o solo aquecer (>15°C).',
    pragas: [
      { nome: 'Mosca branca', como: 'Armadilhas amarelas pegajosas. Pulverizar com neem ao anoitecer.' },
      { nome: 'Ácaros', como: 'Pulverizar com água frequentemente. Neem ou sabão de potassa em caso de infeção.' },
      { nome: 'Antracnose', como: 'Evitar rega foliar. Pulverizar com cobre. Não trabalhar o solo quando molhado.' },
    ],
  },
  {
    id: 6,
    nome: 'Alho',
    emoji: '🧄',
    familia: 'Aliáceas',
    sementeira: [
      { mes: 9, tipo: 'ideal' },
      { mes: 10, tipo: 'ideal' },
      { mes: 11, tipo: 'ideal' },
      { mes: 12, tipo: 'possivel' },
      { mes: 1, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 5, tipo: 'colheita' },
      { mes: 6, tipo: 'colheita' },
      { mes: 7, tipo: 'colheita' },
    ],
    notas: 'Plantar dentes individuais. Colher quando folhas amarelecem.',
    pragas: [
      { nome: 'Míldio', como: 'Pulverizar com cobre. Garantir boa drenagem e arejamento.' },
      { nome: 'Ferrugem', como: 'Retirar folhas afetadas. Pulverizar com cobre. Rotação de culturas obrigatória.' },
      { nome: 'Tripes', como: 'Insecticida natural de nim/neem. Rotação de culturas. Remover restos vegetais.' },
    ],
  },
  {
    id: 7,
    nome: 'Cebola',
    emoji: '🧅',
    familia: 'Aliáceas',
    sementeira: [
      { mes: 1, tipo: 'ideal' },
      { mes: 2, tipo: 'ideal' },
      { mes: 3, tipo: 'possivel' },
      { mes: 9, tipo: 'possivel' },
      { mes: 10, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 6, tipo: 'colheita' },
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
    ],
    notas: 'Semear em viveiro, transplantar após 8-10 semanas.',
    pragas: [
      { nome: 'Míldio', como: 'Boa drenagem e arejamento. Pulverizar com cobre em tempo húmido.' },
      { nome: 'Mosca da cebola', como: 'Rede anti-inseto. Rotação de culturas. Destruir bolbos infetados.' },
      { nome: 'Tripes', como: 'Armadilhas azuis pegajosas. Pulverizar com sabão de potassa ou neem.' },
    ],
  },
  {
    id: 8,
    nome: 'Pepino',
    emoji: '🥒',
    familia: 'Cucurbitáceas',
    sementeira: [
      { mes: 3, tipo: 'possivel' },
      { mes: 4, tipo: 'ideal' },
      { mes: 5, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 6, tipo: 'colheita' },
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
    ],
    notas: 'Precisa de calor e rega abundante. Tutores recomendados.',
    pragas: [
      { nome: 'Oídio', como: 'Pulverizar com bicarbonato (5g/L) ou enxofre molhável. Evitar excesso de azoto.' },
      { nome: 'Mosca branca', como: 'Armadilhas amarelas. Pulverizar com neem. Favorecer predadores naturais.' },
      { nome: 'Ácaros', como: 'Pulverizar frequentemente a folhagem com água. Neem em caso de infeção grave.' },
    ],
  },
  {
    id: 9,
    nome: 'Couve',
    emoji: '🥦',
    familia: 'Brasicáceas',
    sementeira: [
      { mes: 4, tipo: 'possivel' },
      { mes: 5, tipo: 'ideal' },
      { mes: 6, tipo: 'ideal' },
      { mes: 7, tipo: 'ideal' },
      { mes: 8, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 9, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
      { mes: 11, tipo: 'colheita' },
      { mes: 12, tipo: 'colheita' },
      { mes: 1, tipo: 'colheita' },
    ],
    notas: 'Tolera geadas ligeiras. Muitas variedades disponíveis.',
    pragas: [
      { nome: 'Lagarta da couve (Pieris)', como: 'Rede anti-inseto sobre as plantas. Bt (Bacillus thuringiensis) nas lagartas.' },
      { nome: 'Pulgão cinzento', como: 'Sabão de potassa. Joaninhas e crisopas como controlo biológico.' },
      { nome: 'Alternária', como: 'Rotação de culturas. Pulverizar com cobre. Remover restos vegetais infetados.' },
    ],
  },
  {
    id: 10,
    nome: 'Rabanete',
    emoji: '🌶️',
    familia: 'Brasicáceas',
    sementeira: [
      { mes: 2, tipo: 'ideal' },
      { mes: 3, tipo: 'ideal' },
      { mes: 4, tipo: 'ideal' },
      { mes: 8, tipo: 'ideal' },
      { mes: 9, tipo: 'ideal' },
      { mes: 10, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 3, tipo: 'colheita' },
      { mes: 4, tipo: 'colheita' },
      { mes: 5, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
      { mes: 11, tipo: 'colheita' },
    ],
    notas: 'Crescimento rápido (3-4 semanas). Ideal para iniciantes.',
    pragas: [
      { nome: 'Pulgões', como: 'Sabão de potassa diluído. Ciclo curto reduz exposição — colher cedo.' },
      { nome: 'Alternária', como: 'Rotação de culturas. Evitar regar folhagem. Remover plantas infetadas.' },
    ],
  },
  {
    id: 11,
    nome: 'Pimento',
    emoji: '🫑',
    familia: 'Solanáceas',
    sementeira: [
      { mes: 2, tipo: 'possivel' },
      { mes: 3, tipo: 'ideal' },
      { mes: 4, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
      { mes: 10, tipo: 'possivel' },
    ],
    notas: 'Semear em interior. Precisa de temperatura mínima de 18°C.',
    pragas: [
      { nome: 'Mosca branca', como: 'Armadilhas amarelas pegajosas. Neem ao anoitecer em caso de infeção.' },
      { nome: 'Botrytis (mofo cinzento)', como: 'Melhorar arejamento. Retirar frutos e folhas afetadas. Cobre preventivo.' },
      { nome: 'Ácaros', como: 'Aumentar humidade relativa. Pulverizar com neem ou sabão de potassa.' },
    ],
  },
  {
    id: 12,
    nome: 'Abóbora',
    emoji: '🎃',
    familia: 'Cucurbitáceas',
    sementeira: [
      { mes: 4, tipo: 'possivel' },
      { mes: 5, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 8, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
    ],
    notas: 'Ocupa muito espaço. Boa resistência à seca quando estabelecida.',
    pragas: [
      { nome: 'Oídio', como: 'Pulverizar com bicarbonato (5g/L) ou enxofre. Normal no fim da estação — não impede colheita.' },
      { nome: 'Mosca branca', como: 'Armadilhas amarelas. Neem ao anoitecer.' },
      { nome: 'Míldio', como: 'Evitar rega sobre a folhagem. Pulverizar com cobre em tempo húmido.' },
    ],
  },
  {
    id: 13,
    nome: 'Fava',
    emoji: '🫛',
    familia: 'Leguminosas',
    sementeira: [
      { mes: 10, tipo: 'ideal' },
      { mes: 11, tipo: 'ideal' },
      { mes: 12, tipo: 'ideal' },
      { mes: 1, tipo: 'possivel' },
      { mes: 2, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 3, tipo: 'colheita' },
      { mes: 4, tipo: 'colheita' },
      { mes: 5, tipo: 'colheita' },
    ],
    notas: 'Cultura de outono/inverno. Tolera geadas. Fixadora de azoto no solo.',
    pragas: [
      { nome: 'Pulgão negro da fava', como: 'Remover as extremidades dos caules com colónias. Sabão de potassa ou neem.' },
      { nome: 'Chocolate spot (Botrytis)', como: 'Boa densidade de plantação com arejamento. Cobre preventivo em tempo húmido.' },
    ],
  },
  {
    id: 14,
    nome: 'Batata',
    emoji: '🥔',
    familia: 'Solanáceas',
    sementeira: [
      { mes: 2, tipo: 'possivel' },
      { mes: 3, tipo: 'ideal' },
      { mes: 4, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 6, tipo: 'colheita' },
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
    ],
    notas: 'Plantar batatas-semente inteiras ou cortadas com olho. Fazer amontoa quando a planta atingir 20cm. Não plantar onde houve tomate ou pimento.',
    pragas: [
      { nome: 'Míldio', como: 'Pulverizar com cobre preventivamente. Evitar rega foliar. Destruir ramas infetadas.' },
      { nome: 'Escaravelho da batata', como: 'Recolha manual de larvas e adultos. Bt (Bacillus thuringiensis) em infestações graves.' },
      { nome: 'Sarna', como: 'Solo bem drenado e pH adequado. Rotação de culturas. Evitar estrume fresco.' },
    ],
  },
  {
    id: 15,
    nome: 'Batata Doce',
    emoji: '🍠',
    familia: 'Convolvuláceas',
    sementeira: [
      { mes: 5, tipo: 'ideal' },
      { mes: 6, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 9, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
      { mes: 11, tipo: 'possivel' },
    ],
    notas: 'Plantar através de rebentos (slips) e não sementes. Solo quente (>18°C) obrigatório. Ideal no Centro e Sul de Portugal. Colher antes das primeiras geadas.',
    pragas: [
      { nome: 'Mosca branca', como: 'Armadilhas amarelas pegajosas. Pulverizar com neem ao anoitecer.' },
      { nome: 'Ácaros', como: 'Pulverizar a folhagem com água regularmente. Neem em infestações graves.' },
      { nome: 'Bicudo da batata-doce', como: 'Rotação de culturas. Destruir tubérculos infetados. Evitar reutilizar rebentos de plantas afetadas.' },
    ],
  },
  {
    id: 16,
    nome: 'Curgete',
    emoji: '🥒',
    familia: 'Cucurbitáceas',
    sementeira: [
      { mes: 4, tipo: 'possivel' },
      { mes: 5, tipo: 'ideal' },
      { mes: 6, tipo: 'possivel' },
    ],
    colheita: [
      { mes: 6, tipo: 'colheita' },
      { mes: 7, tipo: 'colheita' },
      { mes: 8, tipo: 'colheita' },
      { mes: 9, tipo: 'colheita' },
    ],
    notas: 'Colher cedo (15-20cm) para estimular produção contínua.',
    pragas: [
      { nome: 'Oídio', como: 'Bicarbonato de sódio (5g/L) ou enxofre molhável. Aparece no final da estação — normal.' },
      { nome: 'Mosca branca', como: 'Armadilhas amarelas pegajosas. Neem ao anoitecer.' },
      { nome: 'Larva minadora', como: 'Retirar folhas com galerias. Bt em infestações graves.' },
    ],
  },
  {
    id: 17,
    nome: 'Alho-Francês',
    emoji: '🌱',
    familia: 'Aliáceas',
    sementeira: [
      { mes: 1, tipo: 'possivel' },
      { mes: 2, tipo: 'ideal' },
      { mes: 3, tipo: 'ideal' },
      { mes: 7, tipo: 'ideal' },
      { mes: 8, tipo: 'ideal' },
    ],
    colheita: [
      { mes: 5, tipo: 'colheita' },
      { mes: 6, tipo: 'colheita' },
      { mes: 10, tipo: 'colheita' },
      { mes: 11, tipo: 'colheita' },
      { mes: 12, tipo: 'colheita' },
    ],
    notas: 'Transplantar quando tiver a espessura de um lápis. Branquear cobrindo o caule.',
    pragas: [
      { nome: 'Míldio', como: 'Bom arejamento entre plantas. Pulverizar com cobre em tempo húmido.' },
      { nome: 'Ferrugem', como: 'Retirar folhas laranja-amareladas. Cobre. Rotação obrigatória.' },
      { nome: 'Tripes', como: 'Armadilhas azuis pegajosas. Pulverizar com sabão de potassa ou neem.' },
    ],
  },
]

export const LEGUMES = [...LEGUMES_RAW].sort((a, b) =>
  a.nome.localeCompare(b.nome, 'pt')
)

export const MESES = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez',
]

export const getMesAtual = () => new Date().getMonth() + 1

export const getLegumesParaSemearEm = (legumes, mes) =>
  legumes.filter((l) =>
    l.sementeira.some((s) => s.mes === mes && s.tipo === 'ideal')
  )
