'use client';
import { m } from 'framer-motion';

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          
          {/* Education Timeline */}
          <div>
            <m.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <span className="font-mono text-[var(--color-accent-light)] text-sm block mb-2">04. Education</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Academic Timeline</h2>
            </m.div>

            <m.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel bg-white p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[var(--color-accent)] to-emerald-400 group-hover:w-2 transition-all duration-300" />
              <div className="mb-4">
                <span className="font-mono text-sm text-[var(--color-accent-light)] mb-1 block">2023 — 2027</span>
                <h3 className="text-2xl font-bold mb-1">B.Tech in Computer Science</h3>
                <span className="text-[var(--color-text-medium)] font-medium">Specialization in Data Science</span>
              </div>
              <p className="font-semibold mb-3 text-[var(--color-text-pure)]">Anurag University, Hyderabad</p>
              <p className="text-[var(--color-text-medium)] mb-6 text-sm leading-relaxed">
                Focusing on modern data structures, computational statistics, mathematical optimization, and machine learning models.
              </p>
              <div className="inline-flex items-center gap-3 bg-black/5 dark:bg-white/5 py-2 px-4 rounded-lg border border-[var(--color-border-light)]">
                <span className="text-[var(--color-text-medium)] text-sm">Current CGPA</span>
                <span className="font-mono font-bold text-[var(--color-accent-light)]">8.37 / 10.0</span>
              </div>
            </m.div>
          </div>

          {/* Certifications */}
          <div>
            <m.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-12"
            >
              <span className="font-mono text-[var(--color-accent-light)] text-sm block mb-2">05. Recognition</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Certifications</h2>
            </m.div>

            <m.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-panel bg-white p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-pink-500 to-[var(--color-accent)] group-hover:w-2 transition-all duration-300" />
              <div className="mb-4">
                <span className="font-mono text-sm text-[var(--color-accent-light)] mb-1 block">Naresh i Technologies</span>
                <h3 className="text-2xl font-bold mb-1">Data Science Certification</h3>
              </div>
              <p className="text-[var(--color-text-medium)] mb-6 text-sm leading-relaxed">
                An industry-focused, intensive training program certifying capabilities across multiple engineering disciplines.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'ML Pipelines', 'Statistics', 'Data Analysis'].map(chip => (
                  <span key={chip} className="text-xs font-semibold px-3 py-1.5 bg-black/5 dark:bg-white/5 rounded-full text-[var(--color-text-high)] border border-[var(--color-border-light)] group-hover:border-[var(--color-text-pure)] transition-colors">
                    {chip}
                  </span>
                ))}
              </div>
            </m.div>
          </div>

        </div>
      </div>
    </section>
  );
}
