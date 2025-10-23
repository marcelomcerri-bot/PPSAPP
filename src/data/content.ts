import { BookCopy, Scale, Users, BarChart3, Network, HeartPulse, Milestone, ShieldAlert, Stethoscope, Target, GitBranch, DoorOpen, Baby, Activity, Siren, Heart, BookOpen, GitMerge, Recycle, MessageSquareQuote, Search, Handshake, Layers, ArrowRightLeft, Gavel, TrendingDown, Wrench, ListChecks, Database, Focus, ClipboardList, Puzzle, Hospital, ShieldCheck, History, Mic, Landmark, HeartHandshake, TrendingUp, Accessibility, BookCheck } from 'lucide-react';

export const allPolicies = [
  {
    id: 'estatuto-do-idoso',
    path: '/estatuto-do-idoso',
    title: 'Estatuto do Idoso',
    content: {
      title: "Estatuto do Idoso e Políticas Públicas de Atenção",
      description: "Este guia detalha a legislação fundamental que regulamenta os direitos e a proteção da pessoa idosa no Brasil e sua relação com as políticas de saúde.",
      summary: [
        { title: "Contexto Histórico e Legal", href: "#contexto" },
        { title: "O Estatuto do Idoso", href: "#estatuto" },
        { title: "Corresponsabilização", href: "#corresponsabilizacao" },
        { title: "O Cenário Nacional", href: "#cenario" },
        { title: "Relação com Outras Políticas", href: "#intersetorialidade" },
        { title: "Acesso e Integralidade", href: "#acesso" },
        { title: "Marcos Legais Anteriores", href: "#marcos" },
        { title: "Medidas de Proteção", href: "#protecao" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "contexto", icon: BookCopy, title: "1. Contexto Histórico e Legal: Uma Construção Recente", content: ["É fundamental compreender que as políticas públicas para a pessoa idosa no Brasil são uma área de intervenção relativamente nova, o que exige preparação contínua de profissionais e da sociedade.", "Os marcos legais mais importantes são recentes:"], points: ["<strong>Política Nacional do Idoso (PNI):</strong> Criada em 1994.", "<strong>Estatuto do Idoso:</strong> A legislação mais abrangente, promulgada apenas em 2003."] },
        { id: "estatuto", icon: Scale, title: "2. O Estatuto do Idoso (Lei 10.741/2003)", content: ["O Estatuto do Idoso (Lei Federal nº 10.741, de 1º de outubro de 2003) é o principal instrumento legal que regulamenta e garante os direitos das pessoas com 60 anos ou mais.", "Sua função é ser a ferramenta mais potente para proteger e efetivar os direitos da população idosa, consolidando em seus 118 artigos diversos conteúdos que já haviam sido discutidos anteriormente."] },
        { id: "corresponsabilizacao", icon: Users, title: "3. Corresponsabilização: Obrigações Compartilhadas", content: ["O Artigo 3º do Estatuto introduz um conceito fundamental: a corresponsabilização. Ele estabelece que a obrigação de proteger e garantir a efetivação de direitos essenciais (como vida, saúde, educação e alimentação) é compartilhada entre três pilares:"], pillars: [{ name: "A Família", description: "O primeiro núcleo de amparo e cuidado." }, { name: "A Comunidade e a Sociedade", description: "Responsáveis por integrar e garantir a convivência social." }, { name: "O Estado", description: "Garantidor das políticas públicas e da estrutura legal de proteção." },], footer: "Essa visão, que assegura a convivência familiar e comunitária, tem sua base no Artigo 230 da Constituição Federal de 1988, a primeira a citar expressamente o dever de amparar as pessoas idosas, defender sua dignidade e garantir seu direito à vida." },
        { id: "cenario", icon: BarChart3, title: "4. O Cenário Nacional: Transição Demográfica e Epidemiológica", content: ["O debate sobre a legislação do idoso é cada vez mais urgente devido à rápida transição demográfica e epidemiológica que o Brasil atravessa.", "A pirâmide etária do país está se transformando, com uma base mais estreita e um topo mais largo. Isso significa que o Brasil é, e será cada vez mais, um país com uma população idosa expressiva.", "Diante dessa realidade, é crucial que a sociedade, as políticas públicas e a legislação de garantia de direitos estejam alinhadas para responder aos desafios e oportunidades do envelhecimento populacional."] },
        { id: "intersetorialidade", icon: Network, title: "5. Relação com Outras Políticas: Transversalidade e Intersetorialidade", content: ["O Estatuto do Idoso não é um documento isolado; ele dialoga com outras políticas e leis, reforçando a necessidade de ações integradas. O Artigo 15 destaca a importância da intersetorialidade, pois a promoção da saúde do idoso depende de uma abordagem ampla, que transcende o setor da saúde e envolve outras áreas do governo para garantir um cuidado completo."] },
        { id: "acesso", icon: HeartPulse, title: "6. Acesso e Integralidade do Cuidado à Saúde (Artigo 15)", content: ["O Artigo 15 assegura a atenção integral à saúde do idoso por meio do SUS, alinhando-se aos seus princípios fundamentais: Universalidade, Integralidade e Equidade.", "Essa atenção integral abrange prevenção, promoção, proteção e recuperação da saúde. O Estatuto também garante direitos importantes durante a assistência, como o direito a um acompanhante em tempo integral durante internações (em consonância com a Política Nacional de Humanização - PNH) e o direito do idoso lúcido de optar pelo tratamento que lhe for mais favorável."], },
        { id: "marcos", icon: Milestone, title: "7. Marcos Legais Anteriores: PNI (1994) e PNSPPI (1999)", content: ["O Estatuto de 2003 potencializa o que foi construído anteriormente:"], points: ["<strong>Política Nacional do Idoso (PNI - Lei 8.842/94):</strong> Focou na descentralização das ações, envolvendo estados e municípios, em um contexto de fortalecimento da gestão local e do Programa de Saúde da Família (PSF).", "<strong>Política Nacional de Saúde da Pessoa Idosa (PNSPPI - 1999):</strong> Lançada pelo Ministério da Saúde, estabeleceu diretrizes transversais para todos os programas de saúde voltados ao envelhecimento, buscando garantir a atenção integral."] },
        { id: "protecao", icon: ShieldAlert, title: "8. Medidas de Proteção e Sanções por Violência", content: ["O Estatuto não apenas protege, mas também estabelece deveres e sanções para a violação de direitos (Artigos 96 a 106).", "Um dos mecanismos mais importantes é a notificação compulsória para casos de suspeita ou confirmação de violência contra idosos. Serviços de saúde, públicos e privados, são legalmente obrigados a notificar a Autoridade Sanitária. O Estatuto prevê sanções para diversos tipos de violência, como financeira, psicológica, medicamentosa, abandono e outras."] },
        { id: "enfermagem", icon: Stethoscope, title: "9. Implicações para a Enfermagem", content: ["O enfermeiro é um ator central na aplicação do Estatuto do Idoso. Sua atuação vai além do cuidado clínico, abrangendo a defesa de direitos e a promoção de um envelhecimento digno."], points: ["<strong>Avaliação Abrangente:</strong> Realizar a avaliação multidimensional da pessoa idosa para identificar vulnerabilidades, riscos de violência, e necessidades de cuidado.", "<strong>Notificação e Proteção:</strong> Atuar como agente ativo na notificação compulsória de casos de violência (suspeitos ou confirmados), protegendo o idoso e acionando a rede de apoio.", "<strong>Educação em Saúde:</strong> Orientar o idoso e sua família sobre seus direitos, incluindo o direito à autonomia nas decisões de tratamento e o direito a acompanhante.", "<strong>Articulação do Cuidado:</strong> Coordenar o cuidado na rede de atenção, garantindo a continuidade do tratamento e o acesso a diferentes serviços, conforme preconiza a integralidade."] }
      ],
      summaryTable: [
        { topic: "Estatuto do Idoso", concept: "Lei que consolida e regulamenta direitos de cidadãos com 60 anos ou mais.", keywords: "Lei 10.741/2003, 118 artigos, Documento transversal." },
        { topic: "Corresponsabilização", concept: "Obrigação compartilhada de proteção e amparo.", keywords: "Família, Sociedade, Comunidade e Estado." },
        { topic: "Direito à Saúde (Art. 15)", concept: "Atenção Integral e universal via SUS.", keywords: "Integralidade, Universalidade, Equidade." },
        { topic: "Rede de Políticas", concept: "Necessidade de diálogo e ações conjuntas.", keywords: "Transversalidade, Intersetorialidade." },
        { topic: "PNI (1994)", concept: "Política que marcou a pauta do idoso e focou na gestão.", keywords: "Lei 8.842/94, Descentralização das ações." },
        { topic: "PNSPPI (1999)", concept: "Política específica de saúde do Ministério da Saúde.", keywords: "Diretrizes essenciais para programas de saúde." },
        { topic: "Proteção e Sanções", concept: "Regulamenta punições para a violação de direitos.", keywords: "Notificação Compulsória da violência." },
        { topic: "Direito do Usuário", concept: "O idoso tem autonomia e direito a acompanhante.", keywords: "Direito de optar por tratamento, Direito a acompanhante." },
      ],
      reviewQuestions: [
        { question: "1. De acordo com o conceito de corresponsabilização (Art. 3º do Estatuto), a obrigação de proteger o idoso é compartilhada por quais entes?", options: [{ text: "Apenas a Família e o Estado.", isCorrect: false }, { text: "A Família, a Comunidade, a Sociedade e o Estado.", isCorrect: true }, { text: "Apenas o Estado, através do SUS.", isCorrect: false }, { text: "A Comunidade e organizações não governamentais.", isCorrect: false },], explanation: "A resposta correta é a que inclui todos os quatro entes: a família, a comunidade, a sociedade e o Estado. O Estatuto e a Constituição Federal estabelecem uma responsabilidade compartilhada para garantir a proteção e o bem-estar da pessoa idosa." },
        { question: "2. A exigência de ações intersetoriais na saúde do idoso se justifica porque:", options: [{ text: "É uma forma de reduzir os custos do setor saúde.", isCorrect: false }, { text: "A saúde do idoso depende apenas de bons hospitais.", isCorrect: false }, { text: "O conceito ampliado de saúde reconhece que a qualidade de vida depende de múltiplos fatores, como moradia, assistência social e educação.", isCorrect: true }, { text: "Facilita a gestão centralizada das políticas no governo federal.", isCorrect: false },], explanation: "A intersetorialidade é fundamental devido ao conceito ampliado de saúde. A saúde de uma pessoa, especialmente a idosa, é influenciada por diversos determinantes sociais, e não apenas por fatores clínicos. Por isso, é necessária a articulação entre diferentes setores." },
        { question: "3. Um serviço de saúde (público ou privado) que suspeita de um caso de violência contra um idoso tem qual obrigação legal?", options: [{ text: "Apenas orientar a família, pois é um assunto privado.", isCorrect: false }, { text: "Realizar a notificação compulsória do caso à Autoridade Sanitária e comunicar os órgãos competentes.", isCorrect: true }, { text: "Aguardar a confirmação da violência para tomar alguma medida.", isCorrect: false }, { text: "Transferir o idoso para um hospital público imediatamente.", isCorrect: false },], explanation: "A obrigação legal, conforme o Estatuto do Idoso, é a notificação compulsória. Isso se aplica tanto a casos suspeitos quanto confirmados, e é um dever de todos os serviços de saúde, sejam eles públicos ou privados." },
        { question: "4. Qual a ordem cronológica correta dos seguintes marcos legais?", options: [{ text: "Estatuto do Idoso (2003), PNI (1994), PNSPPI (1999).", isCorrect: false }, { text: "PNI (1994), PNSPPI (1999), Estatuto do Idoso (2003).", isCorrect: true }, { text: "PNSPPI (1999), Estatuto do Idoso (2003), PNI (1994).", isCorrect: false }, { text: "PNI (1994), Estatuto do Idoso (2003), PNSPPI (1999).", isCorrect: false },], explanation: "A sequência correta é: 1º a Política Nacional do Idoso (PNI) em 1994, seguida pela Política Nacional de Saúde da Pessoa Idosa (PNSPPI) em 1999, e por fim o Estatuto do Idoso, que é o mais recente, de 2003." },
        { question: "5. Um idoso lúcido está internado. Segundo o Estatuto e a PNH, qual direito lhe é garantido em relação ao seu tratamento?", options: [{ text: "O médico tem a decisão final sobre o tratamento, independentemente da vontade do idoso.", isCorrect: false }, { text: "A família pode decidir o tratamento, mesmo contra a vontade do idoso.", isCorrect: false }, { text: "O idoso tem o direito de optar pelo tratamento que lhe for mais favorável.", isCorrect: true }, { text: "O direito de escolha só é válido se o idoso tiver um plano de saúde privado.", isCorrect: false },], explanation: "O Estatuto do Idoso é claro ao garantir a autonomia da pessoa idosa. Se ela estiver no pleno domínio de suas faculdades mentais, tem o direito de optar pelo tratamento de saúde que julgar mais favorável, reforçando sua dignidade e poder de decisão." }
      ]
    }
  },
  {
    id: 'pnaish',
    path: '/pnaish',
    title: 'PNAISH',
    content: {
      title: "Política Nacional de Atenção Integral à Saúde do Homem (PNAISH)",
      description: "Um guia sobre a política que visa tirar o homem da invisibilidade nos serviços de saúde, promovendo acesso e cuidado integral.",
      summary: [
        { title: "Contexto e Origem", href: "#contexto" },
        { title: "Objetivo e Instrumentalização", href: "#objetivo" },
        { title: "Foco da Política", href: "#foco" },
        { title: "Eixo 1: Acesso e Acolhimento", href: "#eixo1" },
        { title: "Eixo 2: Paternidade e Cuidado", href: "#eixo2" },
        { title: "Eixo 3: Doenças Prevalentes", href: "#eixo3" },
        { title: "Eixo 4: Violência e Acidentes", href: "#eixo4" },
        { title: "Eixo 5: Saúde Sexual", href: "#eixo5" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "contexto", icon: BookCopy, title: "1. Contexto e Origem da PNAISH", content: ["Lançada oficialmente em 2009, a PNAISH foi o resultado de quase dois anos de discussões envolvendo diversos segmentos do governo e o controle social.", "Seu propósito é atender às demandas específicas da população masculina, tirando o homem da invisibilidade nos serviços de saúde."] },
        { id: "objetivo", icon: Target, title: "2. Objetivo e Instrumentalização Profissional", content: ["O principal objetivo da PNAISH é instrumentalizar os profissionais de saúde 'da ponta' para que estejam preparados para lidar com as temáticas da saúde do homem.", "Isso visa alinhar as práticas diárias com os eixos da política, melhorando a ambiência do serviço de saúde para que o homem se reconheça como um sujeito do cuidado."] },
        { id: "foco", icon: GitBranch, title: "3. O Foco da Política: Acesso, Acolhimento e Descentralização", content: ["A política se sustenta em três pilares para garantir o atendimento às demandas masculinas:"], points: ["<strong>Acesso e Acolhimento:</strong> Pensar em como o homem pode acessar o serviço e como deve ser recebido.", "<strong>Descentralização da Assistência:</strong> Distribuir as ações de saúde por toda a rede do SUS, em diferentes níveis de atenção."] },
        { id: "eixo1", icon: DoorOpen, title: "4.1. Eixo: Acesso e Acolhimento", content: ["Este eixo busca superar as barreiras que impedem o homem de procurar os serviços de saúde.", "Uma estratégia prática é a oferta de horários ampliados, reconhecendo que a jornada de trabalho masculina muitas vezes coincide com o horário comercial das unidades de saúde."] },
        { id: "eixo2", icon: Baby, title: "4.2. Eixo: Paternidade e Cuidado", content: ["Focado na dimensão social e familiar, este eixo promove o vínculo do pai com a parceira e o filho.", "A principal estratégia é o <strong>pré-natal do parceiro</strong>, uma oportunidade para cuidar da saúde do homem (rastreando ISTs como a sífilis) e fortalecer os laços familiares."] },
        { id: "eixo3", icon: Activity, title: "4.3. Eixo: Doenças Prevalentes", content: ["Aborda a prevenção e o manejo das principais condições que afetam a população masculina, com foco em doenças crônicas.", "Articula-se com outras áreas do Ministério da Saúde para ações de redução de danos e promoção da qualidade de vida, incluindo temas como obesidade e alimentação saudável."] },
        { id: "eixo4", icon: Siren, title: "4.4. Eixo: Violência e Acidentes", content: ["Trata das causas externas que comprometem a saúde masculina. Foca na prevenção de suicídio, violência doméstica e violência contra grupos vulneráveis (como a população LGBT).", "Busca repensar os modelos de masculinidade para modificar comportamentos de risco e reduzir acidentes."] },
        { id: "eixo5", icon: Heart, title: "4.5. Eixo: Saúde Sexual e Saúde Reprodutiva", content: ["Abrange os direitos sexuais e reprodutivos sob uma perspectiva de gênero.", "Aborda condições como disfunções eréteis e diversos tipos de câncer, com destaque para o câncer de pênis, que possui prevalência notável na população masculina."] },
        { id: "enfermagem", icon: Stethoscope, title: "6. Implicações para a Enfermagem", content: ["A enfermagem tem um papel estratégico para superar as barreiras culturais que afastam os homens dos serviços de saúde e para implementar os eixos da PNAISH."], points: ["<strong>Criação de Vínculo:</strong> Utilizar o acolhimento para criar um ambiente de confiança, onde o homem se sinta à vontade para expor suas necessidades de saúde.", "<strong>Oportunidades de Cuidado:</strong> Aproveitar momentos como o pré-natal do parceiro ou o acompanhamento de um filho para abordar a saúde do homem, oferecendo exames e orientações.", "<strong>Educação e Prevenção:</strong> Conduzir ações de educação em saúde sobre doenças prevalentes, saúde sexual, prevenção de acidentes e a importância da saúde mental, desmistificando tabus.", "<strong>Abordagem Inclusiva:</strong> Promover um cuidado livre de preconceitos, que respeite as diversas masculinidades e acolha todos os homens, incluindo a população LGBT+."] }
      ],
      summaryTable: [
        { topic: "Origem da PNAISH", concept: "Criada em 2009 após amplo debate com governo e controle social.", keywords: "Diretrizes e Princípios, 2009." },
        { topic: "Objetivo Geral", concept: "Instrumentalizar profissionais da ponta para alinhar a prática à política e tirar o homem da invisibilidade.", keywords: "Instrumentalizar a ponta, Sujeito do cuidado." },
        { topic: "Pilares da Assistência", concept: "Foco em garantir o acesso e a distribuição de serviços na rede SUS.", keywords: "Acesso e Acolhimento, Descentralização." },
        { topic: "Eixo 1: Acesso", concept: "Melhorar o recebimento e acesso aos serviços.", keywords: "Horário ampliado do serviço." },
        { topic: "Eixo 2: Paternidade", concept: "Fortalecer o vínculo familiar.", keywords: "Pré-natal do parceiro, Sífilis, Vínculo familiar." },
        { topic: "Eixo 3: Doenças", concept: "Foco em doenças crônicas e qualidade de vida.", keywords: "Doenças crônicas, Redução de danos, Obesidade." },
        { topic: "Eixo 4: Violência", concept: "Prevenção de causas externas e violências.", keywords: "Suicídio, Repensar masculinidades, Acidentes." },
        { topic: "Eixo 5: Saúde Sexual", concept: "Abordagem de direitos e condições específicas.", keywords: "Direitos sexuais/reprodutivos, Câncer de pênis." },
      ],
      reviewQuestions: [
        { question: "1. 'Tirar o homem da invisibilidade' é um objetivo central da PNAISH. No contexto da saúde pública, isso significa:", options: [{ text: "Aumentar o número de hospitais exclusivos para homens.", isCorrect: false }, { text: "Fazer com que o homem se reconheça como sujeito do cuidado e busque ativamente os serviços de saúde, melhorando a ambiência local.", isCorrect: true }, { text: "Obrigar os homens a realizarem um check-up anual.", isCorrect: false }, { text: "Focar o atendimento apenas em doenças de alta mortalidade masculina.", isCorrect: false },], explanation: "A 'invisibilidade' refere-se ao fato de que, culturalmente, os homens procuram menos os serviços de saúde preventivos. A PNAISH busca mudar essa realidade, fazendo com que o ambiente de saúde seja acolhedor e que o homem se veja como parte do processo de cuidado." },
        { question: "2. Qual é a principal estratégia do eixo 'Paternidade e Cuidado' e como ela promove um cuidado duplo?", options: [{ text: "A campanha de vacinação infantil, que exige a presença do pai.", isCorrect: false }, { text: "Grupos de apoio para pais de primeira viagem, com foco em saúde mental.", isCorrect: false }, { text: "O pré-natal do parceiro, que fortalece o vínculo familiar e, ao mesmo tempo, permite cuidar da saúde do homem (ex: rastreio de sífilis).", isCorrect: true }, { text: "A distribuição de materiais educativos sobre planejamento familiar.", isCorrect: false },], explanation: "O pré-natal do parceiro é a estratégia central. Ele tem um duplo benefício: aproxima o homem do ciclo gestacional, fortalecendo o vínculo, e cria uma oportunidade para que ele também receba cuidados, como exames e orientações de saúde." },
        { question: "3. O eixo 'Violência e Acidentes' propõe 'repensar as masculinidades'. Como isso se conecta à prevenção da violência contra grupos LGBT?", options: [{ text: "Criando serviços de saúde exclusivos para o público LGBT, separados dos demais.", isCorrect: false }, { text: "Reconhecendo que modelos rígidos de masculinidade podem gerar violência (como homofobia e transfobia) e que um serviço de saúde integral deve ser inclusivo e combater esses padrões.", isCorrect: true }, { text: "Focando a prevenção de violência apenas em acidentes de trânsito e trabalho.", isCorrect: false }, { text: "Ignorando a questão da violência e focando apenas na saúde mental dos homens.", isCorrect: false },], explanation: "Repensar as masculinidades significa questionar os padrões culturais que associam o 'ser homem' a comportamentos de risco ou violentos. Ao incluir a violência contra grupos LGBT, a PNAISH reconhece que a homofobia e a transfobia são produtos dessa cultura e que a saúde integral deve promover o respeito e a segurança para todos." },
        { question: "4. O eixo 'Acesso e Acolhimento' propõe o horário ampliado dos serviços. Qual barreira específica essa medida visa superar?", options: [{ text: "A falta de interesse dos homens em cuidar da saúde.", isCorrect: false }, { text: "O alto custo dos exames e consultas.", isCorrect: false }, { text: "A incompatibilidade entre o horário de funcionamento dos serviços de saúde e a jornada de trabalho da maioria dos homens.", isCorrect: true }, { text: "A preferência dos homens por atendimento em hospitais de emergência.", isCorrect: false },], explanation: "A jornada de trabalho é uma das principais barreiras que impedem os homens de acessar a atenção primária. O horário ampliado é uma estratégia pragmática para remover esse obstáculo, facilitando o acesso ao cuidado preventivo." }
      ]
    }
  },
  {
    id: 'pnh',
    path: '/pnh',
    title: 'PNH',
    content: {
      title: "Política Nacional de Humanização (PNH) e Acolhimento",
      description: "Um guia para desmistificar o conceito de humanização e entender sua aplicação prática na atenção e gestão do SUS.",
      summary: [
        { title: "Contextualização e Fundamentos", href: "#contexto" },
        { title: "O Foco Duplo: Atenção e Gestão", href: "#foco" },
        { title: "Sustentabilidade e Método", href: "#metodo" },
        { title: "O Conceito de Humanização", href: "#conceito" },
        { title: "Humanização como Análise", href: "#analise" },
        { title: "Acolhimento como Diretriz", href: "#acolhimento" },
        { title: "As Três Dimensões", href: "#dimensoes" },
        { title: "Acolhimento vs. Acesso", href: "#acesso" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "contexto", icon: BookOpen, title: "1. Contextualização e Fundamentos da PNH", content: ["A Política Nacional de Humanização (PNH), ou HumanizaSUS, parte do princípio do 'SUS que dá certo', reconhecendo e valorizando as diversas experiências de cuidado já existentes no Brasil.", "Sua abordagem leva em conta a heterogeneidade do país, exigindo delicadeza em sua implementação."] },
        { id: "foco", icon: GitMerge, title: "2. O Foco Duplo da PNH: Atenção e Gestão", content: ["Um ponto central da PNH é sua atuação em duas frentes que tradicionalmente eram dissociadas: a <strong>Atenção</strong> e a <strong>Gestão</strong>.", "A política visa alterar tanto os modos de prestar cuidado quanto os processos de gerenciamento no SUS, enfrentando os conflitos e lacunas dos serviços."] },
        { id: "metodo", icon: Recycle, title: "3. A Sustentabilidade e o Método da PNH: Política de Relações", content: ["A PNH não possui um decreto que a institua formalmente. Sua sustentabilidade vem das <strong>relações produtivas</strong> entre usuários, trabalhadores e gestores.", "Ela se baseia no princípio da <strong>transversalidade</strong>, que busca aumentar o grau de comunicação entre esses três atores, conectando-os para que não se fechem em si mesmos."] },
        { id: "conceito", icon: MessageSquareQuote, title: "4. O Conceito de Humanização na PNH: Uma Desmistificação", content: ["A PNH não busca 'humanizar o homem', pois parte do princípio de que ele já é humano. O foco é <strong>humanizar as relações</strong> de atenção e gestão e os processos de trabalho.", "Um serviço não 'tem ou não tem' humanização; ele está constantemente em um processo de humanizar suas relações. Negar isso é se desresponsabilizar do cuidado."] },
        { id: "analise", icon: Search, title: "5. Humanização como Análise e Responsabilidade", content: ["A humanização é tangível e pode ser atestada pelos próprios sujeitos envolvidos. O primeiro passo para um trabalho ser considerado humanizado é que o serviço <strong>se coloque em análise</strong>, repensando seus processos.", "Quando um profissional escuta uma queixa, ele se torna corresponsável por ela, devendo analisar sua dimensão de responsabilidade sobre o que foi dito."] },
        { id: "acolhimento", icon: Handshake, title: "6. Acolhimento como Diretriz: O Sentido na PNH", content: ["Na PNH, acolhimento tem o sentido de 'estar com', e não apenas de 'abraçar'. Acolher não significa dizer 'sim' para tudo.", "A diretriz do acolhimento precisa de limites para organizar os fluxos, mas busca tensionar os modelos tradicionais de triagem, que se preocupam apenas com sintomas objetivos."] },
        { id: "dimensoes", icon: Layers, title: "7. As Três Dimensões do Acolhimento: Política, Ética e Estética", content: ["O acolhimento na PNH é compreendido em três dimensões interligadas:"], points: ["<strong>Política:</strong> Compromisso com o coletivo, exigindo articulação em rede e interinstitucional.", "<strong>Ética:</strong> Pautada no cuidado e na permissão para escutar a diferença.", "<strong>Estética:</strong> Valorização da criatividade e da invenção de novas formas de cuidado, estimulando o trabalho interprofissional."] },
        { id: "acesso", icon: ArrowRightLeft, title: "8. Acolhimento vs. Acesso: Uma Diferenciação Crítica", content: ["A PNH diferencia acolhimento de acesso. Ser acolhido na porta da unidade não garante ter <strong>acesso à assistência qualificada</strong>.", "O usuário pode entrar, mas não receber uma escuta adequada ou não ter garantia de continuidade do cuidado. A falta de acesso qualificado e de referência leva muitos a procurarem diretamente os hospitais, aumentando o distanciamento da atenção primária."] },
        { id: "enfermagem", icon: Stethoscope, title: "9. Implicações para a Enfermagem", content: ["Como protagonista do cuidado, a enfermagem é fundamental para vivenciar e disseminar os princípios da PNH no dia a dia dos serviços de saúde."], points: ["<strong>Prática do Acolhimento:</strong> Implementar o acolhimento com escuta qualificada, indo além da triagem e compreendendo as necessidades do usuário em sua totalidade.", "<strong>Cogestão e Ambiência:</strong> Participar ativamente de espaços de cogestão, como reuniões de equipe e conselhos locais, para melhorar os processos de trabalho e a ambiência do serviço.", "<strong>Defesa dos Direitos do Usuário:</strong> Atuar como um defensor dos direitos dos usuários, garantindo, por exemplo, o direito ao acompanhante, à informação e à participação nas decisões de cuidado.", "<strong>Trabalho em Equipe:</strong> Fomentar a comunicação e a colaboração entre os membros da equipe (transversalidade), valorizando os diferentes saberes para construir um cuidado mais integral e resolutivo."] }
      ],
      summaryTable: [
        { topic: "PNH - Fundamento", concept: "Alterar modos de atenção e processos de gestão.", keywords: "Atenção e Gestão, SUS que dá certo." },
        { topic: "Sustentabilidade", concept: "Sustenta-se nas relações entre os atores, não por lei.", keywords: "Política de Relações, Sem decreto." },
        { topic: "Princípio Básico", concept: "Aumentar o grau de comunicação entre os atores.", keywords: "Transversalidade." },
        { topic: "Conceito de Humanização", concept: "O foco é humanizar as relações e os processos de trabalho.", keywords: "Humanizar as relações, Serviço se põe em análise." },
        { topic: "Acolhimento (Diretriz)", concept: "Visão de 'estar com' e de contenção/delineamento.", keywords: "Estar com, Não é dizer 'sim' para tudo." },
        { topic: "Dimensões do Acolhimento", concept: "O acolhimento é um ato complexo com três eixos.", keywords: "Política (Rede), Ética (Escuta), Estética (Invenção)." },
        { topic: "Acolhimento vs. Acesso", concept: "Receber no serviço é diferente de ter assistência qualificada.", keywords: "Acesso qualificado, Continuidade do cuidado." },
      ],
      reviewQuestions: [
        { question: "1. Qual é o foco duplo da PNH, considerado central para sua função?", options: [{ text: "Usuários e Trabalhadores.", isCorrect: false }, { text: "Atenção e Gestão.", isCorrect: true }, { text: "Prevenção e Tratamento.", isCorrect: false }, { text: "Hospitais e Unidades Básicas.", isCorrect: false },], explanation: "O foco duplo na Atenção e na Gestão é central na PNH. A política busca humanizar tanto a forma como o cuidado é prestado (atenção) quanto a maneira como os serviços são organizados e gerenciados (gestão)." },
        { question: "2. A PNH se sustenta sem um decreto formal. Como ela consegue essa sustentabilidade?", options: [{ text: "Através de financiamento internacional.", isCorrect: false }, { text: "Por meio das relações produtivas e do diálogo constante entre usuários, trabalhadores e gestores.", isCorrect: true }, { text: "Sendo obrigatória em todos os concursos públicos para a saúde.", isCorrect: false }, { text: "Apenas por ser uma política antiga e já consolidada.", isCorrect: false },], explanation: "A sustentabilidade da PNH vem de sua natureza como uma 'política de relações'. Ela se fortalece na prática, nos encontros e na comunicação (transversalidade) entre os diferentes atores do SUS, e não por uma imposição legal." },
        { question: "3. Um profissional aplica a dimensão 'Estética' do acolhimento quando:", options: [{ text: "Segue estritamente um protocolo, sem desvios.", isCorrect: false }, { text: "Decora a sala de espera com quadros e plantas.", isCorrect: false }, { text: "Diante de um caso complexo, articula com outros profissionais e inventa uma nova forma de cuidado, indo além do seu núcleo de saber.", isCorrect: true }, { text: "Apenas escuta a queixa do usuário sem oferecer uma solução.", isCorrect: false },], explanation: "A dimensão Estética é a valorização da criatividade no cuidado. Ela se manifesta quando o profissional, em vez de se limitar ao seu conhecimento técnico, inova e colabora com outros para construir uma solução adequada à singularidade do caso." },
        { question: "4. Qual a principal diferença entre 'Acolhimento' e 'Acesso' segundo a PNH?", options: [{ text: "Não há diferença, os termos são sinônimos.", isCorrect: false }, { text: "Acolhimento é ser bem recebido na entrada, enquanto Acesso é ter a garantia de um cuidado qualificado e contínuo.", isCorrect: true }, { text: "Acolhimento é para a atenção primária e Acesso é para hospitais.", isCorrect: false }, { text: "Acolhimento é um sentimento, enquanto Acesso é um direito legal.", isCorrect: false },], explanation: "A PNH faz uma distinção crucial: Acolhimento é a postura de receber e escutar, mas Acesso é garantir que essa escuta se transforme em uma assistência resolutiva, com continuidade e referência, o que é um desafio maior." },
        { question: "5. Segundo a PNH, o primeiro passo para um serviço ser considerado humanizado é:", options: [{ text: "Receber um selo de qualidade do Ministério da Saúde.", isCorrect: false }, { text: "Contratar mais profissionais 'humanos'.", isCorrect: false }, { text: "Que o próprio serviço se coloque em análise e repense seus processos de trabalho.", isCorrect: true }, { text: "Oferecer café e assentos confortáveis na recepção.", isCorrect: false },], explanation: "A humanização na PNH não é um atributo fixo, mas um processo. O ponto de partida é a autoanálise: um serviço que se questiona, que reflete sobre suas práticas e que busca melhorar suas relações está no caminho da humanização." }
      ]
    }
  },
  {
    id: 'pnps',
    path: '/pnps',
    title: 'PNPS',
    content: {
      title: "Política Nacional de Promoção da Saúde (PNPS)",
      description: "Uma política transversal focada em gerar qualidade de vida e promover a Equidade por meio de ações que antecedem o adoecimento.",
      summary: [
        { title: "Base Legal e Conceito", href: "#base" },
        { title: "Intersetorialidade", href: "#intersetorialidade" },
        { title: "Objetivo Geral: Foco na Equidade", href: "#objetivo" },
        { title: "Diferença: Equidade vs. Igualdade", href: "#equidade" },
        { title: "Componentes da PNPS", href: "#componentes" },
        { title: "PNPS e a Rede de Atenção", href: "#ras" },
        { title: "PNPS e a Seguridade Social", href: "#seguridade" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "base", icon: Gavel, title: "1. Base Legal e Conceito Ampliado de Saúde", content: ["A PNPS (Portaria de Consolidação n° 2/2017) é uma política transversal que visa gerar qualidade de vida.", "Ela se baseia no <strong>Conceito Ampliado de Saúde</strong>, entendendo que saúde não é apenas a ausência de doença, mas um conjunto de estratégias para produzir bem-estar, atuando sobre determinantes como moradia, lazer e educação, antes que o adoecimento se instale."] },
        { id: "intersetorialidade", icon: Network, title: "2. Intersetorialidade, Intrassetorialidade e Transversalidade", content: ["A PNPS é marcadamente intersetorial, exigindo articulação entre a Saúde e outros setores (Educação, Assistência Social).", "Também requer <strong>intrassetorialidade</strong> (articulação dentro do próprio setor saúde, como entre Atenção Básica e Urgência). Por ser transversal, ela perpassa todas as redes e políticas do SUS."] },
        { id: "objetivo", icon: Target, title: "3. O Objetivo Geral da PNPS: Foco na Equidade", content: ["O objetivo geral é <strong>promover a Equidade</strong> e a melhoria das condições e modos de viver, ampliando a potencialidade da saúde individual e coletiva e reduzindo vulnerabilidades e riscos decorrentes dos determinantes sociais, econômicos, políticos e ambientais."] },
        { id: "equidade", icon: Scale, title: "4. Diferenciação Crítica: Equidade vs. Igualdade", content: ["A Equidade é um princípio central da PNPS. Significa oferecer um <strong>atendimento desigual para os desiguais</strong>, distribuindo oportunidades de forma justa, considerando as especificidades de cada grupo.", "A Equidade é vista como o passo necessário para, em um país tão desigual, alcançar a Igualdade."] },
        { id: "componentes", icon: Puzzle, title: "5. Componentes Fundamentais da PNPS", content: ["A política se estrutura em quatro componentes:"], points: ["<strong>Valores Fundantes:</strong> Os mais subjetivos. Ex: Solidariedade, Felicidade, Ética.", "<strong>Princípios:</strong> Bases operacionais. Ex: Equidade, Empoderamento, Sustentabilidade, Integralidade.", "<strong>Diretrizes:</strong> O norte tático. Ex: Incentivar a gestão participativa, Fomentar o planejamento territorial.", "<strong>Eixos Operacionais:</strong> A 'mão na massa'. Ex: Territorialização, Educação e Formação, Participação Social."] },
        { id: "ras", icon: Hospital, title: "6. PNPS e a Rede de Atenção à Saúde (RAS)", content: ["A PNPS se articula com a RAS, que deve ser resolutiva e contínua. Na rede, os serviços se diferenciam pelo grau de densidade tecnológica, mas todos são igualmente importantes.", "A <strong>Atenção Primária à Saúde (APS)</strong> é o centro de comunicação, coordenando e ordenando o cuidado, o que exige a criação de vínculo e a longitudinalidade."] },
        { id: "seguridade", icon: ShieldCheck, title: "7. A PNPS e a Seguridade Social", content: ["As ações da PNPS se articulam com as redes de proteção social. A Saúde faz parte da <strong>Seguridade Social</strong>, junto com a Assistência Social e a Previdência Social.", "Esse sistema maior exige ampla Participação e Controle Social, um tema transversal a todas as políticas do SUS."] },
        { id: "enfermagem", icon: Stethoscope, title: "8. Implicações para a Enfermagem", content: ["A enfermagem, especialmente na Atenção Primária, é a força motriz para tirar a PNPS do papel e transformá-la em ações concretas no território."], points: ["<strong>Diagnóstico Territorial:</strong> Identificar os determinantes sociais da saúde na comunidade, mapeando vulnerabilidades e potencialidades para planejar ações de promoção.", "<strong>Ações Comunitárias:</strong> Liderar e participar de ações como grupos de caminhada, práticas integrativas, hortas comunitárias e rodas de conversa sobre alimentação saudável e cultura de paz.", "<strong>Empoderamento:</strong> Estimular o empoderamento individual e coletivo, incentivando a participação social e o controle das comunidades sobre suas próprias condições de saúde.", "<strong>Articulação Intersetorial:</strong> Atuar como elo entre o serviço de saúde e outros setores (escolas, CRAS, associações de bairro) para construir soluções conjuntas para os problemas do território."] }
      ],
      summaryTable: [
        { topic: "Base Legal", concept: "Portaria de Consolidação n° 2/2017. Foco em ações que antecedem o adoecimento.", keywords: "Conceito Ampliado de Saúde." },
        { topic: "Objetivo Geral", concept: "Promover a Equidade e a melhoria dos modos de viver.", keywords: "Equidade, Reduzir determinantes sociais." },
        { topic: "Equidade", concept: "Atendimento desigual para os desiguais; passagem para a Igualdade.", keywords: "Justiça social, Especificidades." },
        { topic: "Inter/Intrassetorialidade", concept: "Articulação entre Saúde e outros setores (Inter) ou dentro do próprio setor (Intra).", keywords: "Transversal, Cooperação." },
        { topic: "Valores Fundantes", concept: "Componentes mais subjetivos da política.", keywords: "Felicidade, Solidariedade, Justiça Social." },
        { topic: "Princípios Chave", concept: "Bases conceituais menos subjetivas.", keywords: "Empoderamento, Sustentabilidade, Integralidade." },
        { topic: "Diretrizes", concept: "O norte tático e operacional.", keywords: "Gestão democrática, Planejamento territorial." },
        { topic: "Eixos Operacionais", concept: "Ações de execução ('mão na massa').", keywords: "Territorialização, Educação, Vigilância." },
      ],
      reviewQuestions: [
        { question: "1. Qual das seguintes ações está mais alinhada ao modelo biomédico tradicional e destoa do objetivo da PNPS?", options: [{ text: "Apoiar o desenvolvimento de espaços de produção social e ambientes saudáveis.", isCorrect: false }, { text: "Ampliar o acesso e o número de consultas para diminuir filas de espera.", isCorrect: true }, { text: "Promover a cultura da paz em comunidades e territórios.", isCorrect: false }, { text: "Valorizar saberes populares e práticas integrativas e complementares.", isCorrect: false },], explanation: "A PNPS foca em gerar saúde antes do adoecimento. Ampliar o número de consultas é uma ação focada na doença e na cura (modelo biomédico), enquanto as outras opções promovem saúde e qualidade de vida no território." },
        { question: "2. Na PNPS, qual a diferença fundamental entre 'Valores Fundantes' e 'Princípios'?", options: [{ text: "Valores são leis, enquanto Princípios são sugestões.", isCorrect: false }, { text: "Valores (ex: Felicidade, Ética) são mais subjetivos e ligados à percepção humana, enquanto Princípios (ex: Equidade, Empoderamento) são bases operacionais mais concretas da política.", isCorrect: true }, { text: "Valores são para gestores e Princípios são para usuários.", isCorrect: false }, { text: "Não há diferença, os termos são intercambiáveis.", isCorrect: false },], explanation: "Os Valores Fundantes representam ideais mais abstratos e culturais (como Solidariedade, Felicidade). Os Princípios, embora também conceituais, são as bases que orientam a operação da política de forma mais direta (como Intersetorialidade, Sustentabilidade)." },
        { question: "3. Um município com altas taxas de acidentes de trânsito em áreas de baixa renda decide investir em melhorias de transporte e segurança viária apenas nessas áreas. Essa ação aplica qual princípio da PNPS?", options: [{ text: "Igualdade, pois todos os cidadãos merecem segurança.", isCorrect: false }, { text: "Integralidade, pois considera o transporte como parte da saúde.", isCorrect: false }, { text: "Equidade, pois oferece um tratamento desigual (mais recursos) para um grupo desigual (mais vulnerável) a fim de reduzir injustiças.", isCorrect: true }, { text: "Autonomia, pois permite que os moradores escolham como usar o transporte.", isCorrect: false },], explanation: "A Equidade consiste em tratar os desiguais de forma desigual para promover a justiça. Ao focar os recursos onde a vulnerabilidade é maior, o município está aplicando a Equidade para tentar nivelar as condições de saúde e segurança." },
        { question: "4. No contexto da PNPS, o que são os princípios de 'Empoderamento' e 'Sustentabilidade'?", options: [{ text: "Empoderamento é dar poder aos gestores; Sustentabilidade é economizar recursos.", isCorrect: false }, { text: "Empoderamento é o processo que leva sujeitos e coletivos a terem controle sobre suas escolhas de saúde; Sustentabilidade é a continuidade das ações ao longo do tempo.", isCorrect: true }, { text: "Empoderamento é ter acesso à informação; Sustentabilidade é usar materiais recicláveis.", isCorrect: false }, { text: "Empoderamento é votar; Sustentabilidade é plantar árvores.", isCorrect: false },], explanation: "Empoderamento na PNPS é dar aos indivíduos e comunidades o controle sobre as decisões que afetam sua saúde. Sustentabilidade é garantir que as ações de promoção da saúde não sejam pontuais, mas que permaneçam e se consolidem ao longo do tempo." }
      ]
    }
  },
  {
    id: 'pnstt',
    path: '/pnstt',
    title: 'PNSTT',
    content: {
      title: "Política Nacional de Saúde do Trabalhador e da Trabalhadora (PNSTT)",
      description: "Um guia sobre a implementação da PNSTT, seus princípios, desafios e a estrutura da rede de atenção à saúde do trabalhador.",
      summary: [
        { title: "Contexto Político-Econômico", href: "#contexto" },
        { title: "Desafios no Mundo do Trabalho", href: "#desafios" },
        { title: "Perfil da População", href: "#perfil" },
        { title: "A PNSTT: Finalidade", href: "#pnstt" },
        { title: "Princípios e Diretrizes", href: "#principios" },
        { title: "Ações Estratégicas", href: "#acoes" },
        { title: "A Rede RENAST e o CEREST", href: "#renast" },
        { title: "Sistemas de Informação", href: "#sistemas" },
        { title: "Conflito: Capital vs. Bem-Estar", href: "#conflito" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "contexto", icon: TrendingDown, title: "1. Contexto Político-Econômico e Impacto", content: ["A discussão sobre a saúde do trabalhador em 2017 estava inserida em um cenário de mudanças políticas e econômicas que impactavam diretamente as políticas sociais, a proteção e a vida do trabalhador e da trabalhadora."] },
        { id: "desafios", icon: Wrench, title: "2. Desafios Estruturais e Mudanças no Mundo do Trabalho", content: ["O cenário era desafiador devido a transformações no modo de produção, como a inovação tecnológica (nanotecnologia) de impacto desconhecido, que exige a aplicação do <strong>Princípio da Precaução</strong> (adotar as medidas mais restritivas na ausência de certeza científica).", "A precarização das relações de trabalho, o aumento da informalidade (com o crescimento do MEI - Microempreendedor Individual) e a ocupação urbana desordenada ampliaram as desigualdades e os riscos à saúde."] },
        { id: "perfil", icon: Users, title: "3. Perfil da População Trabalhadora e Cenário Epidemiológico", content: ["Em 2017, com uma População Economicamente Ativa de cerca de 128 milhões, o Brasil via o setor de serviços como o maior empregador formal. As mulheres se concentravam em serviços, educação e saúde, enquanto os homens predominavam na construção civil e comércio.", "O país vivia uma transição epidemiológica complexa, com o aumento de doenças crônicas e causas externas (violência), mas com a persistência de doenças infecciosas."] },
        { id: "pnstt", icon: Gavel, title: "4. A Política Nacional de Saúde do Trabalhador e da Trabalhadora (PNSTT)", content: ["Lançada em 2012, a PNSTT é a principal estratégia para a Vigilância em Saúde do Trabalhador. Sua finalidade é definir princípios e diretrizes para a atenção integral, com foco na vigilância, promoção da saúde e redução da morbimortalidade.", "Sua abrangência é universal, cobrindo todo e qualquer trabalhador, seja do setor urbano ou rural, formal ou informal, com atenção às questões de gênero e raça/cor."] },
        { id: "principios", icon: ListChecks, title: "5. Princípios e Diretrizes Fundamentais da PNSTT", content: ["A política é orientada por princípios essenciais do SUS e outros específicos:"], points: ["<strong>Universalidade e Integralidade:</strong> Atender a todos os trabalhadores em todos os aspectos (promoção, assistência, vigilância).", "<strong>Participação Social:</strong> Envolvimento dos trabalhadores no planejamento e monitoramento da política.", "<strong>Transversalidade:</strong> A saúde do trabalhador perpassa toda a Rede de Atenção à Saúde.", "<strong>Precaução:</strong> Adotar medidas protetivas máximas diante de riscos incertos de novas tecnologias."] },
        { id: "acoes", icon: Target, title: "6. Ações Estratégicas e Desafios da Implementação", content: ["A PNSTT busca integrar a vigilância em saúde do trabalhador a toda a rede de atenção, incorporando a categoria 'trabalho' como um determinante do processo saúde-doença.", "Exige planejamento integrado, qualificação da atenção (especialmente para os vulneráveis) e forte atuação intersetorial. Um dos maiores desafios é o baixo envolvimento dos gestores com o tema."] },
        { id: "renast", icon: Network, title: "7. A Estrutura da Rede RENAST e o Papel do CEREST", content: ["A RENAST (Rede Nacional de Atenção Integral à Saúde do Trabalhador) é a estrutura que executa a PNSTT. No centro dela está o <strong>CEREST (Centro de Referência em Saúde do Trabalhador)</strong>.", "O CEREST atua como <strong>apoio matricial</strong>, coordenando ações de vigilância e servindo de referência e contrarreferência para toda a rede, que deve ser organizada com a Atenção Básica como porta de entrada e ordenadora do cuidado."] },
        { id: "sistemas", icon: Database, title: "8. Sistemas de Informação, Vigilância e Financiamento", content: ["Um problema grave é a <strong>sub-notificação</strong> de agravos relacionados ao trabalho. A política busca unificar instrumentos e reforçar a obrigatoriedade da notificação para que a conexão causal entre doença e trabalho seja registrada.", "O financiamento, antes via convênio, passou a ser direcionado ao Fundo Municipal de Saúde, exigindo que as ações sejam incluídas no planejamento municipal para garantir sua execução."] },
        { id: "conflito", icon: Scale, title: "9. O Conflito: Acumulação de Capital vs. Bem-Estar Social", content: ["A PNSTT se insere em um debate fundamental: é possível equilibrar a acumulação de capital com as políticas de bem-estar social? A política defende a priorização da população trabalhadora em detrimento do mercado, reforçando que a capacidade de mobilização dos trabalhadores é chave para que o excedente de capital seja revertido em políticas sociais, e não em mais desigualdade."] },
        { id: "enfermagem", icon: Stethoscope, title: "10. Implicações para a Enfermagem", content: ["A enfermagem, especialmente na Atenção Primária, tem um papel insubstituível na concretização da PNSTT."], points: ["<strong>Identificação do Nexo Causal:</strong> Ter um olhar apurado durante a consulta de enfermagem e a visita domiciliar (no caso do ACS) para identificar a relação entre a queixa do paciente e sua atividade laboral.", "<strong>Notificação Compulsória:</strong> Atuar como agente fundamental na notificação de acidentes e doenças relacionadas ao trabalho, combatendo a sub-notificação e gerando dados para a vigilância.", "<strong>Educação para a Saúde:</strong> Orientar trabalhadores sobre riscos ocupacionais, uso de EPIs e seus direitos no âmbito da saúde.", "<strong>Articulação da Rede:</strong> Realizar o encaminhamento correto para o CEREST quando necessário e participar do planejamento de ações de saúde do trabalhador no território."] }
      ],
      summaryTable: [
        { topic: "Contexto (2017)", concept: "Cenário de mudanças políticas e econômicas afetando as políticas sociais.", keywords: "Políticas Sociais, Precarização." },
        { topic: "Desafios", concept: "Crescimento do trabalho informal e impacto de novas tecnologias.", keywords: "Nanotecnologia, MEI, Princípio da Precaução." },
        { topic: "PNSTT (2012)", concept: "Política que estabelece diretrizes para a atenção integral à saúde do trabalhador.", keywords: "RENAST, Vigilância." },
        { topic: "Princípios", concept: "Bases que orientam a política.", keywords: "Universalidade, Integralidade, Transversalidade, Precaução." },
        { topic: "Implementação", concept: "Necessidade de trabalho conjunto e foco na prevenção.", keywords: "Intersetorialidade, Planejamento Integrado." },
        { topic: "RENAST/CEREST", concept: "Centro de Referência que estrutura a rede e oferece apoio matricial.", keywords: "Apoio Matricial, Atenção Básica." },
        { topic: "Vigilância", concept: "Grande desafio na identificação e registro de agravos.", keywords: "Sub-notificação, Notificação Compulsória." },
        { topic: "Conflito Central", concept: "Garantir proteção social frente à acumulação de capital.", keywords: "Bem-Estar Social vs. Acumulação de Capital." },
      ],
      reviewQuestions: [
        { question: "1. Diante de uma nova tecnologia de impacto desconhecido na saúde, como a nanotecnologia, qual princípio da PNSTT deve ser aplicado?", options: [{ text: "Princípio da Universalidade", isCorrect: false }, { text: "Princípio da Precaução", isCorrect: true }, { text: "Princípio da Transversalidade", isCorrect: false }, { text: "Princípio da Participação Social", isCorrect: false },], explanation: "O Princípio da Precaução determina que, na ausência de certeza científica sobre os riscos de uma nova tecnologia, devem ser adotadas as medidas mais restritivas possíveis para proteger a saúde dos trabalhadores." },
        { question: "2. Qual é o papel do CEREST dentro da RENAST?", options: [{ text: "Atender exclusivamente casos de alta complexidade.", isCorrect: false }, { text: "Funcionar como apoio matricial, coordenando ações de vigilância e sendo referência para toda a rede de atenção.", isCorrect: true }, { text: "Fiscalizar as empresas e aplicar multas.", isCorrect: false }, { text: "Realizar apenas o atendimento ambulatorial dos trabalhadores.", isCorrect: false },], explanation: "O CEREST não é um serviço isolado, mas um articulador da rede. Ele funciona como apoio matricial, oferecendo suporte técnico e coordenando as ações de vigilância em saúde do trabalhador em conjunto com os outros pontos de atenção." },
        { question: "3. A mudança no financiamento da saúde do trabalhador para o Fundo Municipal de Saúde traz um desafio. Como garantir que os recursos sejam usados para a PNSTT?", options: [{ text: "Deixando a decisão a critério exclusivo do prefeito.", isCorrect: false }, { text: "Incorporando as ações da PNSTT no Planejamento Integrado de Saúde e na Programação Anual, com aprovação do conselho de saúde.", isCorrect: true }, { text: "Gastando o recurso o mais rápido possível em qualquer ação de saúde.", isCorrect: false }, { text: "Devolvendo o recurso para o governo federal.", isCorrect: false },], explanation: "A principal estratégia para garantir o uso correto do recurso é o planejamento. Ao incluir as ações da PNSTT nos instrumentos de planejamento municipal (como o Plano Municipal de Saúde e a Programação Anual), a aplicação dos recursos se torna obrigatória e passível de monitoramento pelo controle social." },
        { question: "4. A PNSTT visa superar um grave problema nos sistemas de informação. Que problema é esse?", options: [{ text: "O excesso de notificações de acidentes de trabalho.", isCorrect: false }, { text: "A sub-notificação de doenças e agravos relacionados ao trabalho.", isCorrect: true }, { text: "A lentidão dos sistemas de computador.", isCorrect: false }, { text: "A falta de acesso à internet nos serviços de saúde.", isCorrect: false },], explanation: "A sub-notificação é um dos maiores entraves para a vigilância em saúde do trabalhador. Sem dados confiáveis sobre onde e como os trabalhadores adoecem, torna-se impossível planejar ações preventivas eficazes. Por isso, a PNSTT reforça a obrigatoriedade da notificação." }
      ]
    }
  },
  {
    id: 'sus',
    path: '/sus',
    title: 'SUS',
    content: {
      title: "Políticas de Saúde e Sistema Único de Saúde (SUS)",
      description: "Uma base sólida sobre os antecedentes, a estrutura e os princípios fundamentais do Sistema Único de Saúde.",
      summary: [
        { title: "Base Legal e Fundamentos", href: "#base" },
        { title: "Antecedentes: A Era INAMPS", href: "#inamps" },
        { title: "O Marco: 8ª Conferência", href: "#conferencia" },
        { title: "Estabelecimento Constitucional", href: "#constituicao" },
        { title: "Estrutura e Organização", href: "#estrutura" },
        { title: "Princípios Basilares do SUS", href: "#principios" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "base", icon: Gavel, title: "1. Base Legal e Fundamentos do SUS", content: ["O entendimento do SUS se sustenta em um tripé legal fundamental:"], points: ["<strong>Constituição Federal de 1988 (CF/88):</strong> O documento que estabeleceu a saúde como direito de todos e dever do Estado.", "<strong>Lei Orgânica da Saúde nº 8.080/90:</strong> A lei mais abrangente, que regulamenta o funcionamento do SUS.", "<strong>Lei Orgânica da Saúde nº 8.142/90:</strong> A lei que trata da participação social (controle social) e do financiamento."] },
        { id: "inamps", icon: History, title: "2. Antecedentes do SUS: A Era INAMPS (Pré-SUS)", content: ["Antes do SUS, o sistema era o INAMPS (Instituto Nacional de Assistência Médica e Previdência Social), que possuía características opostas às do SUS:", "<strong>Foco Restrito:</strong> Privilegiava trabalhadores com carteira assinada e seus dependentes. Quem não contribuía para a previdência não tinha acesso garantido.", "<strong>Modelo Hospitalocêntrico e Curativo:</strong> A atenção era centrada em hospitais e focada no tratamento de doenças, não na prevenção.", "<strong>Sistema Centralizado:</strong> As decisões e a gestão eram concentradas na esfera federal."] },
        { id: "conferencia", icon: Mic, title: "3. O Marco: 8ª Conferência Nacional de Saúde (1986)", content: ["Este foi o evento que consolidou o Movimento Sanitário e lançou as bases para o SUS. Pela primeira vez com ampla participação social, a conferência defendeu que a saúde é um direito universal e um dever do Estado.", "Dela, nasceu o embrião do SUS, o SUDS (Sistema Unificado e Descentralizado de Saúde), que iniciou o processo de descentralização dos serviços."] },
        { id: "constituicao", icon: Landmark, title: "4. Estabelecimento Constitucional do SUS (1988)", content: ["O SUS nasceu oficialmente com a Constituição Federal de 1988 (Artigos 196 a 200), que determinou a saúde como dever do Estado.", "É crucial diferenciar: a CF/88 <strong>estabeleceu</strong> o SUS, e a Lei 8.080/90 o <strong>regulamentou</strong>."] },
        { id: "estrutura", icon: Network, title: "5. Estrutura e Organização do SUS", content: ["O SUS se organiza de forma <strong>descentralizada</strong>, distribuindo responsabilidades entre União, Estados e Municípios.", "Ele opera através de uma <strong>rede regionalizada e hierarquizada</strong>, cujo objetivo é garantir o acesso e a acessibilidade. A hierarquização interliga os diferentes níveis de atenção (primário, secundário, terciário), permitindo que o usuário 'caminhe' pelo sistema de forma integrada."] },
        { id: "principios", icon: HeartHandshake, title: "6. Princípios Basilares e Estruturantes do SUS", content: ["Os princípios ideológicos que sustentam o SUS são:"], points: ["<strong>Universalidade:</strong> Saúde é para todos. Qualquer pessoa em território nacional tem direito ao acesso, desde a atenção básica até procedimentos de alta complexidade.", "<strong>Equidade:</strong> Tratar os desiguais de forma desigual. Significa oferecer mais a quem mais precisa, visando reduzir as desigualdades em saúde, sem privilégios ou preconceitos.", "<strong>Integralidade:</strong> O atendimento deve ser integral, abrangendo a prevenção e a cura, e olhando para o indivíduo e para a coletividade. Reflete o conceito ampliado de saúde da OMS (bem-estar físico, mental e social)."] },
        { id: "enfermagem", icon: Stethoscope, title: "7. Implicações para a Enfermagem", content: ["A enfermagem é a espinha dorsal do SUS, sendo a categoria profissional mais numerosa e presente em todos os pontos da rede. Sua atuação é vital para a concretização dos princípios do sistema."], points: ["<strong>Aplicação dos Princípios:</strong> O enfermeiro aplica a Universalidade ao acolher a todos, a Equidade ao priorizar o atendimento segundo a vulnerabilidade, e a Integralidade ao realizar um cuidado que vai da promoção da saúde à reabilitação.", "<strong>Coordenação do Cuidado:</strong> Na Atenção Primária, o enfermeiro atua como coordenador do cuidado, gerenciando o fluxo dos usuários na rede e garantindo a continuidade da assistência.", "<strong>Educação e Prevenção:</strong> Lidera ações de educação em saúde, campanhas de vacinação e programas de prevenção, sendo o principal agente da promoção da saúde no território.", "<strong>Participação na Gestão:</strong> Participa ativamente da gestão dos serviços e do controle social, integrando conselhos locais de saúde e contribuindo para a melhoria contínua do SUS."] }
      ],
      summaryTable: [
        { topic: "Antecedentes (INAMPS)", concept: "Privilegiava trabalhadores formais. Era curativo e centralizado.", keywords: "Hospitalocêntrico, Curativo, Centralizado." },
        { topic: "8ª Conferência (1986)", concept: "Estabeleceu o direito à saúde como dever do Estado. Gerou o SUDS.", keywords: "Movimento Sanitário, SUDS, Embrião do SUS." },
        { topic: "Base Legal (Tripé)", concept: "CF/88 (Estabelece), Lei 8.080/90 (Regulamenta), Lei 8.142/90 (Participação).", keywords: "CF/88, Lei 8.080/90, Lei 8.142/90." },
        { topic: "Estrutura do SUS", concept: "Distribuição de responsabilidades entre as três esferas de governo.", keywords: "Descentralizado." },
        { topic: "Organização da Rede", concept: "Garantir o acesso em todos os níveis de complexidade.", keywords: "Regionalizada, Hierarquizada, Acessibilidade." },
        { topic: "Princípios Basilares", concept: "O SUS é para todos, trata as diferenças e oferece cuidado completo.", keywords: "Universalidade, Equidade, Integralidade." },
        { topic: "Integralidade", concept: "Abrange prevenção e cura, indivíduo e coletividade.", keywords: "Preventivo e Curativo, Individual e Coletivo." },
      ],
      reviewQuestions: [
        { question: "1. Qual das alternativas abaixo descreve corretamente as características do INAMPS, o sistema de saúde pré-SUS?", options: [{ text: "Universal, descentralizado e focado na prevenção.", isCorrect: false }, { text: "Restrito a contribuintes da previdência, centralizado e com foco curativo/hospitalocêntrico.", isCorrect: true }, { text: "Gratuito para todos, com gestão municipal e foco na atenção primária.", isCorrect: false }, { text: "Baseado na participação popular e no controle social.", isCorrect: false },], explanation: "O INAMPS era o oposto do SUS: seu acesso era restrito a quem tinha carteira assinada, sua gestão era centralizada no governo federal e seu modelo era focado no tratamento de doenças em hospitais." },
        { question: "2. A organização do SUS em uma rede regionalizada e hierarquizada é o mecanismo que garante qual princípio basilar?", options: [{ text: "Apenas a Equidade.", isCorrect: false }, { text: "A Integralidade, pois permite que o usuário transite por todos os níveis de assistência (primário, secundário, terciário).", isCorrect: true }, { text: "Apenas a Participação Social.", isCorrect: false }, { text: "Apenas a Universalidade.", isCorrect: false },], explanation: "A rede hierarquizada é a estrutura que materializa a Integralidade, garantindo que o cuidado não se restrinja à porta de entrada, mas que o usuário tenha acesso a todos os níveis de complexidade de que necessitar." },
        { question: "3. Um município decide investir mais recursos em equipes de saúde da família para áreas com maiores índices de vulnerabilidade social. Essa ação é um exemplo prático de qual princípio do SUS?", options: [{ text: "Universalidade", isCorrect: false }, { text: "Equidade", isCorrect: true }, { text: "Descentralização", isCorrect: false }, { text: "Integralidade", isCorrect: false },], explanation: "Equidade é tratar os desiguais de forma desigual para alcançar a igualdade. Ao alocar mais recursos onde a necessidade é maior, o município está aplicando o princípio da Equidade para reduzir as desigualdades em saúde." },
        { question: "4. Qual é a correta relação entre a Constituição Federal de 1988 e a Lei 8.080/90?", options: [{ text: "A Lei 8.080/90 criou o SUS, e a Constituição o regulamentou.", isCorrect: false }, { text: "A Constituição de 1988 estabeleceu o SUS como direito, e a Lei 8.080/90 o regulamentou, detalhando seu funcionamento.", isCorrect: true }, { text: "Ambas foram criadas na 8ª Conferência Nacional de Saúde.", isCorrect: false }, { text: "A Constituição trata da gestão, e a Lei 8.080/90 trata do financiamento.", isCorrect: false },], explanation: "É fundamental entender essa distinção: a Constituição Federal de 1988 é o marco legal que 'deu à luz' ao SUS, estabelecendo-o como direito. A Lei 8.080/90 veio depois para 'dar as regras do jogo', ou seja, regulamentar e detalhar como o sistema funcionaria na prática." }
      ]
    }
  },
  {
    id: 'politicas-da-pessoa-idosa',
    path: '/politicas-da-pessoa-idosa',
    title: 'Políticas da Pessoa Idosa',
    content: {
      title: "Políticas Públicas de Atenção à Saúde da Pessoa Idosa",
      description: "Um guia sobre o envelhecimento populacional e as políticas que garantem os direitos e a assistência integral à pessoa idosa no SUS.",
      summary: [
        { title: "Contexto Demográfico", href: "#contexto" },
        { title: "Perfil da População Idosa", href: "#perfil" },
        { title: "Marcos Legais", href: "#marcos" },
        { title: "O Paradigma Central", href: "#paradigma" },
        { title: "Diretrizes da PNSPI", href: "#diretrizes" },
        { title: "Ações e Ferramentas", href: "#acoes" },
        { title: "Desafios do Setor Saúde", href: "#desafios" },
        { title: "Implicações para a Enfermagem", href: "#enfermagem" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        { id: "contexto", icon: TrendingUp, title: "1. Contexto Demográfico e Urgência do Envelhecimento", content: ["O envelhecimento populacional é um fenômeno global acelerado. A OMS projeta que, até 2050, o mundo terá 2 bilhões de pessoas com mais de 60 anos.", "No Brasil, o cenário é igualmente urgente. Em 2016, o país já possuía a quinta maior população idosa do mundo. Projeta-se que, até 2030, o número de idosos ultrapassará o de crianças de 0 a 14 anos, exigindo uma rápida adaptação dos serviços de saúde."] },
        { id: "perfil", icon: Users, title: "2. O Perfil da População Idosa e a Vulnerabilidade", content: ["Cerca de 75% dos idosos no Brasil são independentes, caracterizando o envelhecimento ativo. No entanto, 25% possuem alguma incapacidade para realizar Atividades de Vida Diária (AVDs), representando um grupo mais frágil que demanda cuidado especializado.", "Dentro deste grupo vulnerável, 1% reside em Instituições de Longa Permanência (ILPIs) e 4% estão acamados."] },
        { id: "marcos", icon: Gavel, title: "3. Marcos Legais e Políticas Nacionais da Pessoa Idosa", content: ["A garantia de direitos é sustentada por uma série de marcos legais:"], points: ["<strong>Política Nacional do Idoso (PNI - 1994):</strong> Fundamental para inserir a pauta do idoso nas políticas públicas.", "<strong>Estatuto do Idoso (2003):</strong> Legislação mais recente e abrangente, que consolidou direitos e garantias.", "<strong>Política Nacional de Saúde da Pessoa Idosa (PNSPI - Portaria 2.528/2006):</strong> Tem como finalidade recuperar, manter e promover a autonomia e a independência do idoso, em consonância com os princípios do SUS."] },
        { id: "paradigma", icon: Focus, title: "4. O Paradigma Central da Política: Capacidade Funcional", content: ["A PNSPI é orientada pelo paradigma da <strong>capacidade funcional</strong>. Seu objetivo é focar a atenção em dois grandes grupos:", "<strong>Idosos Independentes:</strong> O foco é a promoção e manutenção de um envelhecimento ativo e saudável.", "<strong>Idosos em Situação de Vulnerabilidade:</strong> O foco é a recuperação da capacidade funcional e o cuidado para mitigar os efeitos da fragilidade."] },
        { id: "diretrizes", icon: ListChecks, title: "5. Diretrizes da Política Nacional de Saúde da Pessoa Idosa (PNSPI)", content: ["A política estabelece diretrizes claras para guiar a atuação no SUS:"], points: ["<strong>Promoção do Envelhecimento Ativo e Saudável:</strong> Desmistificar a velhice e romper com o preconceito.", "<strong>Atenção Integral e Integrada:</strong> Reconhecer as especificidades da pessoa idosa.", "<strong>Intersetorialidade:</strong> Articular a saúde com outros setores (assistência social, habitação) para garantir a integralidade do cuidado.", "<strong>Participação e Controle Social:</strong> Garantir que o idoso tenha voz e participe das decisões.", "<strong>Qualificação Profissional:</strong> Formação e educação permanente para os profissionais do SUS.", "<strong>Estímulo à Pesquisa:</strong> Fomentar o estudo na área do envelhecimento."] },
        { id: "acoes", icon: ClipboardList, title: "6. Ações Estratégicas e Ferramentas do Ministério da Saúde", content: ["Para efetivar a política, o Ministério da Saúde desenvolveu ferramentas e estratégias, como a estruturação de Linhas de Cuidado, a criação de um Observatório da Pessoa Idosa e a disponibilização de materiais como:", "<strong>Sisap Idoso:</strong> Sistema online de indicadores de saúde para monitoramento.", "<strong>Caderneta de Saúde da Pessoa Idosa:</strong> Ferramenta para qualificar a Atenção Primária na identificação do idoso frágil.", "<strong>Caderno 19 da Atenção Básica:</strong> Guia com protocolos clínicos funcionais."] },
        { id: "desafios", icon: ShieldAlert, title: "7. Desafios e o Papel do Setor Saúde", content: ["O principal desafio é alcançar uma maior expectativa de vida com qualidade. Viver mais não significa, necessariamente, viver melhor.", "Para garantir um envelhecimento ativo e a manutenção da capacidade funcional, a responsabilidade é compartilhada entre o poder público, a sociedade, a família e o próprio idoso. É preciso uma mudança cultural que evite o tratamento pejorativo e valorize a pessoa idosa."] },
        { id: "enfermagem", icon: Stethoscope, title: "8. Implicações para a Enfermagem", content: ["A enfermagem é peça-chave na atenção à saúde da pessoa idosa, atuando diretamente na aplicação da PNSPI e na promoção de um envelhecimento digno."], points: ["<strong>Avaliação da Capacidade Funcional:</strong> Utilizar ferramentas como a Caderneta de Saúde da Pessoa Idosa para avaliar a capacidade funcional e identificar precocemente os idosos em risco de fragilização.", "<strong>Prevenção de Agravos:</strong> Liderar ações de prevenção de quedas, promoção de atividade física e orientação sobre polifarmácia, reduzindo os riscos de iatrogenia.", "<strong>Cuidado ao Idoso Frágil:</strong> Coordenar o cuidado ao idoso frágil, articulando a rede de atenção (Atenção Domiciliar, NASF, serviços especializados) e envolvendo a família no plano terapêutico.", "<strong>Promoção do Envelhecimento Ativo:</strong> Incentivar a participação dos idosos em grupos de convivência e atividades comunitárias, fortalecendo o controle social e combatendo o isolamento."] }
      ],
      summaryTable: [
        { topic: "Demografia e Urgência", concept: "Envelhecimento Acelerado. Brasil terá mais idosos que crianças em 2030.", keywords: "2030, 60 anos ou mais." },
        { topic: "Paradigma da PNSPI", concept: "Foco na Capacidade Funcional: manter autonomia dos ativos e recuperar os frágeis.", keywords: "Capacidade Funcional, Idosos Frágeis." },
        { topic: "Legislação Chave", concept: "PNI (1994), Estatuto do Idoso (2003) e PNSPI (Portaria 2.528/2006).", keywords: "PNI, Estatuto, Portaria 2.528/2006." },
        { topic: "Atuação em Rede", concept: "A atenção só é integral se as políticas (Saúde, Assistência, etc.) funcionarem de forma intersetorial.", keywords: "Integralidade, Intersetorialidade." },
        { topic: "Diretrizes e Cultura", concept: "Promover envelhecimento ativo, garantir participação (controle social) e mudar o paradigma cultural.", keywords: "Envelhecimento Ativo, Controle Social." },
        { topic: "Ferramentas Práticas", concept: "Ferramentas para monitoramento (Sisap) e qualificação da Atenção Primária (Caderneta, Caderno 19).", keywords: "Sisap Idoso, Caderneta, Caderno 19." },
      ],
      reviewQuestions: [
        { question: "1. Qual é o paradigma central que orienta a Política Nacional de Saúde da Pessoa Idosa (PNSPI)?", options: [{ text: "O modelo hospitalocêntrico focado apenas em doenças.", isCorrect: false }, { text: "A capacidade funcional, visando manter a autonomia dos idosos ativos e recuperar a dos frágeis.", isCorrect: true }, { text: "A internação em Instituições de Longa Permanência (ILPIs) como solução principal.", isCorrect: false }, { text: "A prevenção de quedas como único foco da política.", isCorrect: false },], explanation: "O paradigma central é a Capacidade Funcional. A política busca, por um lado, manter a autonomia dos idosos independentes (envelhecimento ativo) e, por outro, recuperar ou dar suporte aos idosos que já apresentam alguma fragilidade." },
        { question: "2. A PNSPI enfatiza a importância da 'Intersetorialidade' para alcançar a 'Integralidade do Cuidado'. O que isso significa na prática?", options: [{ text: "Que cada setor (Saúde, Assistência Social, etc.) deve atuar de forma isolada.", isCorrect: false }, { text: "Que a Saúde deve se articular com outros setores para garantir um cuidado completo, evitando que o idoso receba alta hospitalar e fique desassistido.", isCorrect: true }, { text: "Que apenas o setor da Saúde é responsável pelo cuidado do idoso.", isCorrect: false }, { text: "Que a Integralidade do Cuidado se resume a ter acesso a consultas e exames.", isCorrect: false },], explanation: "A Intersetorialidade é o meio para alcançar a Integralidade. Significa que a Saúde precisa 'conversar' e trabalhar em conjunto com a Assistência Social, Habitação, etc., para formar uma rede de apoio que garanta a continuidade do cuidado e evite a 'porta giratória' dos hospitais." },
        { question: "3. Quais ferramentas do Ministério da Saúde são essenciais para a Atenção Primária identificar e acompanhar o idoso frágil?", options: [{ text: "O Cartão SUS e o prontuário eletrônico.", isCorrect: false }, { text: "Apenas o sistema de indicadores Sisap Idoso.", isCorrect: false }, { text: "A Caderneta de Saúde da Pessoa Idosa e o Caderno 19 da Atenção Básica.", isCorrect: true }, { text: "Aplicativos de celular e redes sociais de saúde.", isCorrect: false },], explanation: "A Caderneta e o Caderno 19 são ferramentas práticas e direcionadas para a Atenção Primária. A Caderneta ajuda a identificar o idoso frágil no dia a dia, e o Caderno 19 oferece os protocolos e o embasamento técnico para o cuidado." },
        { question: "4. Qual o marco legal que estabeleceu a Política Nacional do Idoso (PNI) e qual portaria aprovou a Política Nacional de Saúde da Pessoa Idosa (PNSPI)?", options: [{ text: "PNI foi o Estatuto do Idoso (2003) e a PNSPI foi a Lei 8.080/90.", isCorrect: false }, { text: "PNI foi a Lei 8.842 de 1994 e a PNSPI foi a Portaria 2.528 de 2006.", isCorrect: true }, { text: "PNI foi a Constituição de 1988 e a PNSPI foi a PNI de 1994.", isCorrect: false }, { text: "Ambas foram estabelecidas pela Portaria 2.528 de 2006.", isCorrect: false },], explanation: "É importante diferenciar os marcos: a Política Nacional do Idoso (PNI), que colocou o tema em pauta, é de 1994 (Lei 8.842). Já a Política Nacional de Saúde da Pessoa Idosa (PNSPI), mais específica para a saúde, foi aprovada pela Portaria 2.528 de 2006." }
      ]
    }
  },
  {
    id: 'pnspcd',
    path: '/pnspcd',
    title: 'Saúde da Pessoa com Deficiência',
    content: {
      title: "Política Nacional de Saúde da Pessoa com Deficiência",
      description: "Um guia sobre a política que orienta as ações de saúde para a população com deficiência, promovendo reabilitação, prevenção e inclusão social.",
      summary: [
        { title: "Introdução e Fundamentos Legais", href: "#introducao" },
        { title: "Propósitos da Política", href: "#propositos" },
        { title: "Diretrizes para Operacionalização", href: "#diretrizes" },
        { title: "Responsabilidades Institucionais", href: "#responsabilidades" },
        { title: "Acompanhamento e Avaliação", href: "#avaliacao" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        {
          id: "introducao",
          icon: Gavel,
          title: "1. Introdução e Fundamentos Legais",
          content: [
            "A Política Nacional de Saúde da Pessoa Portadora de Deficiência é um instrumento fundamental do setor Saúde para orientar ações voltadas a esse segmento populacional. A base para essa política está firmada nos direitos assegurados pela Constituição Federal de 1988 e por outros instrumentos legais subsequentes.",
            "A Constituição Federal (artigo 23, capítulo II) estabelece que é uma competência comum da União, dos Estados, do Distrito Federal e dos Municípios cuidar da saúde e assistência públicas, da proteção e garantia das pessoas portadoras de deficiências.",
            "A Lei n.º 7.853/89, que trata do apoio e integração social das pessoas com deficiência, atribui ao setor Saúde cinco responsabilidades principais:",
          ],
          points: [
            "1. Promoção de ações preventivas.",
            "2. Criação de uma rede de serviços especializados em reabilitação e habilitação.",
            "3. Garantia de acesso aos estabelecimentos de saúde e tratamento adequado.",
            "4. Garantia de atendimento domiciliar de saúde para o deficiente grave não internado.",
            "5. Desenvolvimento de programas de saúde com participação da sociedade.",
            "Além disso, os princípios do Sistema Único de Saúde (SUS), presentes na Lei Orgânica da Saúde (Lei n.º 8.080/90), reforçam a importância da universalidade de acesso, a integralidade da assistência e a preservação da autonomia das pessoas na defesa de sua integridade física e moral."
          ],
          subsections: [
            {
              id: "conceitos-essenciais",
              title: "1.1 Conceitos Essenciais da Política Nacional (Decreto 3.298/99)",
              content: ["Esta Política Nacional adota o conceito de deficiência estabelecido pelo Decreto n.º 3.298/99:"],
              points: [
                "<strong>Deficiência:</strong> Toda perda ou anormalidade de uma estrutura e/ou função psicológica, fisiológica ou anatômica que gere incapacidade para o desempenho de atividade, dentro do padrão considerado normal para o ser humano.",
                "<strong>Deficiência Permanente:</strong> Aquela que ocorreu ou se estabilizou por tempo suficiente para não permitir recuperação ou ter baixa probabilidade de alteração, mesmo com novos tratamentos.",
                "<strong>Incapacidade:</strong> Uma redução efetiva e acentuada da capacidade de integração social, exigindo equipamentos, adaptações, meios ou recursos especiais para que a pessoa possa receber ou transmitir informações necessárias ao seu bem-estar pessoal e ao desempenho de funções."
              ]
            },
            {
              id: "evolucao-conceitos",
              title: "1.2 Evolução dos Conceitos de Deficiência: De 1960 à CIF",
              content: [
                "O entendimento sobre a deficiência evoluiu significativamente, especialmente a partir da década de 60, quando se começou a refletir sobre a relação entre as limitações da pessoa, a estrutura do meio ambiente e a atitude da população.",
                "<strong>1. Programa de Ação Mundial para Pessoas com Deficiência (ONU - 1982):</strong> Este programa ressaltou o direito dessas pessoas a oportunidades idênticas e ao usufruto das melhorias de vida resultantes do desenvolvimento social, estabelecendo diretrizes em diversas áreas (saúde, educação, emprego, seguridade social).",
                "<strong>2. Classificação Internacional de Deficiências, Incapacidades e Desvantagens (CIDID - OMS 1989):</strong> Esta classificação definiu:<br>○ <strong>Deficiência:</strong> Perda ou anormalidade de uma estrutura ou função psicológica, fisiológica ou anatômica.<br>○ <strong>Incapacidade:</strong> Restrição ou falta (devida a uma deficiência) da capacidade de realizar uma atividade na forma ou medida normal para um ser humano.<br>○ <strong>Desvantagem:</strong> Situação prejudicial para o indivíduo em consequência da deficiência ou incapacidade, limitando o desempenho de um papel social normal.",
                "<strong>3. Classificação Internacional das Deficiências, Atividades e Participação (CIDDM-2 - OMS 1997):</strong> Mudança de foco para apoiar, enfatizar contextos ambientais e potencialidades, em vez de limitações. O termo incapacidade deixou de ser usado por poder ser interpretado como desqualificação social.<br>○ A limitação da atividade (anteriormente incapacidade) é vista como uma dificuldade no desempenho pessoal.<br>○ Incluiu o conceito de participação, que é a interação entre a pessoa com deficiência, a limitação da atividade e os fatores do contexto socioambiental.",
                "<strong>4. Classificação Internacional de Funcionalidade, Incapacidade e Saúde (CIF - OMS 2001):</strong> Representa um avanço significativo, adotado por cerca de 200 países. A CIF foca na capacidade das pessoas, e não apenas na doença ou incapacidade.<br>○ A CIF analisa a saúde a partir de cinco categorias: funcionalidade, estrutura morfológica, participação na sociedade, atividades da vida diária e o ambiente social do indivíduo.<br>○ A Deficiência é compreendida como parte ou expressão de uma condição de saúde, mas não implica necessariamente que o indivíduo deva ser considerado doente.<br>○ A CIF organiza e padroniza informações sobre a funcionalidade e suas restrições, fornecendo diretrizes mais precisas para políticas públicas. Ela complementa a Classificação Estatística Internacional de Doenças (CID), que se baseia na etiologia (causas das doenças).",
                "<h4>Inclusão Social</h4>",
                "A abordagem evoluída influencia um novo entendimento de práticas de reabilitação, priorizando a inclusão social. A Inclusão Social difere da integração social:",
              ],
              points: [
                "<strong>Inclusão Social</strong> é o processo pelo qual a sociedade se adapta para incluir pessoas com necessidades especiais, ao mesmo tempo em que estas se preparam para assumir seus papéis. É um processo bilateral onde sociedade e indivíduos buscam a equiparação de oportunidades.",
                "Uma sociedade inclusiva modifica-se para atender a todos, não admitindo preconceitos, discriminações ou barreiras."
              ]
            },
            {
              id: "dados-epidemiologicos",
              title: "1.3 Dados Epidemiológicos no Brasil",
              content: ["A Lei n.º 7.853/89 exigiu a inclusão de questões sobre deficiência nos censos nacionais."],
              points: [
                "<strong>Censo Demográfico de 1991:</strong> Identificou 1,49% da população (2.198.988 deficientes). Os tipos mais comuns eram: deficientes mentais (0,45%) e deficientes físicos (0,41%).",
                "<strong>Censo Demográfico de 2000:</strong> Adotou um conceito ampliado de deficiência, compatível com a CIF, focando nas incapacidades e na percepção das pessoas sobre as alterações na capacidade de realização e participação social.<br>○ Resultado: 24,5 milhões de pessoas com algum tipo de deficiência, o que equivale a 14,5% da população brasileira.<br>○ A maior proporção foi na Região Nordeste (16,8%).<br>○ Distribuição por tipo: deficiência visual (48,1%), deficiência motora (22,9%), deficiência auditiva (16,7%), deficiência mental (8,3%) e deficiência física (4,1%).<br>○ O alto índice de deficiência visual no Censo 2000 é explicado pela combinação do envelhecimento populacional e a ampliação do conceito (incluindo grande ou alguma dificuldade permanente de enxergar, mesmo que não seja cegueira total, desde que não corrigida por órtese). Esse dado também reflete a dificuldade de acesso a serviços ambulatoriais especializados e à aquisição de óculos."
              ]
            },
            {
              id: "causas-perfil",
              title: "1.4 Causas e Perfil das Deficiências no Brasil",
              content: [
                "As principais causas de deficiências são multifatoriais e refletem o perfil demográfico e social do país:",
                "1. Transtornos congênitos e perinatais (devido à assistência inadequada à mulher na fase reprodutiva).<br>2. Doenças transmissíveis e crônicas não-transmissíveis.<br>3. Perturbações psiquiátricas.<br>4. Abuso de álcool e drogas; desnutrição.<br>5. Traumas e lesões, em especial acidentes de trânsito e violência urbana nos centros mais desenvolvidos.",
                "Com o aumento da expectativa de vida, as causas crônico-degenerativas (hipertensão, diabetes, infarto, AVC, Alzheimer, câncer) tornaram-se mais relevantes.",
                "<strong>Doenças Cerebrovasculares (AVC):</strong> São a terceira causa de morte no Brasil e possuem alto potencial incapacitante, resultando em um grande contingente de indivíduos com hemiplegia e outras sequelas.",
                "<h4>Tipos Específicos de Deficiência</h4>",
                "<strong>Deficiência Motora/Física:</strong><br>● Assume maior relevo a partir dos 25 anos, refletindo a importância de acidentes e violências.<br>● Envolve lesões nervosas, neuromusculares e osteoarticulares, ou má-formação.<br>● Dependendo do caso, a locomoção pode ser auxiliada por próteses, cadeiras de rodas ou outros aparelhos auxiliares. Com o desenvolvimento de habilidades, é possível alcançar autonomia e independência.<br>● O termo abrange: paraplegia, paraparesia, monoplegia, monoparesia, tetraplegia, tetraparesia, triplegia, triparesia, hemiplegia, hemiparesia, ostomia (órgãos que passam a se comunicar com o meio externo, como um desvio no sistema excretor), amputação, paralisia cerebral, nanismo e deformidade congênita ou adquirida (exceto as estéticas).",
                "<strong>Deficiência Visual:</strong><br>● Situação irreversível da função visual, mesmo após tratamentos clínicos, cirúrgicos e uso de óculos convencionais. Prejudica a funcionalidade e a capacidade de realização de tarefas.<br>● Cegueira: Acuidade visual igual ou menor que 0,05 no melhor olho, com a melhor correção óptica.<br>● Baixa Visão: Acuidade visual entre 0,3 e 0,05 no melhor olho, com a melhor correção óptica.<br>● Causas globais na população adulta: catarata, glaucoma e degeneração macular relacionada à idade.<br>● Estima-se que 90% dos casos ocorram em países em desenvolvimento e que a maior parte poderia ser evitada por prevenção ou tratamento.<br>● A Classificação Internacional de Doenças (CID) classifica a perda visual (leve à total) baseada em valores de acuidade e campo visual (classificação quantitativa).",
                "<strong>Deficiência Múltipla:</strong><br>● Presença de duas ou mais deficiências primárias (mental, visual, auditiva e/ou motora) no mesmo indivíduo.<br>● É mais prevalente na população infantil cega ou com baixa visão nos países em desenvolvimento.<br>● Requer acompanhamento multidisciplinar de longa duração.",
                "<strong>Deficiência Auditiva:</strong><br>● Perda total ou parcial da capacidade de ouvir (surdez leve, moderada, severa ou profunda).<br>● Causas mais frequentes em crianças (moderada a profunda): rubéola gestacional e outras infecções pré-natais. Em cerca de 33% dos casos, a etiologia não é estabelecida.<br>● Causa mais frequente na infância (leve a moderada): otite média.<br>● Causas em idosos: presbiacusia (perda auditiva devido à idade), com incidência de cerca de 30% na população acima de 65 anos.<br>● Causa comum em adultos: ruído (ambiente de trabalho).<br>● O Ministério da Saúde instituiu a Política Nacional de Atenção à Saúde Auditiva (Portaria GM n.º 2.073/04), que visa beneficiar crianças, trabalhadores e idosos com diagnóstico, aquisição de aparelhos auditivos e terapia. A rede de atenção prevê a implantação de um serviço para cada 1.500.000 habitantes. O SUS também cobre cirurgia de implante coclear.",
                "<strong>Deficiência Mental:</strong><br>● Substancial limitação da capacidade de aprendizagem e das habilidades para a vida diária.<br>● Caracterizada por um déficit na inteligência conceitual, prática e social.<br>● Manifesta-se antes dos 18 anos, com limitações em duas ou mais áreas de habilidades adaptativas (comunicação, autocuidado, habilidades sociais, saúde e segurança, trabalho, etc.).<br>● Agentes etiológicos: Múltiplos fatores (16,3%), fatores ignorados (15,8%) e anóxia perinatal (falta de oxigênio no parto) (14,7%) são as causas mais citadas em estudos retrospectivos sobre deficiência motora e múltipla."
              ]
            },
            {
              id: "contexto-atencao",
              title: "1.5 O Contexto da Atenção e os Desafios no SUS",
              content: [
                "Historicamente, a atenção aos deficientes no Brasil surgiu com caráter assistencialista e atendimento elementar, desenvolvido em instituições filantrópicas.",
                "Apesar dos avanços legais e da criação de programas (como o Programa de Atenção à Saúde da Pessoa Portadora de Deficiência, Portaria n.º 827/1991), o atendimento integral pelo poder público estatal ainda é precário."
              ],
              points: [
                "<strong>Gasto Fragmentado:</strong> Os gastos com internação para reabilitação são baixos (R$ 13,4 milhões em 2006) em comparação com internações de cuidados prolongados em neurologia (R$ 80,6 milhões), evidenciando o sub-registro de internações de reabilitação em hospitais gerais e a não-estruturação desses serviços.",
                "<strong>Dominância da Fisioterapia:</strong> Os procedimentos de fisioterapia dominam os gastos ambulatoriais (R$ 121,5 milhões em 2006), o que corrobora a perpetuação do atendimento fragmentado e pouco compatível com a proposta de reabilitação integral e multiprofissional.",
                "<strong>Acesso a Equipamentos:</strong> A concessão e o treinamento para o uso de órteses (aparelho para suprir ou corrigir alteração morfológica ou deficiência de função) e próteses (aparelho que substitui um órgão ou membro) são importantes, mas foram reduzidos ou interrompidos em muitas unidades federadas após a incorporação dos recursos ao teto de custeio ambulatorial.",
                "Os principais fatores que dificultam resultados positivos na atenção à saúde são:<br>1. A desinformação da sociedade em geral.<br>2. A precária distribuição dos recursos financeiros.<br>3. A visão limitada dos serviços sobre como contribuir para a independência e a qualidade de vida dessas pessoas."
              ]
            }
          ]
        },
        {
          id: "propositos",
          icon: Target,
          title: "2. Propósitos da Política Nacional",
          content: [
            "Os propósitos centrais desta Política, inserida no setor Saúde e baseada nos direitos universais do indivíduo, são:",
            "1. Reabilitar a pessoa portadora de deficiência na sua capacidade funcional e no seu desempenho humano, contribuindo para sua inclusão plena em todas as esferas da vida social.",
            "2. Proteger a saúde desse segmento populacional.",
            "3. Prevenir agravos que determinem o aparecimento de deficiências.",
            "A execução deste propósito é pautada na promoção da saúde, requerendo a articulação intersetorial, a participação da sociedade, a criação de ambientes favoráveis à saúde e a adoção de hábitos e estilos saudáveis."
          ]
        },
        {
          id: "diretrizes",
          icon: ListChecks,
          title: "3. Diretrizes para a Operacionalização da Política",
          content: ["As seguintes diretrizes orientarão planos, programas e projetos:"],
          subsections: [
            {
              id: "promocao-qualidade-vida",
              title: "3.1 Promoção da Qualidade de Vida das Pessoas Portadoras de Deficiência",
              content: ["Esta diretriz envolve a mobilização da sociedade (governo, organismos sociais, ONGs) para garantir a igualdade de oportunidades."],
              points: [
                "<strong>Criação de Ambientes Favoráveis:</strong> Foco na eliminação de barreiras urbanísticas e arquitetônicas (ex: construção de rampas e corrimãos).",
                "<strong>Comunicação e Informação:</strong> Adotar múltiplas formas de comunicação e promover o amplo acesso das pessoas com deficiência a informações sobre seus direitos e potencialidades (trabalho, esporte, lazer).",
                "<strong>Combate ao Preconceito:</strong> Promoção de campanhas de comunicação social e processos educativos para superar preconceitos e posturas que impeçam a inclusão social.",
                "<strong>Participação Social:</strong> Assegurar a representação das pessoas portadoras de deficiência nos conselhos de saúde nas três esferas de gestão do SUS.",
                "<strong>Tecnologia Assistiva:</strong> Garantir a qualidade e o suprimento de ajudas técnicas (tecnologia assistiva – equipamentos e medidas adaptativas para independência funcional), estimulando a independência e dignidade."
              ]
            },
            {
              id: "assistencia-integral",
              title: "3.2 Assistência Integral à Saúde da Pessoa Portadora de Deficiência",
              content: ["A assistência deve ser prestada sob o pressuposto de que a pessoa com deficiência é um cidadão que necessita de atenção à saúde comum, além da atenção específica à sua condição."],
              points: [
                "<strong>Ampliação da Cobertura:</strong> A cobertura assistencial em reabilitação é atualmente baixa (cerca de 2% do segmento populacional) e precisa ser ampliada.",
                "<strong>Organização da Rede:</strong> A assistência deve seguir os princípios de descentralização, regionalização e hierarquização dos serviços. A rede compreende:<br>○ Unidades Básicas de Saúde (UBS).<br>○ Centros de Atendimento em Reabilitação (públicos ou privados, ONGs).<br>○ Centros de Referência em Reabilitação (responsáveis por ações de maior complexidade e, preferencialmente, vinculados a hospitais universitários).",
                "<strong>Abordagem Processual:</strong> A reabilitação é um processo de mão dupla, que deve envolver e trabalhar simultaneamente o indivíduo, a família e a comunidade como agentes prioritários.",
                "<strong>Diagnóstico Global:</strong> O diagnóstico da deficiência deve ser completo, incluindo:<br>○ A doença e suas causas (diagnóstico etiológico).<br>○ O grau de extensão da lesão (dano físico).<br>○ A mensuração da incapacidade e do comprometimento físico-funcional (real ou potencial).<br>○ A avaliação da situação familiar, condições socioeconômicas, culturais, emocionais e educacionais.",
                "<strong>Diagnóstico Precoce:</strong> O diagnóstico presuntivo deve ser formulado precocemente, principalmente nos serviços de menor complexidade, para orientar a busca da atenção adequada.",
                "<strong>Reabilitação Baseada na Comunidade (RBC):</strong> A atuação dos Agentes Comunitários de Saúde (ACS) e das Equipes de Saúde da Família é fundamental para disseminar práticas e estratégias de reabilitação com recursos comunitários.",
                "<strong>Equipe Interdisciplinar:</strong> As ações de reabilitação devem ter uma abordagem multiprofissional e interdisciplinar.",
                "<strong>Itens da Atenção Integral:</strong> A atenção integral inclui:<br>○ Ações voltadas para a saúde sexual e reprodutiva.<br>○ Saúde bucal e assistência odontológica (em regime ambulatorial especial ou internação, se necessário).<br>○ Concessão de órteses e próteses, vinculada ao atendimento de reabilitação e prescrita após rigorosa avaliação funcional.<br>○ Fornecimento de medicamentos que auxiliam na redução da incapacidade e estabilidade das condições clínicas.<br>○ Assistência domiciliar em reabilitação (serviços de apoio à vida cotidiana e suporte clínico especializado)."
              ]
            },
            {
              id: "prevencao-deficiencias",
              title: "3.3 Prevenção de Deficiências",
              content: ["A prevenção é crucial, visto que cerca de 70% dos casos são evitáveis ou atenuáveis com medidas apropriadas."],
              points: [
                "<strong>Informação e Educação:</strong> Ações dirigidas à população sobre atendimento pré-natal adequado, detecção precoce de deficiências, e conscientização sobre estilos de vida saudáveis (combate ao sedentarismo, tabagismo, drogas).",
                "<strong>Vacinação:</strong> Programas de vacinação (poliomielite, sarampo, rubéola) devem ser acompanhados de informações sobre a inter-relação entre imunização e prevenção de deficiências. A investigação de citomegalovirose em gestantes deve ser incentivada.",
                "<strong>Segurança:</strong> Implementação de medidas de segurança e saúde nos ambientes de trabalho.",
                "<strong>Detecção Genética:</strong> Promover o acesso a exames específicos para detecção de doenças genéticas (ex: exame de cariótipo, pesquisa de erros inatos do metabolismo como fenilcetonúria e hipertiroidismo congênito).",
                "<strong>Aconselhamento Genético:</strong> Oferecer serviços de genética clínica (ramo da medicina que trata da hereditariedade) para adequado aconselhamento às famílias.",
                "<strong>Saúde da Criança:</strong> Valorizar o acompanhamento do desenvolvimento infantil (motor, cognitivo, emocional).",
                "<strong>Redução de Traumas:</strong> Articulação e integração com a Política de Redução da Morbimortalidade por Acidentes e Violências para diminuir sequelas que geram deficiência."
              ]
            },
            {
              id: "ampliacao-informacao",
              title: "3.4 Ampliação e Fortalecimento dos Mecanismos de Informação",
              content: ["É prioritário criar mecanismos para a produção e o monitoramento permanente da ocorrência de deficiências e incapacidades no SUS, subsidiando a tomada de decisões."],
              points: [
                "<strong>Estudos Epidemiológicos:</strong> Fomentar estudos clínicos e epidemiológicos, utilizando a metodologia de inquérito domiciliar da OPAS.",
                "<strong>Censos Demográficos:</strong> Buscar articulação com o IBGE para ajustar quesitos censitários, garantindo a apuração real dos casos.",
                "<strong>Análise de Dados do SUS:</strong> Dar ênfase à análise de dados dos sistemas de informação (SIA-SUS e SIH-SUS) sobre produção e pagamento de serviços (ambulatoriais, hospitalares, órteses/próteses). Isso permite análises qualitativas e quantitativas sobre o diagnóstico, tratamento, perfil da clientela e impacto dos custos.",
                "<strong>Cadastro de Serviços:</strong> Realizar anualmente levantamentos e cadastramentos de unidades e especialistas, analisando a oferta de leitos e serviços para identificar lacunas."
              ]
            },
            {
              id: "organizacao-servicos",
              title: "3.5 Organização e Funcionamento dos Serviços de Atenção",
              content: [
                "A rede de atenção deve ser descentralizada e hierarquizada, com interface com outras políticas públicas. O sistema deve se organizar em pelo menos três níveis de complexidade, que são interdependentes e complementares:",
                `<div class="overflow-x-auto"><table class="min-w-full">
                  <thead>
                    <tr>
                      <th>Nível de Complexidade</th>
                      <th>Local de Atendimento e Ações Principais</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="font-medium">1. Atenção Básica</td>
                      <td>UBS, Equipes de Saúde da Família. Foco em prevenção primária e secundária (ex: controle de gestante de alto risco, controle de hipertensão). Inclui ações básicas de reabilitação (orientações para mobilidade, prevenção de deformidades, estimulação da fala) e a implementação de programas de Reabilitação Baseada na Comunidade (RBC). A UBS é a porta de entrada por excelência.</td>
                    </tr>
                    <tr>
                      <td class="font-medium">2. Atenção Ambulatorial Especializada</td>
                      <td>Centros de Atendimento em Reabilitação. Foco no tratamento em reabilitação para necessidades específicas advindas da incapacidade. Atuação de profissionais especializados (fisioterapia, terapia ocupacional, fonoaudiologia) e tecnologias apropriadas. Essencial: fornecimento de órteses, próteses, equipamentos auxiliares e outros itens de tecnologia assistiva. Deve operar com sistema de referência e contrarreferência.</td>
                    </tr>
                    <tr>
                      <td class="font-medium">3. Atenção Ambulatorial e Hospitalar Especializada</td>
                      <td>Centros de Referência em Reabilitação (preferencialmente vinculados a centros universitários). Atendimento de alta complexidade, intervenção intensa e frequente, e recursos humanos altamente especializados. Funções adicionais: docência, pesquisa e capacitação de recursos humanos. Deve dispor de serviços de apoio (neurologia, foniatria, ortopedia, traumatologia).</td>
                    </tr>
                  </tbody>
                </table></div>`,
                "A rede deve garantir a detecção de todos os tipos e graus de deficiência e o atendimento a pacientes com severo nível de dependência. Unidades filantrópicas podem integrar a rede de forma complementar."
              ]
            },
            {
              id: "capacitacao-rh",
              title: "3.6 Capacitação de Recursos Humanos",
              content: ["A formação de recursos humanos é prioritária."],
              points: [
                "<strong>Formação Interdisciplinar:</strong> É necessário superar a escassez de profissionais com domínio do processo reabilitador, formando equipes interdisciplinares de níveis técnico e universitário.",
                "<strong>Currículos de Graduação:</strong> Promover ações conjuntas com o Ministério da Educação e instituições de ensino superior para incorporar disciplinas e conteúdos de reabilitação e atenção à saúde da pessoa com deficiência nos currículos da área da Saúde.",
                "<strong>Pós-Graduação e Pesquisa:</strong> Estimular agências de fomento (CNPq, Capes) a ampliar vagas e bolsas de estudo para formação de pesquisadores e profissionais de alto nível na área de reabilitação.",
                "<strong>Treinamento Comunitário:</strong> Os ACS e profissionais da saúde da família devem receber treinamento para prevenção, detecção precoce, intervenção e encaminhamento adequado.",
                "<strong>Atendente Pessoal:</strong> Promover treinamento para o atendente pessoal com foco na valorização, autonomia e individualidade do portador de deficiência.",
                "<strong>Técnicos em Prótese/Órtese:</strong> Criar cursos para formar profissionais especializados na produção de órteses e próteses nos níveis médio e superior."
              ]
            }
          ]
        },
        {
          id: "responsabilidades",
          icon: ClipboardList,
          title: "4. Responsabilidades Institucionais",
          content: ["A atenção à pessoa com deficiência exige esforços múltiplos e articulados, tanto dentro do setor Saúde quanto em parceria com outros setores (articulação intersetorial)."],
          subsections: [
            {
              id: "articulacao-intersetorial",
              title: "4.1 Articulação Intersetorial",
              content: [
                "Os gestores do SUS devem estabelecer parcerias com outros Ministérios federais para alcançar os objetivos da política.",
                `<div class="overflow-x-auto"><table class="min-w-full">
                  <thead>
                    <tr>
                      <th>Ministério Parceiro</th>
                      <th>Objetivos da Parceria</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td class="font-medium">Ministério da Educação</td><td>Difusão de informações sobre prevenção. Estímulo à criação de Centros de Referência em Reabilitação nos hospitais universitários. Garantia de retaguarda clínica para pessoas com deficiência na rede de ensino. Adequação de currículos de saúde para incluir reabilitação. Colaboração na capacitação de docentes para a inclusão.</td></tr>
                    <tr><td class="font-medium">Ministério do Desenvolvimento Social e Combate à Fome</td><td>Realização de pesquisas epidemiológicas. Encaminhamento do segurado reabilitado para programas de trabalho e reeducação profissional. Treinamento de grupos de cuidadores. Inclusão das unidades da rede de assistência social que já desenvolvem ações de reabilitação no SUS.</td></tr>
                    <tr><td class="font-medium">Ministério da Justiça</td><td>Observância de normas e legislações de defesa dos direitos de saúde. Promoção da aplicação de dispositivos de segurança no trânsito (ex: cinto de segurança). Fornecimento de subsídios ao Ministério Público para a criminalização da discriminação em serviços médicos e hospitalares.</td></tr>
                    <tr><td class="font-medium">Ministério das Cidades / Ministério dos Transportes</td><td>Promoção de planos de habitação que eliminem barreiras arquitetônicas e ambientais. Instalação de equipamentos públicos adequados. Promoção de ações em transportes urbanos que facilitem o deslocamento (acessibilidade).</td></tr>
                    <tr><td class="font-medium">Ministério do Trabalho e Emprego</td><td>Melhoria das condições de emprego e eliminação das discriminações no mercado de trabalho. Promoção de cursos para empregadores visando a eliminação do preconceito. Encaminhamento de pessoas reabilitadas para capacitação profissional e inserção no mercado.</td></tr>
                    <tr><td class="font-medium">Ministério do Esporte e Turismo</td><td>Implementação de programas esportivos e atividades físicas para a manutenção dos ganhos funcionais obtidos com a reabilitação. Promoção do turismo adaptado.</td></tr>
                    <tr><td.font-medium>Ministério da Ciência e Tecnologia</td><td>Fomento ao desenvolvimento de pesquisas na área de reabilitação (estudos de prevalência, validação de novas tecnologias de diagnóstico/tratamento, avaliação de modelos de atenção).</td></tr>
                  </tbody>
                </table></div>`
              ]
            },
            {
              id: "responsabilidades-federal",
              title: "4.2 Responsabilidades do Gestor Federal do SUS (Ministério da Saúde)",
              content: ["O Ministério da Saúde (MS) tem responsabilidades centrais:"],
              points: [
                "Implementar, acompanhar e avaliar a Política Nacional.",
                "Assessorar os estados na formulação de suas políticas.",
                "Criar mecanismos que vinculem a transferência de recursos à adoção de um modelo adequado de atenção.",
                "Promover a capacitação de recursos humanos.",
                "Apoiar a estruturação de Centros de Referência em Reabilitação.",
                "Realizar e apoiar estudos epidemiológicos e pesquisas.",
                "Promover o fornecimento de medicamentos, órteses e próteses.",
                "Garantir a participação da pessoa com deficiência nas instâncias do SUS.",
                "Promover a criação de unidades de cuidados diurnos (centros-dia) e atendimento domiciliar.",
                "Promover ações de reabilitação utilizando recursos comunitários (modelo de Saúde da Família/ACS).",
                "Promover a adoção de práticas e hábitos de vida saudáveis pela população em geral e pela população com deficiência (prevenção e prevenção de agravos).",
                "Organizar e manter sistemas de informação e análise."
              ]
            },
            {
              id: "responsabilidades-estadual",
              title: "4.3 Responsabilidades dos Gestores Estaduais de Saúde",
              content: ["As Secretarias Estaduais de Saúde devem:"],
              points: [
                "Elaborar, coordenar e executar a política estadual em consonância com a Política Nacional.",
                "Promover a articulação entre os diferentes setores no estado.",
                "Garantir o acesso aos medicamentos, órteses e próteses.",
                "Prestar cooperação técnica aos municípios.",
                "Viabilizar a participação da pessoa com deficiência nas instâncias do SUS.",
                "Promover a organização de rede de atenção e o cumprimento das normas e padrões de atenção."
              ]
            },
            {
              id: "responsabilidades-municipal",
              title: "4.4 Responsabilidades dos Gestores Municipais de Saúde",
              content: ["As Secretarias Municipais de Saúde devem:"],
              points: [
                "Coordenar e executar as ações das Políticas Nacional e Estadual, definindo componentes específicos para o seu âmbito.",
                "Integrar a programação municipal à estadual.",
                "Promover o treinamento e a capacitação de recursos humanos.",
                "Promover o acesso a medicamentos, órteses e próteses.",
                "Viabilizar o desenvolvimento de ações de reabilitação com recursos comunitários (modelo de Saúde da Família/ACS).",
                "Organizar e coordenar a rede de atenção.",
                "Realizar a articulação com outros setores municipais.",
                "Apoiar a formação de entidades voltadas para a promoção da vida independente."
              ]
            }
          ]
        },
        {
          id: "avaliacao",
          icon: Search,
          title: "5. Acompanhamento e Avaliação",
          content: [
            "A implementação da Política Nacional será pautada em um processo de acompanhamento e avaliação permanente para seu contínuo aperfeiçoamento.",
            "Serão definidos indicadores e parâmetros específicos para medir o alcance dos propósitos e o impacto na qualidade de vida. Exemplos de indicadores incluem:",
          ],
          points: [
            "Índices de cobertura assistencial.",
            "Taxa de capacitação de recursos humanos.",
            "Distribuição de medicamentos, órteses e próteses.",
            "Taxa de implementação de novos leitos de reabilitação.",
            "Taxas de morbidade; censos demográficos.",
            "O processo de avaliação também deverá verificar se a política contribui para o cumprimento dos princípios do SUS, destacando:",
            "A integralidade de assistência (conjunto articulado de ações preventivas e curativas).",
            "A preservação da autonomia das pessoas.",
            "A igualdade de assistência.",
            "A capacidade de resolução dos serviços."
          ]
        }
      ],
      summaryTable: [
        { topic: "Fundamentação Legal", concept: "A atenção à pessoa com deficiência é competência comum e deve garantir universalidade e integralidade da assistência.", keywords: "CF/88, Lei 7.853/89, SUS" },
        { topic: "Conceitos de Deficiência", concept: "A política adota o conceito da CIF, que foca na funcionalidade e capacidade, e não apenas na doença.", keywords: "Deficiência, Incapacidade, CIF" },
        { topic: "Epidemiologia no Brasil", concept: "O Brasil tem 14,5% da população com algum tipo de deficiência. A deficiência visual (48,1%) é a mais prevalente, devido ao envelhecimento e à ampliação do conceito.", keywords: "Censo 2000, Deficiência Visual" },
        { topic: "Prevenção", concept: "Prioridade na prevenção de agravos e deficiências, incluindo vacinação e acesso a exames específicos (cariótipo, erros inatos do metabolismo).", keywords: "70% de casos evitáveis, Pré-Natal, Aconselhamento Genético" },
        { topic: "Assistência e Reabilitação", concept: "A assistência deve ser prestada em três níveis, do básico ao terciário (Centros de Referência). O tratamento deve ser multiprofissional e envolver ativamente o indivíduo, a família e a comunidade.", keywords: "Integralidade, Hierarquização, Multiprofissional" },
        { topic: "Acesso a Equipamentos", concept: "A concessão desses equipamentos é parte integrante do processo de reabilitação, aumentando a independência, e deve ser garantida no nível secundário de atenção.", keywords: "Órteses, Próteses, Tecnologia Assistiva" },
        { topic: "Organização do Serviço", concept: "A UBS é a porta de entrada por excelência. O nível terciário de reabilitação deve estar preferencialmente ligado a hospitais universitários.", keywords: "Atenção Básica, Centros de Referência, UBS" },
        { topic: "Articulação Institucional", concept: "Esforços devem ser compartilhados com outros setores (Educação, Justiça, Transportes) para garantir a inclusão social e eliminar barreiras arquitetônicas.", keywords: "Intersetorialidade, Ministério da Educação, Ministério das Cidades" }
      ],
      reviewQuestions: [
        { question: "1. Qual a principal diferença filosófica entre a antiga Classificação Internacional de Deficiências (CIDID) e a Classificação Internacional de Funcionalidade (CIF)?", options: [{ text: "A CIDID focava nas limitações e desvantagens, enquanto a CIF mudou o foco para a funcionalidade, capacidade e o contexto socioambiental do indivíduo.", isCorrect: true }, { text: "A CIDID era usada apenas no Brasil, enquanto a CIF é mundial.", isCorrect: false }, { text: "A CIDID classificava apenas deficiências físicas, e a CIF incluiu as mentais.", isCorrect: false }, { text: "Não há diferença filosófica, apenas uma atualização dos termos médicos.", isCorrect: false }], explanation: "A principal diferença é o foco. A CIDID (1989) definia a deficiência em termos de perdas e limitações. Já a CIF (2001) promoveu uma evolução ao focar na funcionalidade e capacidade, considerando o contexto socioambiental e a participação como elementos cruciais." },
        { question: "2. Em que medida doenças crônicas como diabetes e hipertensão se tornam objeto da Política de Saúde da Pessoa com Deficiência?", options: [{ text: "A política foca na prevenção primária dessas doenças.", isCorrect: false }, { text: "Elas não são objeto da política, pois possuem programas específicos.", isCorrect: false }, { text: "A política atua na reabilitação das sequelas e incapacidades que podem ser geradas por essas doenças, como um AVC.", isCorrect: true }, { text: "A política só aborda doenças crônicas de origem genética.", isCorrect: false }], explanation: "As doenças crônicas se tornam campo de intervenção desta política a partir das incapacidades e sequelas que elas podem gerar. Por exemplo, o Acidente Vascular Cerebral (AVC), frequentemente associado a essas doenças, tem um alto potencial incapacitante, e a reabilitação dessas sequelas é um foco da política." },
        { question: "3. Quais são os três níveis de complexidade previstos para a organização dos serviços de atenção à pessoa com deficiência, e qual é a 'porta de entrada por excelência'?", options: [{ text: "Atenção Primária, Secundária e Terciária, sendo os hospitais a porta de entrada.", isCorrect: false }, { text: "Atenção Básica, Atenção Ambulatorial Especializada e Atenção Hospitalar Especializada, sendo a Unidade Básica de Saúde (UBS) a porta de entrada.", isCorrect: true }, { text: "Atendimento Domiciliar, Ambulatorial e Hospitalar, sendo o CEREST a porta de entrada.", isCorrect: false }, { text: "Prevenção, Tratamento e Reabilitação, sendo os centros de reabilitação a porta de entrada.", isCorrect: false }], explanation: "Os três níveis são: Atenção Básica, Atenção Ambulatorial Especializada e Atenção Ambulatorial e Hospitalar Especializada. A Unidade Básica de Saúde (UBS) é considerada a porta de entrada por excelência devido à sua proximidade com a comunidade." },
        { question: "4. Conforme a política, quais ações o gestor municipal deve promover em relação aos recursos humanos e comunitários?", options: [{ text: "Contratar exclusivamente médicos especialistas em reabilitação.", isCorrect: false }, { text: "Centralizar todo o atendimento nos hospitais de alta complexidade.", isCorrect: false }, { text: "Focar apenas na distribuição de cadeiras de rodas e próteses.", isCorrect: false }, { text: "Promover a capacitação de equipes interdisciplinares e viabilizar ações de reabilitação com recursos da comunidade (modelo Saúde da Família/ACS).", isCorrect: true }], explanation: "O gestor municipal deve promover o treinamento de equipes interdisciplinares e viabilizar a Reabilitação Baseada na Comunidade (RBC), utilizando estratégias como as das equipes de Saúde da Família e dos Agentes Comunitários de Saúde (ACS)." },
        { question: "5. De acordo com o Censo de 2000, a deficiência visual foi a mais prevalente. Quais são os dois fatores principais que explicam esse alto índice?", options: [{ text: "Uma epidemia de cegueira e a falta de cirurgias de catarata.", isCorrect: false }, { text: "O envelhecimento populacional e a ampliação do conceito de deficiência, que passou a incluir 'alguma ou grande dificuldade de enxergar'.", isCorrect: true }, { text: "Erros de digitação no censo e a recusa das pessoas em declarar outras deficiências.", isCorrect: false }, { text: "O aumento da poluição visual nas grandes cidades e a má qualidade da iluminação pública.", isCorrect: false }], explanation: "Os dois fatores principais são o envelhecimento da população na década de 90 e a ampliação do conceito de deficiência visual adotado no censo, que passou a incluir não apenas a cegueira, mas também a percepção de dificuldade permanente de enxergar, mesmo que não corrigida por óculos." }
      ]
    }
  },
  {
    id: 'pnslgbt',
    path: '/pnslgbt',
    title: 'PNSILGBT',
    content: {
      title: "Política Nacional de Saúde Integral LGBT",
      description: "Um guia sobre a política que reconhece as demandas de saúde da população LGBT, combatendo a discriminação e promovendo a equidade no SUS.",
      summary: [
        { title: "Contexto e Luta Histórica", href: "#contexto" },
        { title: "Orientação Sexual e Gênero na Saúde", href: "#determinacao-social" },
        { title: "A Política Nacional de Saúde Integral LGBT", href: "#politica" },
        { title: "Responsabilidades Institucionais", href: "#responsabilidades" },
        { title: "Plano Operativo (2012-2015)", href: "#plano-operativo" },
        { title: "Resumo Prático", href: "#resumo" },
        { title: "Questões para Estudo", href: "#questoes" },
      ],
      sections: [
        {
          id: "contexto",
          icon: History,
          title: "1. Contextualização e História da Luta pelo Direito à Saúde LGBT",
          content: [
            "O direito à saúde no Brasil, consagrado na Constituição de 1988, é fruto da luta do Movimento da Reforma Sanitária e adota um conceito ampliado, onde saúde é resultado do acesso a políticas sociais universais, e não apenas da assistência médica.",
            "A Política Nacional de Saúde Integral de Lésbicas, Gays, Bissexuais, Travestis e Transexuais (LGBT) é um marco no reconhecimento das demandas de uma população vulnerável."
          ],
          subsections: [
            {
              id: "movimento-social",
              title: "1.1 O Movimento Social e a Epidemia de HIV/Aids",
              content: [
                "Com a redemocratização nos anos 1970, surgiram movimentos em defesa das liberdades sexuais, como o Grupo Somos. A visibilidade das questões de saúde LGBT aumentou nos anos 1980 com a epidemia de HIV/Aids, inicialmente associada aos gays.",
                "O Ministério da Saúde, em parceria com movimentos sociais, desenvolveu estratégias de prevenção. Com o tempo, o movimento incorporou lésbicas e travestis, ampliando as demandas e tornando a política transversal, abrangendo promoção, atenção e participação social."
              ]
            },
            {
              id: "evolucao-politica",
              title: "1.2 Evolução da Representação Política",
              content: [
                "Em 2008, a Conferência Nacional GLBT adotou a sigla LGBT, formalizando a visibilidade política das mulheres no movimento. Embora o movimento de travestis tenha se organizado nos anos 90, a pauta das mulheres lésbicas e bissexuais teve menos força inicial.",
                "A luta se expandiu para direitos civis, políticos e humanos, resultando em marcos importantes:",
              ],
              points: [
                "<strong>2004:</strong> Instituição do programa 'Brasil sem Homofobia' e criação do Comitê Técnico de Saúde da População GLTB no Ministério da Saúde.",
                "<strong>2006:</strong> Conquista de representação LGBT no Conselho Nacional de Saúde (CNS), permitindo um debate permanente sobre o tema.",
                "<strong>2007:</strong> Na 13ª Conferência Nacional de Saúde, a orientação sexual e a identidade de gênero foram incluídas formalmente na análise da determinação social da saúde."
              ]
            },
            {
              id: "marco-legal",
              title: "1.3 O Marco Legal e a Base Constitucional",
              content: [
                "A política, aprovada pelo CNS em 2009 e publicada como Portaria nº 2.836 em 2011, é um documento que legitima as necessidades da população LGBT, alinhada ao princípio da equidade da Constituição e às diretrizes do 'Brasil sem Homofobia' e do PNDH 3."
              ]
            },
            {
              id: "importancia-equidade",
              title: "1.4 A Importância da Equidade no SUS",
              content: [
                "A Política LGBT é uma iniciativa fundamental para a construção da equidade no SUS, que significa tratar desigualmente os desiguais, investindo mais onde a vulnerabilidade é maior para reduzir desigualdades injustas e evitáveis (iniquidades)."
              ]
            }
          ]
        },
        {
          id: "determinacao-social",
          icon: Network,
          title: "2. Orientação Sexual e Identidade de Gênero na Determinação Social da Saúde",
          content: [],
          subsections: [
            {
              id: "compreendendo-determinacao",
              title: "2.1 Compreendendo a Determinação Social",
              content: ["A determinação social da saúde entende que o processo saúde-doença é influenciado por fatores sociais amplos (exclusão, desemprego, falta de moradia), e não apenas biológicos."]
            },
            {
              id: "efeitos-discriminacao",
              title: "2.2 Efeitos da Discriminação e da Exclusão (Homofobias)",
              content: [
                "No contexto LGBT, a determinação social reconhece que todas as formas de discriminação causam sofrimento e doença. A política utiliza o termo <strong>homofobias</strong> para agregar lesbofobia, gayfobia, bifobia, travestifobia e transfobia.",
                "Esses preconceitos raramente ocorrem isoladamente, sendo reforçados por machismo, racismo e misoginia. O principal objeto da política é o sofrimento decorrente da discriminação, cuja superação exige uma mudança de valores coletiva."
              ]
            },
            {
              id: "desigualdades-vulnerabilidades",
              title: "2.3 Desigualdades e Vulnerabilidades Específicas",
              content: [],
              points: [
                "<strong>Lésbicas e Mulheres Bissexuais:</strong> Cerca de 40% não revelam sua orientação sexual nos serviços de saúde. A cobertura do exame Papanicolau é de 66,7%, menor que os 89,7% entre heterossexuais. Foram historicamente excluídas das ações de prevenção de Aids.",
                "<strong>Gays e Homens Bissexuais:</strong> Apresentam maior vulnerabilidade ao HIV, associada à homofobia que leva ao exercício clandestino da sexualidade. O Brasil registrou 360 homicídios de LGBT entre 2003 e 2005, com maior incidência entre gays no Nordeste.",
                "<strong>Travestis e Transexuais:</strong> Enfrentam problemas complexos. A prostituição como meio de sobrevivência expõe a drogas, silicone industrial e violência. Há alta prevalência de depressão e ansiedade. O uso de silicone industrial e hormônios sem orientação causa mortes e sequelas graves (AVC, infarto). O sofrimento pela inadequação corporal pode levar à automutilação e suicídio, justificando o <strong>Processo Transexualizador</strong> no SUS. Transexuais masculinos demandam mastectomia e histerectomia. A falta de respeito ao <strong>nome social</strong> é uma violência diária, e sua garantia na Carta dos Direitos dos Usuários da Saúde foi uma conquista desta política."
              ]
            }
          ]
        },
        {
          id: "politica",
          icon: Gavel,
          title: "3. A Política Nacional de Saúde Integral LGBT",
          content: [],
          subsections: [
            {
              id: "fundamentacao-legal",
              title: "3.1 Fundamentação Legal",
              content: ["A política se baseia na CF/88 (cidadania, dignidade, não discriminação) e nos princípios do SUS (Universalidade, Integralidade, Participação Social)."]
            },
            {
              id: "marca-objetivo",
              title: "3.2 Marca e Objetivo Geral da Política",
              content: [
                "<strong>Marca:</strong> O reconhecimento de que a discriminação por orientação sexual e identidade de gênero é um determinante social da saúde, gerando adoecimento pelo preconceito.",
                "<strong>Objetivo Geral:</strong> Promover a saúde integral da população LGBT, eliminando a discriminação institucional, reduzindo desigualdades e consolidando o SUS como sistema universal, integral e equitativo."
              ]
            },
            {
              id: "objetivos-especificos",
              title: "3.3 Objetivos Específicos",
              content: ["A política define 24 objetivos específicos (Portaria nº 2.836/2011), focados em gestão, acesso, qualificação de serviços e combate à discriminação. Os principais são:"],
              points: [
                "Instituir mecanismos de gestão para maior equidade no SUS, considerando raça, cor, etnia e território.",
                "Fortalecer a participação de representações LGBT nos Conselhos e Conferências de Saúde.",
                "Ampliar o acesso da população LGBT aos serviços de saúde.",
                "Qualificar a rede de serviços do SUS para o cuidado integral.",
                "Qualificar a informação em saúde (coleta, processamento, análise) sobre a população LGBT.",
                "Realizar estudos e pesquisas sobre as necessidades de saúde da população LGBT.",
                "Garantir acesso ao Processo Transexualizador no SUS.",
                "Promover iniciativas para redução de riscos do uso prolongado de hormônios.",
                "Reduzir danos relacionados ao uso excessivo de medicamentos, drogas e fármacos.",
                "Reduzir problemas de saúde mental (drogadição, alcoolismo, depressão, suicídio).",
                "Oferecer atenção integral para DSTs, HIV, AIDS e hepatites virais.",
                "Prevenir novos casos de cânceres ginecológicos (colo de útero, mama) entre lésbicas e bissexuais.",
                "Prevenir novos casos de câncer de próstata entre gays, bissexuais, travestis e transexuais.",
                "Garantir os direitos sexuais e reprodutivos da população LGBT.",
                "Atuar na eliminação do preconceito e discriminação nos serviços de saúde.",
                "Garantir o uso do nome social de travestis e transexuais.",
                "Incluir ações educativas para promoção da autoestima e eliminação do preconceito."
              ]
            },
            {
              id: "diretrizes-politica",
              title: "3.4 Diretrizes da Política",
              content: ["As diretrizes orientam os planos e projetos, focando em:",],
              points: [
                "Respeito aos Direitos Humanos e eliminação do estigma e das homofobias.",
                "Promoção da cidadania LGBT por meio da articulação intersetorial (educação, trabalho, segurança).",
                "Implementação de ações e procedimentos no SUS para alívio do sofrimento de pessoas trans.",
                "Inclusão da temática de orientação sexual e identidade de gênero na Educação Permanente do SUS.",
                "Fortalecimento da representação do movimento social nos espaços de participação social."
              ]
            }
          ]
        },
        {
          id: "responsabilidades",
          icon: ClipboardList,
          title: "4. Responsabilidades e Atribuições Institucionais",
          content: ["A implementação exige gestão solidária e compartilhada entre União, Estados e Municípios."],
          subsections: [
            {
              id: "articulacao-intersetorial",
              title: "4.1 Articulação Intersetorial",
              content: ["O Ministério da Saúde deve promover articulação com as demais políticas para garantir a inclusão social e a eliminação da discriminação."]
            },
            {
              id: "competencias-federal",
              title: "4.2 Competências do Gestor Federal (Ministério da Saúde)",
              content: ["O MS deve:",],
              points: [
                  "Apoiar técnica e politicamente a implantação da Política.",
                  "Conduzir pactuações na Comissão Intergestores Tripartite (CIT).",
                  "Distribuir a Carta dos Direitos dos Usuários e garantir o respeito ao nome social.",
                  "Definir estratégias para garantir os direitos reprodutivos.",
                  "Elaborar protocolos clínicos sobre uso de hormônios e implante de próteses de silicone.",
                  "Elaborar protocolo para mastectomia e histerectomia em transexuais masculinos.",
                  "Incluir os quesitos de orientação sexual e identidade de gênero nos prontuários e sistemas de notificação.",
                  "Promover ações de vigilância e atenção em casos de violência contra a população LGBT.",
                  "Fomentar estudos e pesquisas."
              ]
            },
            {
              id: "competencias-estadual",
              title: "4.3 Competências das Secretarias Estaduais de Saúde",
              content: ["Os Estados devem:",],
              points: [
                  "Definir estratégias e plano de ação estadual.",
                  "Conduzir pactuações na Comissão Intergestores Bipartite (CIB).",
                  "Coordenar, monitorar e avaliar a implementação no estado, apoiando os municípios.",
                  "Incluir a Política nos Planos Estaduais de Saúde e PPAs.",
                  "Incentivar a criação de espaços de promoção da equidade."
              ]
            },
            {
              id: "competencias-municipal",
              title: "4.4 Competências das Secretarias Municipais de Saúde",
              content: ["Os Municípios devem:",],
              points: [
                  "Implementar a Política localmente, com metas próprias.",
                  "Identificar as necessidades de saúde da população LGBT local.",
                  "Incluir a Política no Plano Municipal de Saúde e PPA.",
                  "Estabelecer mecanismos de monitoramento e avaliação.",
                  "Articular com outros setores governamentais e não-governamentais.",
                  "Implantar práticas educativas na rede para melhorar o respeito a LGBT.",
                  "Apoiar a participação social nos Conselhos Municipais de Saúde."
              ]
            }
          ]
        },
        {
          id: "plano-operativo",
          icon: ListChecks,
          title: "5. Plano Operativo da Política (2012–2015)",
          content: ["O Plano Operativo estruturou estratégias para gestores em quatro eixos para enfrentar as iniquidades em saúde."],
          subsections: [
            {
              id: "eixo1-acesso",
              title: "5.1 Eixo 1: Acesso da População LGBT à Atenção Integral à Saúde",
              content: ["Focado em superar barreiras de acesso por meio de:",],
              points: [
                  "Adoção de mecanismos gerenciais para promoção da equidade.",
                  "Enfrentamento do preconceito e discriminação nos serviços.",
                  "Garantia do uso do nome social (Portaria nº 1.820/2009).",
                  "Qualificação dos profissionais de saúde para as especificidades LGBT.",
                  "Desenvolvimento de estratégias na rede de Saúde Mental, Álcool e outras Drogas.",
                  "Ampliação do Processo Transexualizador em mais quatro serviços."
              ]
            },
            {
              id: "eixo2-promocao",
              title: "5.2 Eixo 2: Ações de Promoção e Vigilância em Saúde",
              content: ["Focado na produção de dados e enfrentamento da violência, com as seguintes estratégias:",],
              points: [
                  "Aperfeiçoamento dos instrumentos de vigilância, inserindo os quesitos de orientação sexual e identidade de gênero.",
                  "Qualificação da coleta e análise de dados específicos, com recorte étnico-racial e territorial.",
                  "Desenvolvimento de estratégias de vigilância, prevenção e atenção em casos de violence.",
                  "Qualificação da notificação de violência no Sistema de Vigilância de Violências e Acidentes (Viva)."
              ]
            },
            {
              id: "eixo3-educacao",
              title: "5.3 Eixo 3: Educação Permanente e Educação Popular em Saúde",
              content: ["Visava garantir a educação em saúde para gestores, trabalhadores e controle social, por meio de:",],
              points: [
                  "Inserção da temática LGBT nos processos de educação permanente.",
                  "Ações para o controle social sobre o enfrentamento às discriminações.",
                  "Inclusão da temática em cursos EAD (UnaSUS) e para conselheiros de saúde.",
                  "Utilização de programas como Pró-Saúde e PET Saúde para abordar a política."
              ]
            },
            {
              id: "eixo4-monitoramento",
              title: "5.4 Eixo 4: Monitoramento e Avaliação",
              content: ["Tratava da verificação do impacto da Política, com as seguintes estratégias:",],
              points: [
                  "O monitoramento deve se basear nas ações propostas e alinhadas aos Planos de Saúde e ao PPA.",
                  "Os indicadores devem se basear na morbimortalidade e no acesso da população à atenção integral."
              ]
            }
          ]
        }
      ],
      summaryTable: [
        { topic: "Fundamentação e Marco", concept: "A Política visa a equidade, baseada na CF/88 e nos princípios do SUS, reforçando a cidadania e a dignidade humana.", keywords: "CF/88, SUS, Portaria 2.836/11, Equidade" },
        { topic: "Marca da Política", concept: "Reconhece a discriminação por orientação sexual e identidade de gênero como um fator crucial na determinação social do sofrimento e adoecimento da população LGBT.", keywords: "Discriminação Institucional, Determinação Social" },
        { topic: "Combate ao Preconceito", concept: "A eliminação das homofobias (lesbofobia, gayfobia, bifobia, travestifobia, transfobia) é um objetivo central, pois elas se reforçam por outros preconceitos, como o racismo e o machismo.", keywords: "Homofobias, Racismo, Misoginia" },
        { topic: "Atenção Específica T/T", concept: "Garantia do uso do nome social. É fundamental garantir acesso ao Processo Transexualizador e mitigar os riscos do uso indiscriminado de hormônios e silicone industrial.", keywords: "Nome Social, Processo Transexualizador, Hormônios" },
        { topic: "Informação e Dados", concept: "O Ministério da Saúde deve incluir os quesitos de orientação sexual e identidade de gênero nos prontuários clínicos e sistemas de informação (como o SVS) para melhor planejar e vigiar a violência.", keywords: "Quesitos de Orientação/Gênero, SVS, Prontuários" },
        { topic: "Responsabilidades", concept: "O MS elabora protocolos (hormônios, mastectomia, histerectomia). Estados coordenam o plano estadual. Municípios implementam e identificam necessidades locais. Educação Permanente é responsabilidade de todas as esferas.", keywords: "MS, Estados, Municípios, Educação Permanente" }
      ],
      reviewQuestions: [
        { question: "1. A Política Nacional de Saúde Integral LGBT é classificada como 'transversal'. Historicamente, como essa característica se manifestou?", options: [{ text: "Pela tradução da política para várias línguas e dialetos regionais.", isCorrect: false }, { text: "Pela ampliação das demandas para além do HIV/Aids, incorporando pautas de promoção, cuidado e participação social que permeiam todas as áreas da saúde.", isCorrect: true }, { text: "Pela obrigatoriedade de sua aplicação apenas em hospitais universitários.", isCorrect: false }, { text: "Pela articulação exclusiva com o Ministério da Educação para ações em escolas.", isCorrect: false }], explanation: "A transversalidade se manifestou pela expansão das demandas. O foco inicial no HIV/Aids, centrado em homens gays, foi ampliado para incluir pautas de lésbicas e travestis, abrangendo promoção, atenção, cuidado e participação social, devendo, assim, permear todas as áreas e ações do Ministério da Saúde." },
        { question: "2. Qual é a 'marca' fundamental da Política LGBT e como ela se conecta à Determinação Social da Saúde?", options: [{ text: "A marca é a criação de hospitais exclusivos para a população LGBT.", isCorrect: false }, { text: "A marca é o reconhecimento de que a discriminação (homofobias) é um determinante social que causa sofrimento e adoecimento.", isCorrect: true }, { text: "A marca é a distribuição gratuita de hormônios para todas as pessoas trans.", isCorrect: false }, { text: "A marca é a proibição de pesquisas sobre a saúde da população LGBT.", isCorrect: false }], explanation: "A marca da política é o reconhecimento de que a discriminação e o estigma social (agregados no termo 'homofobias') incidem diretamente na Determinação Social da Saúde, sendo considerados causas diretas de sofrimento e adoecimento." },
        { question: "3. A política prevê a elaboração de protocolos clínicos para travestis e transexuais. Quais são as três principais áreas de risco que justificam esses protocolos?", options: [{ text: "Protocolos para cirurgia bariátrica, tratamento de calvície e clareamento dental.", isCorrect: false }, { text: "Protocolos para uso de hormônios, implante de próteses/silicone e cirurgias de redesignação (mastectomia/histerectomia).", isCorrect: true }, { text: "Protocolos para acompanhamento nutricional, dermatológico e oftalmológico.", isCorrect: false }, { text: "Protocolos para tratamento de doenças infecciosas comuns na infância.", isCorrect: false }], explanation: "As três áreas de risco que demandam protocolos específicos são: 1) o uso indiscriminado de hormônios e suas sequelas (AVC, infarto); 2) os riscos do uso de silicone industrial; e 3) as demandas por cirurgias como mastectomia e histerectomia, cujo acesso alivia o sofrimento psíquico." },
        { question: "4. Qual a diferença de responsabilidade entre o Gestor Federal (MS) и as Secretarias Municipais na inclusão de dados sobre a população LGBT no SUS?", options: [{ text: "O MS coleta os dados e os municípios apenas os armazenam.", isCorrect: false }, { text: "Os municípios definem os padrões nacionais e o MS os aplica localmente.", isCorrect: false }, { text: "O MS deve incluir os quesitos de orientação sexual/identidade de gênero nos sistemas nacionais (prontuários, notificações), enquanto os municípios devem identificar as necessidades locais e monitorar a implementação da política.", isCorrect: true }, { text: "Não há diferença, ambos têm exatamente as mesmas responsabilidades.", isCorrect: false }], explanation: "A responsabilidade é compartilhada com focos distintos: compete ao Ministério da Saúde (Federal) padronizar a coleta de dados em nível nacional, incluindo os quesitos nos sistemas. Compete aos Municípios usar esses dados e outros para identificar as necessidades de sua população local e monitorar a política em seu território." },
        { question: "5. A garantia do uso do nome social é uma conquista importante desta política. Em qual documento esse direito foi formalmente incluído?", options: [{ text: "Na Constituição Federal de 1988.", isCorrect: false }, { text: "Na Lei Orgânica da Saúde (Lei 8.080/90).", isCorrect: false }, { text: "No Código de Ética Médica.", isCorrect: false }, { text: "Na Carta dos Direitos dos Usuários da Saúde (Portaria nº 1.820/2009).", isCorrect: true }], explanation: "A falta de respeito ao nome social é uma violência diária. Como decorrência da Política LGBT, a garantia do seu uso foi incluída na Carta dos Direitos dos Usuários da Saúde, promovendo dignidade e humanização no atendimento." }
      ]
    }
  }
];
