'use client';
import { m } from 'framer-motion';

const skillsData = [
  {
    num: '/01',
    title: 'Languages',
    skills: ['Python']
  },
  {
    num: '/02',
    title: 'Libraries',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn']
  },
  {
    num: '/03',
    title: 'Data Science',
    skills: ['EDA (Exploratory Data Analysis)', 'Statistics', 'Classification & Regression', 'Pipelines & ColumnTransformers']
  },
  {
    num: '/04',
    title: 'Tools & Cloud',
    skills: ['Git & GitHub', 'Streamlit', 'Tableau']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[var(--color-accent-light)] text-sm block mb-2">02. Stack</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Technical Capabilities</h2>
        </m.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillsData.map((category, idx) => (
            <m.div 
              key={category.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel bg-white rounded-2xl p-6 sm:p-8 flex flex-col gap-6 hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300"
            >
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[var(--color-text-low)] text-sm">{category.num}</span>
                <h3 className="text-xl font-semibold text-[var(--color-text-pure)]">{category.title}</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {category.skills.map(skill => (
                  <li key={skill} className="flex items-center gap-2 text-[var(--color-text-medium)] text-[0.92rem] hover:text-[var(--color-text-pure)] hover:translate-x-1.5 transition-all duration-300">
                    <span className="w-1 h-1 rounded-full bg-[var(--color-accent-light)] shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
