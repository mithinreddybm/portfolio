"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Linkedin, 
  Github, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Portfolio() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error', message?: string }>({ type: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      if (res.ok) {
        setStatus({ type: 'success', message: 'Message sent! I will get back to you soon.' });
        setFormState({ name: '', email: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Something went wrong. Please try again later.' });
    }
  };

  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-links glass">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-gradient" style={{ fontSize: '4rem', marginBottom: '1rem', fontWeight: 800 }}>
            Mithin Reddy B M
          </h1>
          <p style={{ fontSize: '1.5rem', opacity: 0.8, maxWidth: '800px', margin: '0 auto 2rem' }}>
            AI Engineer @ Infosys | Building Scalable AI Solutions for Digital Transformation
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a href="#contact" className="btn-primary">Get In Touch</a>
            <a href="https://www.linkedin.com/in/mithinbm" target="_blank" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--accent)', color: 'var(--accent)' }}>
              View LinkedIn
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about">
        <motion.div {...fadeInUp}>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Summary</h2>
          <div className="glass" style={{ padding: '2.5rem' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
              Working as an AI Engineer at Infosys, contributing to the development of RAG-based applications for client EY for their SOP documents using Python, Azure OpenAI, Azure Cosmos DB, and the Milvus vector database.
            </p>
            <p style={{ fontSize: '1.1rem' }}>
              Innovative Systems Engineer with expertise in Generative AI, data extraction, RAG-based applications, and multilingual translation workflows. Skilled in designing scalable AI solutions, optimizing performance, and delivering measurable business impact through automation and intelligent systems.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section id="experience">
        <motion.h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2.5rem' }} {...fadeInUp}>Experience</motion.h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <motion.div className="glass" style={{ padding: '2rem' }} {...fadeInUp}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <div>
                <h3>Systems Engineer - Gen AI</h3>
                <h4 style={{ color: 'var(--accent)' }}>Infosys BPM</h4>
              </div>
              <span style={{ opacity: 0.6 }}>Dec 2024 - Present</span>
            </div>
            <ul style={{ paddingLeft: '1.2rem', opacity: 0.8 }}>
              <li>Developing RAG based application using Azure OpenAI and FAISS vector data store.</li>
              <li>Chunked PDF documents, converted them into embeddings, and stored in vector databases.</li>
              <li>Collaborated with cross-functional teams to ensure seamless integration and functionality.</li>
            </ul>
          </motion.div>

          <motion.div className="glass" style={{ padding: '2rem' }} {...fadeInUp}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <div>
                <h3>Data Analyst</h3>
                <h4 style={{ color: 'var(--accent)' }}>Milaap</h4>
              </div>
              <span style={{ opacity: 0.6 }}>Sep 2021 - Feb 2023</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <motion.h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2.5rem' }} {...fadeInUp}>Skills & Expertise</motion.h2>
        <motion.div 
          className="glass" 
          style={{ padding: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {['Python', 'RAG', 'AI Agents', 'Azure AI', 'Generative AI', 'AWS', 'Postman API', 'Agentic AI', 'Azure OpenAI', 'Faiss', 'Cosmos DB', 'Milvus'].map(skill => (
            <motion.span key={skill} className="skill-tag" variants={fadeInUp}>
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </section>

      {/* Education & Certs */}
      <section>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <motion.div {...fadeInUp}>
            <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Education</h2>
            <div className="glass" style={{ padding: '1.5rem' }}>
              <p style={{ fontWeight: 600 }}>M. S. RAMAIAH UNIVERSITY OF APPLIED SCIENCES</p>
              <p style={{ opacity: 0.7 }}>MTech, Data science and engineering</p>
              <p style={{ fontSize: '0.9rem', opacity: 0.5 }}>2023 - 2024</p>
              <hr style={{ margin: '1rem 0', opacity: 0.1 }} />
              <p style={{ fontWeight: 600 }}>REVA University</p>
              <p style={{ opacity: 0.7 }}>BTech</p>
              <p style={{ fontSize: '0.9rem', opacity: 0.5 }}>2017 - 2021</p>
            </div>
          </motion.div>

          <motion.div {...fadeInUp}>
            <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Certifications</h2>
            <div className="glass" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18} color="var(--accent)"/> Azure AI Fundamentals</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18} color="var(--accent)"/> Azure Data Fundamentals</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18} color="var(--accent)"/> Machine learning using python</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Award size={18} color="var(--accent)"/> Excel Skills for Business</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <motion.div {...fadeInUp} className="glass" style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>Get In Touch</h2>
          <p style={{ textAlign: 'center', opacity: 0.7, marginBottom: '2.5rem' }}>
            Have a project in mind or want to discuss AI solutions? Drop a message!
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                className="form-control" 
                required 
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                className="form-control" 
                required 
                value={formState.email}
                onChange={e => setFormState({...formState, email: e.target.value})}
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea 
                className="form-control" 
                rows={5} 
                required 
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                placeholder="How can I help you?"
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
              disabled={status.type === 'loading'}
            >
              {status.type === 'loading' ? 'Sending...' : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>

            {status.type === 'success' && (
              <div style={{ marginTop: '1.5rem', color: '#4ade80', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <CheckCircle2 size={18}/> {status.message}
              </div>
            )}
            {status.type === 'error' && (
              <div style={{ marginTop: '1.5rem', color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <AlertCircle size={18}/> {status.message}
              </div>
            )}
          </form>
        </motion.div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Mithin Reddy B M. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem' }}>AI Engineer | Digital Transformation Specialist</p>
      </footer>
    </main>
  );
}
