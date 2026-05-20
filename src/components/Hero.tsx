'use client';
import { useState, useEffect, useRef } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { m } from 'framer-motion';

const phrases = [
  'Machine Learning.',
  'Exploratory Data Analysis.',
  'Streamlit Applications.',
  'Statistical Modeling.',
  'Automated ML Pipelines.'
];

export default function Hero() {
  const [text, setText] = useState('');
  // All mutable typewriter state in a single ref — zero re-renders for internal state
  const state = useRef({ phraseIdx: 0, charIdx: 0, deleting: false, pausing: false });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const s = state.current;
      const phrase = phrases[s.phraseIdx % phrases.length];

      if (s.pausing) {
        s.pausing = false;
        s.deleting = true;
        timer = setTimeout(tick, 1800);
        return;
      }

      if (!s.deleting) {
        s.charIdx++;
        setText(phrase.slice(0, s.charIdx));
        if (s.charIdx === phrase.length) {
          s.pausing = true;
          timer = setTimeout(tick, 1800);
        } else {
          timer = setTimeout(tick, 70);
        }
      } else {
        s.charIdx--;
        setText(phrase.slice(0, s.charIdx));
        if (s.charIdx === 0) {
          s.deleting = false;
          s.phraseIdx++;
          timer = setTimeout(tick, 400);
        } else {
          timer = setTimeout(tick, 30);
        }
      }
    };

    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="hero" className="min-h-screen grid md:grid-cols-[1.1fr_0.9fr] gap-20 items-center relative z-10 max-w-7xl mx-auto px-8 pt-36 pb-20">
      <m.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-[620px]"
      >
        <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-high)] py-1.5 px-3.5 bg-black/5 dark:bg-white/5 border border-[var(--color-border-light)] rounded-full mb-8 hover:scale-105 transition-transform cursor-default">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" />
          Available for Data Science Internships
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-extrabold leading-[1.1] tracking-tight mb-5 text-[var(--color-text-pure)]">
          Krishna Anand <br />
          <span className="gradient-text">Chauhan</span>
        </h1>
        
        <div className="font-mono text-lg text-[var(--color-text-medium)] mb-6 h-7">
          <span className="text-[var(--color-text-low)]">specialized in </span>
          <span className="text-[var(--color-accent-light)]">{text}</span>
          <span className="animate-[pulse_0.8s_steps(2,start)_infinite] text-[var(--color-text-low)]">_</span>
        </div>
        
        <p className="text-lg text-[var(--color-text-medium)] mb-10 max-w-[500px] leading-relaxed">
          Computer Science Engineering student specializing in Data Science. I bridge the gap between heavy datasets and elegant, interactive analytical solutions.
        </p>
        
        <div className="flex flex-wrap gap-4 mb-12">
          <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-text-pure)] text-[var(--color-background)] font-semibold rounded-lg shadow-lg hover:-translate-y-1 hover:scale-105 hover:shadow-xl hover:shadow-[var(--color-accent-glow)] active:translate-y-0 transition-all duration-300">
            View Projects <ArrowRight size={18} />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-[var(--color-text-high)] border border-[var(--color-border-light)] font-semibold rounded-lg hover:bg-[var(--color-background)] hover:border-[var(--color-text-pure)] hover:-translate-y-1 hover:scale-105 hover:shadow-md transition-all duration-300">
            Get in Touch
          </a>
        </div>
        
        <div className="flex gap-4">
          <a href="https://github.com/krishnaanand07" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 border border-[var(--color-border-light)] rounded-md text-[var(--color-text-medium)] bg-[var(--color-card)] hover:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)] hover:-translate-y-1.5 hover:scale-110 hover:rotate-6 shadow-sm hover:shadow-lg transition-all duration-300" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/krishna-anand-chauhan-01a02828a" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 border border-[var(--color-border-light)] rounded-md text-[var(--color-text-medium)] bg-[var(--color-card)] hover:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)] hover:-translate-y-1.5 hover:scale-110 hover:-rotate-6 shadow-sm hover:shadow-lg transition-all duration-300" aria-label="LinkedIn">
            <FaLinkedinIn size={20} />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=krishnaanandchauhan9@gmail.com" target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 border border-[var(--color-border-light)] rounded-md text-[var(--color-text-medium)] bg-[var(--color-card)] hover:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)] hover:-translate-y-1.5 hover:scale-110 hover:rotate-6 shadow-sm hover:shadow-lg transition-all duration-300" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </m.div>

      <m.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="hidden md:block w-full"
      >
        <div className="bg-[#0f172a] border border-black/10 rounded-xl overflow-hidden font-mono shadow-2xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.3)]">
          <div className="flex items-center px-5 py-4 bg-[#1e293b] border-b border-white/5">
            <div className="flex gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="ml-5 text-xs text-slate-400">bash — profile.py</span>
          </div>
          <div className="p-6 text-sm leading-relaxed text-slate-50">
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              <span className="text-indigo-400">import</span> dataset
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              <span className="text-indigo-400">from</span> skills <span className="text-indigo-400">import</span> ML, EDA, AutoML
            </p>
            <br />
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              <span className="text-slate-500"># Current Profile status</span>
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              developer = {'{'}
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-300">"Name"</span>: <span className="text-emerald-400">"Krishna Anand"</span>,
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-300">"Major"</span>: <span className="text-emerald-400">"Data Science"</span>,
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-300">"Cgpa"</span>: <span className="text-emerald-400">"8.37 / 10"</span>,
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-indigo-300">"Status"</span>: <span className="text-emerald-400">"Open to Internships"</span>
            </p>
            <p className="pl-2 border-l-2 border-transparent hover:border-indigo-400 hover:bg-white/5 transition-colors group cursor-default">
              {'}'}
            </p>
          </div>
        </div>
      </m.div>
    </section>
  );
}
