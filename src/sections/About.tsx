import { motion } from 'framer-motion';
import { LayoutGrid, Cpu, Wrench, Brain } from 'lucide-react';
import type { TranslationType } from '../data/translations';

interface AboutProps {
  language: 'pt' | 'en';
  t: TranslationType;
}

export default function About({ language, t }: AboutProps) {
  const skillCategories = [
    {
      title: language === 'pt' ? 'IA, Dados & Machine Learning' : 'AI, Data & Machine Learning',
      icon: <Brain className="w-5 h-5 text-purple-500" />,
      skills: [
        'Python',
        language === 'pt' ? 'EDA & Estatística' : 'EDA & Statistics',
        'Machine Learning',
        'NLP',
        'Pandas & NumPy',
        'Matplotlib / Seaborn',
        'Scikit-learn',
        'PyArrow / Parquet',
        'LLMs & Prompt Engineering',
      ],
    },
    {
      title: 'Backend & DB',
      icon: <Cpu className="w-5 h-5 text-indigo-500" />,
      skills: ['Java', 'Spring Boot', 'Python', 'FastAPI / Flask', 'MySQL', 'REST APIs', 'JWT', 'JUnit'],
    },
    {
      title: 'Frontend',
      icon: <LayoutGrid className="w-5 h-5 text-primary" />,
      skills: ['React', 'HTML5/CSS3', 'TypeScript', 'Astro'],
    },
    {
      title: language === 'pt' ? 'Ferramentas & Soft Skills' : 'Tools & Soft Skills',
      icon: <Wrench className="w-5 h-5 text-emerald-500" />,
      skills: [
        'Git & GitHub',
        language === 'pt' ? 'IA aplicada' : 'Applied AI',
        'Scrum',
        language === 'pt' ? 'Liderança' : 'Leadership',
        language === 'pt' ? 'Resolução de Problemas' : 'Problem Solving',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 14 },
    },
  };

  return (
    <section id="about" className="py-24 bg-bg-card/50 border-y border-border-card">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-heading m-0 mb-4 text-text-title">
            {t.about.title}
          </h2>
          <div className="w-12 h-1 bg-primary rounded-full mx-auto" />
        </div>

        {/* Content Layout */}
        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Biography + Visual Timeline */}
          <div className="md:col-span-3 flex flex-col gap-6 text-left">
            <p className="text-base sm:text-lg leading-relaxed text-text-body m-0">
              {t.about.p1}
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-text-body m-0">
              {t.about.p2}
            </p>

            {/* Visual Timeline */}
            <div className="pt-4">
              <h3 className="text-xl font-bold tracking-tight font-heading m-0 mb-6 text-text-title">
                {t.about.timelineTitle}
              </h3>
              <div className="relative pl-6 border-l-2 border-border-card flex flex-col gap-5">
                {t.about.timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span
                      className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border-2 ${
                        item.highlight
                          ? 'bg-primary border-primary shadow-[0_0_10px_rgba(249,115,22,0.6)]'
                          : 'bg-bg-base border-primary/60'
                      }`}
                    />
                    <span
                      className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mb-1 ${
                        item.highlight
                          ? 'bg-primary/15 text-primary'
                          : 'bg-bg-base text-text-body border border-border-card'
                      }`}
                    >
                      {item.period}
                    </span>
                    <h4 className="text-base font-bold text-text-title font-heading m-0">
                      {item.role}
                    </h4>
                    <p className="text-sm text-text-body m-0 mt-0.5">{item.org}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Cards */}
          <div className="md:col-span-2 flex flex-col gap-6 text-left">
            <h3 className="text-xl font-bold tracking-tight font-heading m-0 text-text-title">
              {t.about.skillsTitle}
            </h3>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="flex flex-col gap-4"
            >
              {skillCategories.map((category) => (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className="p-5 rounded-2xl bg-bg-card border border-border-card shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-3.5">
                    {category.icon}
                    <h4 className="text-sm font-bold uppercase tracking-wider font-heading m-0 text-text-title">
                      {category.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-bg-base border border-border-card text-text-body hover:border-primary/30 hover:text-primary transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
