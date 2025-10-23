import { allPolicies } from './content';

// --- GLOSSARY ---
interface GlossaryTerm {
  term: string;
  definition: string;
  source: string;
}

const rawGlossary: GlossaryTerm[] = [];
allPolicies.forEach(policy => {
  if (policy.content.summaryTable) {
    policy.content.summaryTable.forEach(item => {
      rawGlossary.push({
        term: item.topic,
        definition: item.concept,
        source: policy.title
      });
    });
  }
});

// Add some manual terms if needed, e.g., from text
rawGlossary.push(
  { term: "Acolhimento", definition: "Na PNH, tem o sentido de 'estar com', uma postura ética de escuta e cuidado, que vai além da triagem.", source: "PNH" },
  { term: "Transversalidade", definition: "Princípio que busca aumentar o grau de comunicação e conexão entre diferentes atores (gestores, trabalhadores, usuários) e setores.", source: "PNH / PNSTT / PNSILGBT" },
  { term: "Intersetorialidade", definition: "Articulação entre diferentes setores do governo e da sociedade (Saúde, Educação, Assistência Social) para abordar problemas complexos.", source: "Estatuto do Idoso / PNPS / PNSILGBT" },
  { term: "Capacidade Funcional", definition: "Paradigma central da saúde do idoso, refere-se à habilidade de realizar atividades da vida diária, mantendo autonomia e independência.", source: "Políticas da Pessoa Idosa" },
  { term: "Apoio Matricial", definition: "Arranjo organizacional que visa oferecer suporte técnico especializado (como o do CEREST) às equipes de referência na atenção primária.", source: "PNSTT" },
  { term: "Princípio da Precaução", definition: "Adotar as medidas mais restritivas e protetivas diante de riscos incertos, especialmente com novas tecnologias.", source: "PNSTT" },
  { term: "Homofobias", definition: "Termo agregado que inclui lesbofobia, gayfobia, bifobia, travestifobia e transfobia, reconhecendo a discriminação como causa de sofrimento.", source: "PNSILGBT" },
  { term: "Nome Social", definition: "Nome pelo qual pessoas travestis e transexuais preferem ser chamadas, cujo respeito é um direito garantido na Carta dos Direitos dos Usuários da Saúde.", source: "PNSILGBT" },
  { term: "Processo Transexualizador", definition: "Conjunto de procedimentos ofertados pelo SUS para pessoas transexuais, incluindo acompanhamento clínico, hormonal e cirúrgico, para adequação corporal e de gênero.", source: "PNSILGBT" },
  { term: "CIF", definition: "Classificação Internacional de Funcionalidade, Incapacidade e Saúde. Foca na capacidade das pessoas e no contexto, superando o modelo focado apenas na doença.", source: "Saúde da Pessoa com Deficiência" },
  { term: "Inclusão Social", definition: "Processo bilateral onde a sociedade se adapta para incluir pessoas com necessidades especiais, e não apenas o contrário.", source: "Saúde da Pessoa com Deficiência" }
);

// Remove duplicates and sort
const uniqueGlossary = Array.from(new Map(rawGlossary.map(item => [item.term.toLowerCase(), item])).values());
export const glossaryData = uniqueGlossary.sort((a, b) => a.term.localeCompare(b.term));


// --- TIMELINE ---
interface TimelineEvent {
  year: number;
  event: string;
  description: string;
}

export const timelineData: TimelineEvent[] = [
  { year: 1982, event: "Programa de Ação Mundial para Pessoas com Deficiência", description: "A ONU estabelece diretrizes para garantir oportunidades e desenvolvimento social para pessoas com deficiência." },
  { year: 1986, event: "8ª Conferência Nacional de Saúde", description: "Marco do Movimento Sanitário, estabeleceu as bases do SUS com o lema 'Saúde como direito de todos e dever do Estado'." },
  { year: 1988, event: "Constituição Federal", description: "Instituiu oficialmente o Sistema Único de Saúde (SUS) nos artigos 196 a 200, consolidando a saúde como um direito fundamental." },
  { year: 1989, event: "Lei de Apoio à Pessoa com Deficiência (Lei nº 7.853)", description: "Atribui responsabilidades ao setor Saúde na atenção e integração social da pessoa com deficiência e exige a inclusão do tema nos censos." },
  { year: 1990, event: "Leis Orgânicas da Saúde", description: "Publicação das Leis 8.080 (regulamenta o SUS) e 8.142 (trata da participação social e do financiamento)." },
  { year: 1994, event: "Política Nacional do Idoso (PNI)", description: "Lei 8.842, um marco fundamental que inseriu a pauta do envelhecimento nas políticas públicas do Brasil." },
  { year: 1999, event: "Política Nacional de Saúde da Pessoa Idosa (PNSPPI)", description: "Primeira política específica do Ministério da Saúde voltada para o envelhecimento, estabelecendo diretrizes para a atenção integral." },
  { year: 2001, event: "Publicação da CIF", description: "A OMS publica a Classificação Internacional de Funcionalidade, Incapacidade e Saúde, mudando o paradigma sobre a deficiência, com foco na funcionalidade e no contexto." },
  { year: 2003, event: "Estatuto do Idoso", description: "Lei 10.741, a legislação mais abrangente que consolida e regulamenta os direitos das pessoas com 60 anos ou mais." },
  { year: 2004, event: "Lançamento da PNH e 'Brasil sem Homofobia'", description: "O Ministério da Saúde lança a Política Nacional de Humanização (HumanizaSUS) e é instituído o programa 'Brasil sem Homofobia', com a criação do Comitê Técnico de Saúde GLTB." },
  { year: 2006, event: "Nova Política de Saúde da Pessoa Idosa (PNSPI)", description: "Portaria 2.528, que atualiza a política de 1999 com foco no paradigma da capacidade funcional. Segmento LGBT conquista representação no Conselho Nacional de Saúde." },
  { year: 2007, event: "Inclusão da Orientação Sexual e Gênero na Saúde", description: "Na 13ª Conferência Nacional de Saúde, a orientação sexual e a identidade de gênero são formalmente incluídas na análise da determinação social da saúde." },
  { year: 2009, event: "Lançamento da PNAISH", description: "A Política Nacional de Atenção Integral à Saúde do Homem é lançada para promover o acesso e o cuidado integral à população masculina." },
  { year: 2011, event: "Publicação da Política Nacional de Saúde Integral LGBT", description: "Publicada a Portaria nº 2.836, que institui a Política Nacional de Saúde Integral de Lésbicas, Gays, Bissexuais, Travestis e Transexuais." },
  { year: 2012, event: "Lançamento da PNSTT", description: "A Política Nacional de Saúde do Trabalhador e da Trabalhadora é instituída para orientar a atenção integral à saúde dos trabalhadores no SUS." },
  { year: 2017, event: "Atualização da PNPS", description: "A Política Nacional de Promoção da Saúde é reafirmada na Portaria de Consolidação nº 2, com foco na equidade e nos determinantes sociais." },
].sort((a, b) => a.year - b.year);
