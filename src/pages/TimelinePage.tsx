import React from 'react';
import { motion } from 'framer-motion';
import { Milestone, Calendar } from 'lucide-react';
import { timelineData } from '../data/glossaryAndTimeline';

const TimelinePage: React.FC = () => {
  const cardVariants = {
    offscreen: {
      y: 50,
      opacity: 0,
    },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        bounce: 0.4,
        duration: 0.8,
      },
    },
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Milestone className="mx-auto h-12 w-12 text-primary-500" />
          <h1 className="mt-4 font-serif text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
            Linha do Tempo das Políticas de Saúde
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Uma jornada cronológica pelos marcos mais importantes que moldaram o Sistema Único de Saúde (SUS) e as políticas relacionadas.
          </p>
        </motion.header>

        <main className="relative mt-16">
          <div
            className="absolute left-1/2 top-0 -ml-[2px] h-full w-1 bg-gradient-to-b from-primary-200 via-primary-300 to-primary-400 dark:from-primary-800 dark:via-primary-700 dark:to-primary-600"
            aria-hidden="true"
          ></div>

          <div className="space-y-16">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                className="relative"
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true, amount: 0.5 }}
              >
                <div className="flex items-center">
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    {index % 2 === 1 && (
                      <motion.div variants={cardVariants} className="inline-block">
                        <Card {...item} />
                      </motion.div>
                    )}
                  </div>
                  <div className="absolute left-1/2 z-10 -ml-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8 text-right'}`}>
                    {index % 2 === 0 && (
                      <motion.div variants={cardVariants} className="inline-block">
                         <Card {...item} />
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

const Card: React.FC<{ year: number; event: string; description: string }> = ({ year, event, description }) => (
  <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 text-left shadow-xl dark:border-slate-700 dark:bg-slate-800">
    <time className="mb-1 text-sm font-semibold leading-none text-primary-600 dark:text-primary-400">{year}</time>
    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{event}</h3>
    <p className="mt-1 text-base font-normal text-slate-600 dark:text-slate-300">{description}</p>
  </div>
);

export default TimelinePage;
