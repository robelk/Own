/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Layers, 
  Cpu, 
  Globe, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink, 
  CheckCircle2, 
  Terminal,
  Database,
  Layout,
  Server,
  Smartphone,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'wordpress' | 'tools';
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-wp-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">
            W
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">DevExpert</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-wp-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-wp-dark text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium text-slate-600"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                className="bg-wp-blue text-white px-5 py-3 rounded-xl text-center font-medium"
                onClick={() => setIsOpen(false)}
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-wp-blue/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-wp-blue/10 text-wp-blue text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-wp-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-wp-blue"></span>
              </span>
              Available for new projects
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
              Crafting Premium <span className="text-wp-blue">WordPress</span> Experiences.
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              10 years of expertise in building high-performance, scalable, and secure WordPress solutions. From custom theme development to complex plugin architectures.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="bg-wp-blue text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-wp-blue/20 transition-all flex items-center gap-2"
              >
                View My Work <ChevronRight size={18} />
              </a>
              <a 
                href="#contact" 
                className="bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all"
              >
                Let's Talk
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-slate-400">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">10+</span>
                <span className="text-xs uppercase tracking-widest font-semibold">Years Exp.</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">250+</span>
                <span className="text-xs uppercase tracking-widest font-semibold">Projects</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-900">99%</span>
                <span className="text-xs uppercase tracking-widest font-semibold">Success Rate</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl border border-slate-100">
              <img 
                src="https://picsum.photos/seed/developer/800/600" 
                alt="Developer workspace" 
                className="rounded-2xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Floating UI Elements */}
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Core Web Vitals</p>
                    <p className="text-sm font-bold text-slate-900">Optimized</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-wp-dark p-4 rounded-2xl shadow-xl text-white hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-wp-blue/20 text-wp-blue rounded-full flex items-center justify-center">
                    <Terminal size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Latest Commit</p>
                    <p className="text-xs font-mono">wp-config.php updated</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative background elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-200 rounded-full opacity-50" />
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-slate-100 rounded-full opacity-30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills: Skill[] = [
    { name: 'WordPress Core', level: 95, category: 'wordpress' },
    { name: 'PHP / MySQL', level: 90, category: 'backend' },
    { name: 'Theme Development', level: 98, category: 'wordpress' },
    { name: 'Plugin Development', level: 85, category: 'wordpress' },
    { name: 'React / Gutenberg', level: 80, category: 'frontend' },
    { name: 'WooCommerce', level: 92, category: 'wordpress' },
    { name: 'Tailwind CSS', level: 88, category: 'frontend' },
    { name: 'REST API', level: 85, category: 'backend' },
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-wp-blue uppercase tracking-[0.2em] mb-4">Expertise</h2>
          <p className="text-4xl font-bold text-slate-900">Technical Arsenal</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
            >
              <div className="flex justify-between items-end mb-4">
                <span className="font-bold text-slate-900">{skill.name}</span>
                <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-wp-blue group-hover:bg-blue-600 transition-colors"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-50 text-wp-blue rounded-2xl flex items-center justify-center mb-6">
              <Layout size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">UI/UX Design</h3>
            <p className="text-slate-500 text-sm">Pixel-perfect designs that are fully responsive and user-centric.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
              <Server size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Backend Logic</h3>
            <p className="text-slate-500 text-sm">Robust PHP architectures and optimized database queries.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Cpu size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Performance</h3>
            <p className="text-slate-500 text-sm">Lightning-fast load times and high Core Web Vitals scores.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <Globe size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">SEO Ready</h3>
            <p className="text-slate-500 text-sm">Semantic HTML and schema markup for better search visibility.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Eco-Commerce Platform",
      description: "A high-performance WooCommerce store with custom product builders and advanced filtering.",
      tags: ["WooCommerce", "PHP", "Tailwind"],
      image: "https://picsum.photos/seed/shop/600/400",
      link: "#"
    },
    {
      id: 2,
      title: "LMS for Tech Academy",
      description: "Custom Learning Management System built on WordPress with progress tracking and quiz modules.",
      tags: ["LMS", "Custom Plugin", "React"],
      image: "https://picsum.photos/seed/learn/600/400",
      link: "#"
    },
    {
      id: 3,
      title: "Real Estate Portal",
      description: "A complex property listing site with Google Maps integration and custom search parameters.",
      tags: ["REST API", "Maps", "WP Core"],
      image: "https://picsum.photos/seed/house/600/400",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold text-wp-blue uppercase tracking-[0.2em] mb-4">Portfolio</h2>
            <p className="text-4xl font-bold text-slate-900">Featured Projects</p>
          </div>
          <p className="text-slate-500 max-w-md">
            A selection of my recent work, showcasing custom WordPress development and complex integrations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <a href={project.link} className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                    View Project <ExternalLink size={14} />
                  </a>
                </div>
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-wp-blue transition-colors">{project.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="text-wp-blue font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all">
            See All Case Studies <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-wp-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-wp-blue/5 -skew-x-12 translate-x-1/4" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-sm font-bold text-wp-blue uppercase tracking-[0.2em] mb-6">Contact</h2>
            <h3 className="text-5xl font-bold mb-8 leading-tight">Let's build something <span className="text-wp-blue italic">exceptional</span> together.</h3>
            <p className="text-slate-400 text-lg mb-12 max-w-lg">
              Whether you have a specific project in mind or just want to explore possibilities, I'm here to help you scale your WordPress presence.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-wp-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Email Me</p>
                  <p className="text-lg font-medium">hello@wpexpert.dev</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-wp-blue">
                  <Globe size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Location</p>
                  <p className="text-lg font-medium">Remote / Worldwide</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-wp-blue transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-wp-blue transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-12 text-slate-900 shadow-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-wp-blue/20 focus:border-wp-blue transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-wp-blue/20 focus:border-wp-blue transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Subject</label>
                <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-wp-blue/20 focus:border-wp-blue transition-all">
                  <option>Custom Theme Development</option>
                  <option>Plugin Development</option>
                  <option>Maintenance & Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-wp-blue/20 focus:border-wp-blue transition-all"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button className="w-full bg-wp-blue text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-wp-blue/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-wp-blue rounded flex items-center justify-center text-white font-bold text-sm">
            W
          </div>
          <span className="font-bold text-slate-900 tracking-tight">DevExpert</span>
        </div>
        
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} WordPress Expert Portfolio. Built with React & Tailwind.
        </p>
        
        <div className="flex gap-8">
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-wp-blue transition-colors">Privacy</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-wp-blue transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-wp-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
