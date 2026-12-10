// Textos extras das páginas de serviço (seções "Sobre", "Cuidados" e mais perguntas).
// Escritos seguindo as regras de publicidade do CFO: sem preços, sem "o melhor",
// sem promessa de resultado. Edite aqui e rode `npm run paginas`.
// - tituloPagina: título da aba/Google (o H1 continua sendo o "titulo" do serviço)
// - sobreTitulo / cuidadosTitulo: [texto normal, parte em itálico]
// - faqExtra: perguntas somadas às que já existem em paginas-servicos.mjs

export default {
  'urgencia-odontologica': {
    tituloPagina: 'Urgência odontológica e dor de dente em São Carlos',
    descricao: 'Dor de dente, dente quebrado ou inchaço? Atendimento de urgência odontológica em São Carlos com a Dra. Kamille Gallego Vieira, no Medical Center, Jardim Paraíso. Fale pelo WhatsApp.',
    sobreTitulo: ['Dentista para urgência', 'em São Carlos'],
    sobre: [
      'Uma dor de dente forte, um dente que quebrou numa mordida ou um inchaço que apareceu de repente costumam acontecer na hora em que menos se espera. Nesses casos, procurar um dentista rapidamente ajuda a aliviar a dor e evita que o problema aumente.',
      'O atendimento de urgência odontológica é feito no Medical Center, no Jardim Paraíso, em São Carlos. Pelo WhatsApp você conta o que está sentindo e recebe o horário disponível mais próximo. As causas mais comuns de dor são cárie profunda, inflamação do nervo do dente, problemas na gengiva, dente do siso inflamado e fraturas.',
      'Depois que a dor é controlada, a Dra. Kamille explica o que causou o problema e, se for necessário, planeja o tratamento definitivo, como uma restauração, um tratamento de canal ou outro procedimento indicado para o seu caso.',
    ],
    cuidadosTitulo: ['Enquanto espera', 'o atendimento'],
    cuidados: [
      'Evite mastigar do lado que está doendo',
      'Prefira alimentos mornos e macios, sem excesso de doce',
      'Mantenha a região limpa, com escovação suave',
      'Não coloque remédios, álcool ou gelo direto sobre o dente ou a gengiva',
      'Se um pedaço do dente quebrou, guarde o fragmento e leve na consulta',
      'Inchaço que aumenta rápido, febre ou dificuldade para abrir a boca pedem atendimento o quanto antes',
    ],
    faqExtra: [
      ['Dente do siso doendo é urgência?', 'Pode ser. Dor forte, inchaço na região ou dificuldade para abrir a boca indicam que o siso precisa ser avaliado logo. Na consulta, a dentista verifica a causa e indica o tratamento.'],
      ['Restauração caiu. Preciso ir logo ao dentista?', 'É recomendado. Sem a restauração, o dente fica mais sensível e pode acumular resíduos ou quebrar. Mantenha a região limpa e agende o quanto antes.'],
    ],
  },

  'lentes-em-resina': {
    tituloPagina: 'Lentes em resina (facetas) em São Carlos',
    descricao: 'Lentes em resina, também chamadas de facetas em resina, em São Carlos com a Dra. Kamille Gallego Vieira: sorriso mais harmônico e natural, planejado para o seu rosto. Agende sua avaliação.',
    sobreTitulo: ['Lentes em resina ou', 'facetas em resina?'],
    sobre: [
      'Lentes em resina e facetas em resina são nomes diferentes para o mesmo tipo de tratamento: finas camadas de resina composta aplicadas sobre a frente dos dentes para mudar cor, formato e proporção do sorriso. Muita gente também procura por "lente de contato dental em resina" ou "faceta de resina", e todos esses termos se referem a esse procedimento.',
      'A resina é aplicada diretamente no dente e esculpida à mão no próprio consultório, em geral sem necessidade de moldagem ou laboratório. Por isso, na maioria dos casos o desgaste do dente é mínimo ou nenhum, e eventuais ajustes podem ser feitos com facilidade nas consultas de manutenção.',
      'Antes de começar, a Dra. Kamille avalia a saúde dos dentes e da gengiva. Quando necessário, indica primeiro uma limpeza, a troca de restaurações antigas ou um clareamento dental, para que a cor das lentes fique adequada ao restante do sorriso. Cada caso é planejado de acordo com o formato do rosto e o que você deseja mudar.',
    ],
    cuidadosTitulo: ['Cuidados com as', 'lentes em resina'],
    cuidados: [
      'Escove os dentes e use fio dental todos os dias',
      'Evite morder objetos duros, como canetas, unhas e gelo',
      'Modere café, chá, vinho e cigarro, que podem manchar a resina com o tempo',
      'Se você range os dentes à noite, converse com a dentista sobre o uso de placa',
      'Faça as consultas de manutenção e polimento indicadas',
    ],
    faqExtra: [
      ['Qual a diferença entre lente em resina e lente de porcelana?', 'A lente em resina é feita diretamente no dente, no consultório, e permite ajustes e reparos com facilidade. A de porcelana é produzida em laboratório. A indicação de cada uma depende do caso e é definida na avaliação.'],
      ['Quantas sessões são necessárias para fazer as lentes em resina?', 'Depende da quantidade de dentes e do planejamento. Muitos casos são concluídos em poucas sessões. Na avaliação, a dentista explica o passo a passo do seu tratamento.'],
      ['Posso fazer clareamento depois das lentes em resina?', 'O clareamento não muda a cor da resina. Por isso, quando há interesse em dentes mais claros, o clareamento costuma ser feito antes, para definir a cor das lentes.'],
    ],
  },

  'clareamento-dental': {
    tituloPagina: 'Clareamento dental em São Carlos: consultório e caseiro',
    sobreTitulo: ['Clareamento de consultório', 'ou caseiro?'],
    sobre: [
      'O clareamento dental deixa os dentes mais claros usando géis clareadores próprios para uso odontológico. Existem duas formas principais de fazer o tratamento, e elas também podem ser combinadas.',
      'No clareamento de consultório, o gel é aplicado pela dentista, com proteção da gengiva, durante a consulta. No clareamento caseiro, você recebe moldeiras feitas sob medida para os seus dentes e aplica o gel em casa, seguindo o tempo e a frequência indicados. Nos dois casos, o acompanhamento profissional é o que garante segurança e conforto.',
      'Antes de clarear, a Dra. Kamille verifica se há cáries, restaurações antigas ou gengiva inflamada, que precisam ser tratadas primeiro. Vale lembrar que o clareamento atua no dente natural: restaurações, lentes em resina e próteses não mudam de cor, e isso é considerado no planejamento.',
    ],
    cuidadosTitulo: ['Cuidados durante e depois', 'do clareamento'],
    cuidados: [
      'Siga exatamente o tempo de uso do gel indicado pela dentista',
      'Evite café, chá, vinho, refrigerante escuro e açaí durante o tratamento',
      'Evite fumar, porque o cigarro mancha os dentes',
      'Use creme dental para sensibilidade, se a dentista indicar',
      'Mantenha a limpeza profissional em dia para conservar o resultado',
    ],
    faqExtra: [
      ['Quem não pode fazer clareamento dental?', 'Gestantes, lactantes e pessoas com cáries, gengiva inflamada ou sensibilidade não tratada geralmente precisam esperar ou tratar esses problemas primeiro. A avaliação define se o clareamento é indicado para você.'],
      ['Clareamento caseiro funciona?', 'Sim, quando é feito com moldeiras personalizadas, gel adequado e acompanhamento da dentista. Produtos vendidos sem orientação profissional não substituem esse acompanhamento.'],
    ],
  },

  'limpeza-dental': {
    sobreTitulo: ['Por que fazer', 'limpeza profissional?'],
    sobre: [
      'Mesmo com uma boa escovação, parte da placa bacteriana fica em áreas difíceis de alcançar e, com o tempo, endurece e vira tártaro. O tártaro não sai com a escova nem com o fio dental e só pode ser removido no consultório.',
      'Quando o tártaro se acumula, a gengiva tende a inflamar, sangrar e, sem tratamento, pode ocorrer perda de suporte dos dentes. A limpeza dental profissional, também chamada de profilaxia, remove esse acúmulo, faz o polimento dos dentes e é o momento de identificar cedo cáries e outros problemas.',
      'A consulta de limpeza também prepara a boca para tratamentos estéticos, como clareamento dental e lentes em resina, que dependem de uma gengiva saudável para ter um bom resultado.',
    ],
    cuidadosTitulo: ['Para manter os', 'dentes limpos'],
    cuidados: [
      'Escove os dentes pelo menos três vezes ao dia, com escova macia',
      'Use fio dental todos os dias, inclusive nos dentes de trás',
      'Troque a escova a cada três meses ou quando as cerdas abrirem',
      'Reduza o consumo de açúcar entre as refeições',
      'Volte para a limpeza no intervalo indicado pela dentista',
    ],
    faqExtra: [
      ['Qual a diferença entre limpeza e raspagem?', 'A limpeza remove placa, tártaro visível e manchas superficiais. Quando há tártaro abaixo da gengiva e inflamação mais avançada, pode ser necessária a raspagem, um tratamento mais profundo da gengiva, definido na avaliação.'],
      ['Gengiva sangrando é normal?', 'Não. Sangramento ao escovar ou passar o fio costuma indicar inflamação causada por placa e tártaro. A limpeza profissional e os cuidados em casa ajudam a resolver.'],
    ],
  },

  'tratamento-de-canal': {
    tituloPagina: 'Tratamento de canal (endodontia) em São Carlos',
    sobreTitulo: ['O que é o', 'tratamento de canal?'],
    sobre: [
      'Dentro de cada dente existe a polpa, um tecido com nervos e vasos sanguíneos. Quando uma cárie profunda, uma fratura ou uma pancada atingem a polpa, ela pode inflamar ou infeccionar, causando dor forte e, às vezes, inchaço.',
      'O tratamento de canal, chamado na odontologia de endodontia, remove esse tecido comprometido, limpa e desinfeta o interior do dente e o veda por dentro. Assim, a dor é controlada e o dente pode continuar na boca, cumprindo sua função na mastigação.',
      'Depois do canal, o dente precisa ser restaurado. Dependendo de quanto ele estava destruído, a restauração pode ser feita em resina ou exigir outro tipo de reconstrução, que a dentista indica ao final do tratamento.',
    ],
    cuidadosTitulo: ['Cuidados depois', 'do canal'],
    cuidados: [
      'Evite mastigar alimentos duros do lado tratado até a restauração final',
      'Um leve incômodo nos primeiros dias é esperado e costuma passar',
      'Tome apenas os medicamentos indicados pela dentista',
      'Não deixe de fazer a restauração definitiva no prazo orientado',
      'Mantenha escovação e fio dental normalmente',
    ],
    faqExtra: [
      ['Dente com canal escurece?', 'Pode escurecer com o tempo em alguns casos. Quando isso acontece, existem opções estéticas, como o clareamento interno ou a reconstrução com resina, avaliadas pela dentista.'],
      ['Dente com canal pode doer de novo?', 'Não é comum, mas pode acontecer se houver nova infecção ou fratura. Por isso, a restauração bem feita e as consultas de revisão são importantes.'],
    ],
  },

  'restauracao-dental': {
    tituloPagina: 'Restauração dental em resina em São Carlos',
    sobreTitulo: ['Restauração em resina', 'na cor do dente'],
    sobre: [
      'A restauração dental é o tratamento usado para recuperar um dente que perdeu parte da sua estrutura por cárie, fratura ou desgaste. Hoje, a maioria das restaurações é feita em resina composta, um material que reproduz a cor e o brilho do dente natural.',
      'Além de tratar cáries, a resina permite substituir restaurações antigas escuras (de amálgama) ou desgastadas por outras na cor do dente, e reconstruir pequenas partes de dentes lascados. Como a resina adere ao dente, é possível preservar mais estrutura saudável.',
      'Cáries pequenas costumam não doer. Por isso, as consultas de rotina e a limpeza profissional são o momento ideal para identificar o problema cedo, quando a restauração é mais simples.',
    ],
    cuidadosTitulo: ['Para a restauração', 'durar mais'],
    cuidados: [
      'Escove e use fio dental todos os dias, inclusive na região restaurada',
      'Evite morder objetos duros e abrir embalagens com os dentes',
      'Modere alimentos e bebidas que mancham',
      'Faça revisões periódicas para conferir as bordas da restauração',
    ],
    faqExtra: [
      ['Quanto tempo dura uma restauração em resina?', 'Depende do tamanho da restauração, da força da mordida e dos cuidados diários. Com boa higiene e revisões periódicas, ela pode durar bastante tempo.'],
      ['Vale a pena trocar restaurações escuras por resina?', 'Muitas vezes, sim, principalmente quando a restauração antiga está desgastada ou com infiltração. A troca também melhora a estética. A dentista avalia se é indicada no seu caso.'],
    ],
  },

  'cirurgia-oral': {
    tituloPagina: 'Cirurgia oral e extração de siso em São Carlos',
    descricao: 'Cirurgia oral em São Carlos, como extração de dentes e de siso, com planejamento e segurança. Dra. Kamille Gallego Vieira, Medical Center. Agende sua avaliação pelo WhatsApp.',
    sobreTitulo: ['Extração de dente', 'e de siso'],
    sobre: [
      'A cirurgia oral reúne procedimentos como a extração de dentes que não podem mais ser tratados e a remoção dos dentes do siso, os terceiros molares. Ela é indicada somente depois de uma avaliação clínica e, quando necessário, de exames de imagem.',
      'Os dentes do siso nem sempre precisam ser removidos. A extração costuma ser indicada quando eles nascem tortos, ficam parcialmente cobertos pela gengiva, causam dor e inflamação repetidas ou atrapalham a higiene dos dentes vizinhos. Cada caso é avaliado individualmente.',
      'O procedimento é feito com anestesia local. Ao final, você recebe orientações por escrito sobre alimentação, higiene e medicamentos, e a Dra. Kamille acompanha a recuperação.',
    ],
    cuidadosTitulo: ['Cuidados depois', 'da extração'],
    cuidados: [
      'Nas primeiras 24 horas, evite bochechar e cuspir com força',
      'Prefira alimentos frios ou mornos, pastosos e macios nos primeiros dias',
      'Evite exercícios físicos intensos e exposição ao sol, conforme orientação',
      'Não fume e não use canudo nos primeiros dias',
      'Use apenas os medicamentos indicados pela dentista',
      'Se houver sangramento que não para ou dor que aumenta, entre em contato',
    ],
    faqExtra: [
      ['Extração de siso dói?', 'O procedimento é feito com anestesia, então não deve doer durante a cirurgia. Nos dias seguintes, é comum algum desconforto e inchaço, controlados com as orientações e medicamentos indicados.'],
      ['Quanto tempo leva a recuperação da extração de siso?', 'Varia conforme a posição do dente e o organismo de cada pessoa. Em geral, o desconforto maior acontece nos primeiros dias. Seguir as orientações ajuda na recuperação.'],
    ],
  },
};
