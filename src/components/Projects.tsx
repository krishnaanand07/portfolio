'use client';
import { m } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    category: 'Streamlit Application / Machine Learning',
    title: 'AutoML Streamlit Dashboard',
    description: 'Designed and deployed an end-to-end AutoML web interface that processes arbitrary Kaggle datasets. It handles structural pipelines seamlessly, automating preprocessing, cleaning, model evaluation, and predictions.',
    bullets: [
      'Implemented dynamic classification vs. regression prediction pathways.',
      'Engineered pipelines with ColumnTransformer to automatically address missing records and hot-encode vectors.',
      'Trained and benchmarked models including Gradient Boosting, Random Forests, and Linear Regressors.'
    ],
    tags: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'Git'],
    demoUrl: 'https://dataset-automl-app.streamlit.app',
    githubUrl: 'https://github.com/krishnaanand07/dataset-automl-streamlit-app'
  },
  {
    category: 'Analytical Case Study / Visualization',
    title: 'Netflix Content Analysis (EDA)',
    description: 'A deep dive into Netflix\'s global catalogue trends. Cleaned structural information to extract geographic, genre-related, and age-suitability ratings trends.',
    bullets: [
      'Synthesized metrics with Matplotlib & Seaborn to highlight platform composition shifts over time.',
      'Converted insights into recommendations for content optimization and regional accessibility strategies.'
    ],
    tags: ['Python', 'Pandas', 'Seaborn', 'Matplotlib'],
    demoUrl: null,
    githubUrl: 'https://github.com/krishnaanand07/Netflix-EDA'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[var(--color-accent-light)] text-sm block mb-2">03. Selected Work</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Projects</h2>
        </m.div>

        <div className="flex flex-col gap-10">
          {projects.map((proj, idx) => (
            <m.article 
              key={proj.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-panel bg-white rounded-2xl p-6 sm:p-8 md:p-12 hover:border-[var(--color-accent)] hover:scale-[1.02] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300 group"
            >
              <span className="font-mono text-[var(--color-text-low)] text-xs md:text-sm uppercase tracking-wider mb-3 block">
                {proj.category}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-5">{proj.title}</h3>
              <p className="text-[var(--color-text-medium)] text-lg mb-6 max-w-4xl">
                {proj.description}
              </p>
              <ul className="flex flex-col gap-3 mb-8">
                {proj.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3 text-[var(--color-text-medium)] group-hover:text-[var(--color-text-pure)] group-hover:translate-x-1.5 transition-all duration-300">
                    <ArrowRight size={18} className="text-[var(--color-accent-light)] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-8">
                {proj.tags.map(tag => (
                  <span key={tag} className="font-mono text-[0.78rem] bg-black/5 dark:bg-white/5 border border-[var(--color-border-light)] text-[var(--color-text-medium)] px-3 py-1.5 rounded-md hover:bg-[var(--color-accent-glow)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent-light)] hover:-translate-y-0.5 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4">
                {proj.demoUrl && (
                  <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-text-pure)] text-[var(--color-background)] text-sm font-semibold rounded-lg hover:-translate-y-1 hover:scale-105 shadow-md hover:shadow-xl hover:shadow-[var(--color-accent-glow)] transition-all duration-300">
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent border border-[var(--color-border-light)] text-[var(--color-text-high)] text-sm font-semibold rounded-lg hover:bg-[var(--color-background)] hover:border-[var(--color-text-pure)] hover:-translate-y-1 hover:scale-105 hover:shadow-md transition-all duration-300">
                    GitHub <FaGithub size={16} />
                  </a>
                )}
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}
