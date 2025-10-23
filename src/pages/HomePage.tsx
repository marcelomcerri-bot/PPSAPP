import React from 'react';
import { motion } from 'framer-motion';
import PolicyCard from '../components/PolicyCard';
import { Users, HeartHandshake, Handshake, Leaf, HardHat, Hospital, Accessibility, BookOpen, Heart } from 'lucide-react';

const policies = [
  { title: "SUS", path: "/sus", icon: Hospital, description: "Princípios e diretrizes do Sistema Único de Saúde." },
  { title: "PNH", path: "/pnh", icon: Handshake, description: "Humanização da atenção e gestão no SUS." },
  { title: "PNPS", path: "/pnps", icon: Leaf, description: "Promoção da Saúde e qualidade de vida." },
  { title: "Estatuto do Idoso", path: "/estatuto-do-idoso", icon: Users, description: "Direitos e garantias para a população idosa." },
  { title: "Políticas da Pessoa Idosa", path: "/politicas-da-pessoa-idosa", icon: Accessibility, description: "Ações e diretrizes para o envelhecimento ativo." },
  { title: "PNAISH", path: "/pnaish", icon: HeartHandshake, description: "Atenção Integral à Saúde do Homem." },
  { title: "Saúde da Pessoa com Deficiência", path: "/pnspcd", icon: Accessibility, description: "Diretrizes e ações para a atenção integral à saúde da pessoa com deficiência." },
  { title: "PNSILGBT", path: "/pnslgbt", icon: Heart, description: "Saúde Integral da população LGBT." },
  { title: "PNSTT", path: "/pnstt", icon: HardHat, description: "Saúde e segurança do Trabalhador." },
  { title: "Referências", path: "/referencias", icon: BookOpen, description: "Fontes e bibliografia usadas no site." },
];

const HomePage: React.FC = () => {
  return (
    <>
      <div className="relative overflow-hidden bg-primary-900">
        <div className="container mx-auto px-4 py-20 text-center sm:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Políticas Públicas em Saúde
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-primary-200"
          >
            Um portal de conhecimento idealizado por Marcelo Marques Cerri. Explore os temas centrais das políticas de saúde no Brasil.
          </motion.p>
        </div>
      </div>

      <div id="policies" className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-primary-900 dark:text-slate-100">
          Explore as Políticas
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {policies.map((policy, index) => (
            <motion.div
              key={policy.path}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <PolicyCard {...policy} />
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePage;
