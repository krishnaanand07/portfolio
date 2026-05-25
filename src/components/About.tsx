'use client';
import { m } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <m.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[var(--color-accent-light)] text-sm block mb-2">01. Background</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About Me</h2>
        </m.div>

        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5">
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-start-1 md:col-end-2 md:row-start-1 md:row-end-3 glass-panel rounded-2xl p-6 sm:p-10 flex flex-col justify-center hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300 bg-white"
          >
            <h3 className="text-2xl font-semibold mb-5">Summary</h3>
            <p className="text-[var(--color-text-medium)] text-base mb-4">
              I am a detail-oriented Computer Science Engineering student based in Hyderabad, passionate about uncovering hidden insights within structural and unstructural datasets.
            </p>
            <p className="text-[var(--color-text-medium)] text-base">
              My methodology focuses on creating end-to-end applications where ML models aren't just trained, but deployed with highly intuitive and usable frontends.
            </p>
          </m.div>

          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center group hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300 bg-white"
          >
            <span className="font-mono text-5xl font-extrabold text-[var(--color-text-pure)] mb-2 group-hover:scale-110 group-hover:-rotate-2 group-hover:text-[var(--color-accent)] transition-all duration-400">8.37</span>
            <span className="text-sm text-[var(--color-text-low)]">CGPA score at Anurag University</span>
          </m.div>

          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center group hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300 bg-white"
          >
            <span className="font-mono text-5xl font-extrabold text-[var(--color-text-pure)] mb-2 group-hover:scale-110 group-hover:-rotate-2 group-hover:text-[var(--color-accent)] transition-all duration-400">02+</span>
            <span className="text-sm text-[var(--color-text-low)]">Production-ready ML applications</span>
          </m.div>

          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-start-1 md:col-span-2 glass-panel rounded-2xl p-6 sm:p-10 bg-[radial-gradient(circle_at_top_right,var(--color-accent-glow)_0%,transparent_100%)] hover:border-[var(--color-accent)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-300 bg-white"
          >
            <h3 className="text-xl font-semibold mb-4">Goals</h3>
            <ul className="text-[var(--color-text-medium)] text-sm grid sm:grid-cols-2 gap-y-2 gap-x-8 list-disc pl-4">
              <li>Become a skilled Data Scientist and AI Engineer</li>
              <li>Strengthen problem-solving and DSA skills using Java</li>
              <li>Build real-world AI and Machine Learning projects</li>
              <li>Gain expertise in Data Analysis, ML, and AI technologies</li>
              <li>Develop full-stack and AI-powered applications</li>
              <li>Continuously learn modern tools and emerging technologies</li>
              <li>Improve analytical thinking and coding efficiency</li>
              <li>Create data-driven solutions for real-world problems.</li>
            </ul>
          </m.div>
        </div>
      </div>
    </section>
  );
}
