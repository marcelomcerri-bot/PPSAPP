import React from 'react';
import { motion } from 'framer-motion';
import { BookCheck } from 'lucide-react';

const references = [
  {
    category: "Legislação e Documentos Oficiais",
    items: [
      "BRASIL. Lei nº 10.741, de 1º de outubro de 2003. Dispõe sobre o Estatuto do Idoso e dá outras providências. Diário Oficial da União, Brasília, DF, 3 out. 2003.",
      "BRASIL. Ministério da Saúde. Política Nacional de Atenção Integral à Saúde do Homem: princípios e diretrizes. Brasília: Ministério da Saúde, 2009.",
      "BRASIL. Ministério da Saúde. Secretaria de Atenção à Saúde. Núcleo Técnico da Política Nacional de Humanização. HumanizaSUS: Política Nacional de Humanização: a humanização como eixo norteador das práticas de atenção e gestão em todas as instâncias do SUS. Brasília: Ministério da Saúde, 2004.",
      "BRASIL. Ministério da Saúde. Portaria nº 2.436, de 21 de setembro de 2017. Aprova a Política Nacional de Promoção da Saúde (PNPS). Diário Oficial da União, Brasília, DF, 22 set. 2017.",
      "BRASIL. Lei nº 8.842, de 4 de janeiro de 1994. Dispõe sobre a Política Nacional do Idoso, cria o Conselho Nacional do Idoso e dá outras providências. Diário Oficial da União, Brasília, DF, 5 jan. 1994.",
      "BRASIL. Ministério da Saúde. Portaria nº 1.395, de 10 de dezembro de 1999. Aprova a Política Nacional de Saúde da Pessoa Idosa. Diário Oficial da União, Brasília, DF, 13 dez. 1999."
    ]
  },
  {
    category: "Artigos e Publicações Acadêmicas",
    items: [
      "VERAS, R. P. Envelhecimento populacional contemporâneo: demandas, desafios e inovações. Revista de Saúde Pública, v. 43, n. 3, p. 548-554, 2009.",
      "CECCIM, R. B.; FEUERWERKER, L. C. M. O quadrilátero da formação para a área da saúde: ensino, gestão, atenção e controle social. Physis: Revista de Saúde Coletiva, v. 14, n. 1, p. 41-65, 2004.",
      "CARVALHO, S. R. Os múltiplos sentidos da categoria 'empowerment' no projeto de Promoção à Saúde. Cadernos de Saúde Pública, v. 20, n. 4, p. 1088-1095, 2004."
    ]
  }
];

const ReferenciasPage: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <header className="mb-12">
        <h1 className="mb-4 font-serif text-4xl font-bold text-slate-900 dark:text-slate-100 sm:text-5xl">
          Referências Bibliográficas
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Fontes utilizadas para a elaboração e enriquecimento do conteúdo deste site.
        </p>
      </header>

      <main className="space-y-12">
        {references.map((section, index) => (
          <motion.section
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-center gap-3 border-b-2 border-primary-200 pb-3 mb-6 dark:border-primary-800">
              <BookCheck className="h-7 w-7 text-primary-500" />
              <h2 className="font-serif text-2xl font-bold text-primary-800 dark:text-primary-300">
                {section.category}
              </h2>
            </div>
            <ul className="space-y-4">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex} className="rounded-lg border-l-4 border-slate-300 bg-slate-100 p-4 text-base text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {item}
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </main>
    </motion.div>
  );
};

export default ReferenciasPage;
