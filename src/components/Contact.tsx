'use client';
import { useState } from 'react';
import { m } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { submitContactForm } from '@/app/actions/contact';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    
    const result = await submitContactForm(formData);
    
    setIsSubmitting(false);
    
    if (result.success) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } else {
      setErrorMsg(result.error || 'Failed to send message.');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <m.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="glass-panel bg-white p-6 sm:p-10 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden"
        >
          {/* Decorative glow inside card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[var(--color-accent-glow)] blur-[60px] rounded-full pointer-events-none" />

          <div className="text-center mb-16 relative z-10">
            <span className="font-mono text-[var(--color-accent-light)] text-sm block mb-4">06. Next Step</span>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-6">Let's build something insightful</h2>
            <p className="text-[var(--color-text-medium)] text-lg max-w-2xl mx-auto">
              I am looking for internship roles. If you have an open position, an exciting dataset to work on, or just want to say hi, my inbox is open.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-16 relative z-10">
            {/* Contact Info Sidebar */}
            <div className="flex flex-col justify-between gap-12">
              <div className="flex flex-col gap-8">
                <a 
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=krishnaanandchauhan9@gmail.com"
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--color-border-light)] flex items-center justify-center text-[var(--color-text-medium)] group-hover:bg-[var(--color-accent)] group-hover:text-white group-hover:border-[var(--color-accent)] group-hover:scale-110 transition-all duration-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-[var(--color-text-medium)] font-medium mb-1">Email</span>
                    <span className="block font-semibold text-[var(--color-text-high)] group-hover:text-[var(--color-accent)] transition-colors">krishnaanandchauhan9@gmail.com</span>
                  </div>
                </a>
                
                <a 
                  href="https://wa.me/918839096768"
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--color-border-light)] flex items-center justify-center text-[var(--color-text-medium)] group-hover:bg-[var(--color-accent)] group-hover:text-white group-hover:border-[var(--color-accent)] group-hover:scale-110 transition-all duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-[var(--color-text-medium)] font-medium mb-1">Phone</span>
                    <span className="block font-semibold text-[var(--color-text-high)] group-hover:text-[var(--color-accent)] transition-colors">+91 88390 96768</span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-black/5 dark:bg-white/5 border border-[var(--color-border-light)] flex items-center justify-center text-[var(--color-text-medium)]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-[var(--color-text-medium)] font-medium mb-1">Location</span>
                    <span className="block font-semibold text-[var(--color-text-high)]">Hyderabad, India</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="https://github.com/krishnaanand07" target="_blank" rel="noreferrer" aria-label="GitHub Profile" className="flex items-center justify-center w-12 h-12 rounded-lg bg-black/5 border border-[var(--color-border-light)] text-[var(--color-text-medium)] hover:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)] hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-sm hover:shadow-md">
                  <FaGithub size={22} />
                </a>
                <a href="https://linkedin.com/in/krishna-anand-chauhan-01a02828a" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile" className="flex items-center justify-center w-12 h-12 rounded-lg bg-black/5 border border-[var(--color-border-light)] text-[var(--color-text-medium)] hover:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)] hover:-translate-y-1 hover:scale-110 transition-all duration-300 shadow-sm hover:shadow-md">
                  <FaLinkedinIn size={22} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#f8fafc] border border-[var(--color-border-light)] rounded-2xl p-8 shadow-inner">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-semibold text-[var(--color-text-high)]">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="John Doe"
                      className="px-4 py-3 rounded-lg border border-gray-300 bg-white text-[var(--color-text-high)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-light)] focus:border-transparent transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-semibold text-[var(--color-text-high)]">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                      className="px-4 py-3 rounded-lg border border-gray-300 bg-white text-[var(--color-text-high)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-light)] focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-semibold text-[var(--color-text-high)]">Message</label>
                  <textarea 
                    id="message" 
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Hello Krishna, I'd like to talk about..."
                    className="px-4 py-3 rounded-lg border border-gray-300 bg-white text-[var(--color-text-high)] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-light)] focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="group flex items-center justify-center gap-2 w-full py-4 bg-[var(--color-text-pure)] text-white font-bold rounded-lg hover:bg-[var(--color-accent)] hover:-translate-y-1 hover:shadow-lg disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none transition-all duration-300"
                >
                  {isSubmitting ? (
                    <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : submitted ? (
                    'Message Sent!'
                  ) : (
                    <>
                      Send Message
                      <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
                {submitted && (
                  <p className="text-emerald-600 text-sm text-center font-medium mt-2">
                    Thanks for reaching out! Your message has been saved to the database.
                  </p>
                )}
                {errorMsg && (
                  <p className="text-red-500 text-sm text-center font-medium mt-2">
                    {errorMsg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
