import React from 'react';
import { motion } from 'framer-motion';
import { Table, Lightbulb, ShieldCheck } from 'lucide-react';
import { allPolicies } from '../data/content';
import ContentPageLayout from '../components/ContentPageLayout';
import OpenEndedQuestion from '../components/OpenEndedQuestion';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; icon: React.ElementType }> = ({ title, children, icon: Icon }) => (
  <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800 sm:p-8">
    <div className="mb-4 flex items-center gap-3">
      <Icon className="h-7 w-7 text-primary-500" />
      <h2 className="font-serif text-2xl font-bold text-primary-800 dark:text-primary-300">{title}</h2>
    </div>
    <div className="prose prose-lg max-w-none text-slate-700 dark:prose-invert dark:text-slate-300">
      {children}
    </div>
  </div>
);

const PnspcdPage: React.FC = () => {
  const policyData = allPolicies.find(p => p.id === 'pnspcd');

  if (!policyData || !policyData.content) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-xl text-slate-500">Carregando ou conteúdo não encontrado...</p>
      </div>
    );
  }

  const { content } = policyData;

  return (
    <ContentPageLayout summary={content.summary}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="py-12"
      >
        <header className="mb-12">
          <h1 className="mb-4 font-serif text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
            {content.title}
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            {content.description}
          </p>
        </header>

        <main>
          {content.sections.map((section) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <InfoCard title={section.title} icon={section.icon}>
                {section.content.map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}
                {section.points && (
                  <ul className="space-y-2">
                    {section.points.map((point, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: point }} />
                    ))}
                  </ul>
                )}
                {section.subsections && (
                  <div className="mt-6 space-y-6">
                    {section.subsections.map((sub) => (
                      <div key={sub.id} id={sub.id}>
                        <h3 className="font-serif text-xl font-bold text-primary-700 dark:text-primary-200">{sub.title}</h3>
                        {sub.content.map((p: string, i: number) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}
                        {sub.points && (
                          <ul className="mt-2 space-y-2">
                            {sub.points.map((point, i) => (
                              <li key={i} dangerouslySetInnerHTML={{ __html: point }} />
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </InfoCard>
            </motion.section>
          ))}

          <motion.section
            id="resumo-pratico"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <InfoCard title="Resumo Prático" icon={Table}>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr>
                      <th>Tópico</th>
                      <th>Conceito Essencial</th>
                      <th>Termos-Chave</th>
                    </tr>
                  </thead>
                  <tbody>
                    {content.summaryTable.map((row) => (
                      <tr key={row.topic}>
                        <td className="font-medium">{row.topic}</td>
                        <td>{row.concept}</td>
                        <td>{row.keywords}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </InfoCard>
          </motion.section>

          <motion.section
            id="questoes"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <InfoCard title="Fixação e Revisão – Questões para Estudo" icon={Lightbulb}>
              <div className="not-prose">
                {content.reviewQuestions.map((item, index) => {
                  if ('answer' in item) {
                    return (
                      <OpenEndedQuestion
                        key={index}
                        question={item.question}
                        answer={item.answer}
                      />
                    );
                  }
                  return null;
                })}
              </div>
            </InfoCard>
          </motion.section>
        </main>

        <footer className="mt-12 rounded-lg border-2 border-dashed border-primary-300 bg-primary-50 p-6 text-center dark:border-primary-700 dark:bg-primary-900/50">
          <ShieldCheck className="mx-auto h-10 w-10 text-primary-500" />
          <h3 className="mt-4 font-serif text-xl font-bold text-primary-900 dark:text-white">Conteúdo Concluído</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Você finalizou o estudo sobre a Saúde da Pessoa com Deficiência. Explore outros temas ou revise o conteúdo.
          </p>
        </footer>
      </motion.div>
    </ContentPageLayout>
  );
};

export default PnspcdPage;
