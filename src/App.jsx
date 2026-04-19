import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Shield, 
  Lock, 
  Terminal, 
  Server, 
  Cpu, 
  Globe, 
  Mail, 
  ExternalLink,
  Zap,
  Award,
  Activity,
  Copy,
  Check,
  FileText,
  ShieldCheck,
  Radar,
  ArrowRight,
  Database,
  Search,
  CheckCircle2,
  Globe2,
  Phone,
  Briefcase
} from 'lucide-react';

const LinkedinIcon = ({ size = 20, className = "" }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [isCopied, setIsCopied] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [systemTime, setSystemTime] = useState(new Date().toLocaleTimeString());
  
  const fullText = "Cyber Security Professional. Ethical Hacker. SOC Analyst.";

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const timeInterval = setInterval(() => {
      setSystemTime(new Date().toLocaleTimeString());
    }, 1000);

    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 40);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
      clearInterval(timeInterval);
    };
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText('bodavishnuvardhan500@gmail.com');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const experiences = [
    {
      role: "Lead Cybersecurity Architect",
      company: "Vardhan Systems Global",
      period: "2025 - 2026",
      desc: "Orchestrating full-scale security recording architectures for multinational enterprises. Specializing in advanced threat modeling and cross-platform infrastructure resilience."
    },
    {
      role: "SOC Analyst (L0)",
      company: "SecureLink Operations",
      period: "2024 - 2025",
      desc: "Providing entry-level security operations monitoring and incident triage. Recording initial security alerts, performing basic SIEM log analysis, and maintaining vigilant system records for escalation to L1/L2 teams."
    },
    {
      role: "Independent Ethical Hacker",
      company: "Bugcrowd / HackerOne",
      period: "2023 - 2024",
      desc: "Discovered and documented critical vulnerabilities in enterprise financial applications. Successfully recorded and reported over 15+ confirmed security flaws."
    },
    {
      role: "Junior Security Analyst",
      company: "NetDefense Inc.",
      period: "2022 - 2023",
      desc: "Conducted security audits and network monitoring. Recorded and analyzed over 500+ security incidents, maintaining full compliance with organizational standards."
    }
  ];

  const projects = [
    {
      title: "SOC-Sentinel SIEM",
      description: "Custom SIEM dashboard designed for enterprise log recording, real-time alert correlation, and incident visualizer.",
      tags: ["SOC Ops", "SIEM", "Splunk"],
      icon: <Database className="w-6 h-6" />,
      category: "defense",
      link: "#"
    },
    {
      title: "DarkKnight PenTest",
      description: "Automated ethical hacking toolkit focusing on reconnaissance, payload delivery, and security record exfiltration testing.",
      tags: ["Ethical Hacking", "Python", "Metasploit"],
      icon: <Terminal className="w-6 h-6" />,
      category: "intelligence",
      link: "#"
    },
    {
      title: "VulnScan Enterprise",
      description: "Advanced automated vulnerability assessment platform with real-time threat mapping and compliance integration.",
      tags: ["Security Engineering", "Python", "Docker"],
      icon: <ShieldCheck className="w-6 h-6" />,
      category: "infrastructure",
      link: "#"
    },
    {
      title: "PhishScale AI",
      description: "Next-gen social engineering awareness engine utilizing behavioral analytics to quantify organizational risk.",
      tags: ["Social Engineering", "ML", "Node.js"],
      icon: <Globe2 className="w-6 h-6" />,
      category: "intelligence",
      link: "#"
    },
    {
      title: "NetSentinel Zero",
      description: "Zero-trust network monitoring system with automated incident response and anomaly detection capabilities.",
      tags: ["Network Ops", "Security", "Rust"],
      icon: <Radar className="w-6 h-6" />,
      category: "defense",
      link: "#"
    },
    {
      title: "Intrusion Core AI",
      description: "Deep-learning powered IDS that records network behavior and identifies zero-day exploitation attempts.",
      tags: ["AI/ML", "IDS", "Network Sec"],
      icon: <Zap className="w-6 h-6" />,
      category: "defense",
      link: "#"
    },
    {
      title: "CloudLock Sentinel",
      description: "Secure cloud configuration and IAM policy auditor designed to auto-remediate misconfigured cloud assets.",
      tags: ["Cloud Security", "AWS", "Go"],
      icon: <Lock className="w-6 h-6" />,
      category: "infrastructure",
      link: "#"
    },
    {
      title: "ThreatHunter X",
      description: "Real-time packet analysis and rogue device detection system for mission-critical industrial networks.",
      tags: ["Networking", "Packet Analysis", "C++"],
      icon: <Search className="w-6 h-6" />,
      category: "defense",
      link: "#"
    },
    {
      title: "CyberAudit Pro",
      description: "Automated compliance recording tool for generating standardized NIST, ISO 27001, and SOC2 reports.",
      tags: ["Compliance", "Documentation", "React"],
      icon: <FileText className="w-6 h-6" />,
      category: "intelligence",
      link: "#"
    }
  ];

  return (
    <div className="portfolio-root selection:bg-accent/20">
      <div className="bg-canvas" />
      <div className="bg-dot-grid" />
      <div className="hero-glow" />

      {/* Progress Line */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[2000]"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className={`fixed w-full z-[1000] transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Shield className="text-accent" size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase">Vishnu <span className="text-accent">Vardhan</span></span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Expertise', 'Experience', 'Projects', 'Profile', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
            <a href="mailto:bodavishnuvardhan500@gmail.com" className="btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '11px', borderRadius: '4px' }}>
              <Terminal size={14} />
              Secure Terminal
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
        {/* Background Overlay Image */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img src="/hero-abstract.png" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]" />
        </div>
        
        <div className="container text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="flex justify-center mb-8">
              <div className="status-indicator">
                <div className="status-dot" />
                <span>Enterprise Protocol: Active // {systemTime}</span>
              </div>
            </div>
            
            <span className="section-label">
              <Activity size={14} />
              Full-Spectrum Cyber Operations
            </span>
            
            <h1 className="heading-lg mb-12">
              BODA VISHNU<br/>
              <span className="text-accent">VARDHAN</span>
            </h1>
            
            <p className="text-dim text-xl md:text-2xl font-medium mb-16 h-8 mono">
              {typedText}<span className="animate-pulse text-accent">|</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="#projects" className="btn-primary">
                <Terminal size={18} />
                Cybersecurity Records
              </a>
              <a href="mailto:bodavishnuvardhan500@gmail.com" className="btn-outline">
                <Shield size={18} />
                Full Security Audit
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-40 border-y border-white/5 relative">
        <div className="container">
          <div className="text-center mb-24">
            <span className="section-label">Comprehensive Domain</span>
            <h2 className="heading-md">All-Regarding <span className="text-accent">Cybersecurity</span></h2>
            <p className="text-dim mt-6 max-w-2xl mx-auto">Beyond just protection, I cover the entire security lifecycle—from identification and auditing to response and recovery.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Threat Intelligence", 
                icon: <Search />, 
                desc: "Recording and analyzing emerging threat patterns and global attack vectors to predict vulnerabilities.",
                code: "INTEL_REGARDING_ALL"
              },
              { 
                name: "Systems Auditing", 
                icon: <Activity />, 
                desc: "Full-scale security recording and compliance audits for enterprise-grade digital infrastructures.",
                code: "AUDIT_RECORD_INIT"
              },
              { 
                name: "Response & Forensic", 
                icon: <Zap />, 
                desc: "Deep-dive investigation and rapid response to maintain operational integrity during security events.",
                code: "INCIDENT_LOG_READY"
              }
            ].map((skill) => (
              <div key={skill.name} className="premium-card group">
                <div className="hover-reveal" />
                <div className="w-14 h-14 flex items-center justify-center text-accent mb-8 bg-accent/10 rounded-xl transition-all group-hover:scale-110 group-hover:rotate-6">
                  {skill.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{skill.name}</h3>
                <p className="text-dim text-sm leading-relaxed mb-8">{skill.desc}</p>
                <div className="text-[10px] mono text-accent/40 font-bold tracking-widest uppercase">
                  {skill.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-40 bg-white/[0.01]">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div>
              <span className="section-label">Professional History</span>
              <h2 className="heading-md">Cybersecurity <span className="text-accent">Tenure</span></h2>
            </div>
          </div>
          
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="premium-card !p-12 border-l-4 border-l-accent"
              >
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 flex items-center justify-center rounded-lg text-accent">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-main">{exp.role}</h3>
                      <div className="text-accent font-semibold">{exp.company}</div>
                    </div>
                  </div>
                  <div className="text-xs font-black uppercase tracking-widest bg-white/5 py-2 px-4 rounded-full border border-white/5 mono">
                    {exp.period}
                  </div>
                </div>
                <p className="text-dim leading-relaxed max-w-4xl">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="profile" className="py-40 border-t border-white/5">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-label">Cyber Records Analyst</span>
              <h2 className="heading-md mb-8">Mastering Every Aspect of <br/><span className="text-accent">Cyber Defense.</span></h2>
              <p className="text-dim text-lg mb-8 leading-relaxed">
                With a deep focus on the global "recording" of security events, I have dedicated my career to dissecting complex cyber-threats and architecting resilient digital ecosystems. My journey is defined by a relentless pursuit of total visibility into encrypted traffic and hidden vulnerabilities.
              </p>
              <p className="text-dim text-lg mb-12 leading-relaxed">
                As a BTech graduate specializing in Cybersecurity, I bring a blend of academic rigor and hands-on offensive security skills. My mission is to bridge the gap between architectural design and practical, log-driven defense strategies that protect mission-critical operations.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { label: "Role", val: "Full-Spectrum Analyst" },
                  { label: "Phone", val: "+91 7730927780" },
                  { label: "Status", val: "Recording Logs" },
                  { label: "Expertise", val: "Systems Architecture" }
                ].map((item) => (
                  <div key={item.label} className="p-6 bg-white/[0.03] border border-white/5 rounded-xl hover:border-accent/20 transition-all">
                    <div className="text-[10px] text-accent font-bold uppercase tracking-widest mb-1">{item.label}</div>
                    <div className="text-sm font-semibold text-main">{item.val}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="profile-img-container aspect-[4/5]">
                <img src="/profile.jpg" alt="Boda Vishnu Vardhan" className="profile-img" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-accent/30 rounded-tr-3xl" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-accent/30 rounded-br-xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-40 bg-white/[0.02] border-y border-white/5">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-24 gap-8">
            <div className="text-center md:text-left">
              <span className="section-label">Mission Briefings</span>
              <h2 className="heading-md">Security Artifacts</h2>
            </div>
            <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/5">
               {['all', 'infrastructure', 'defense', 'intelligence'].map(tag => (
                 <button 
                  key={tag}
                  onClick={() => setActiveTab(tag)}
                  className={`text-[10px] font-bold uppercase tracking-widest px-6 py-2 rounded-md transition-all ${activeTab === tag ? 'bg-accent text-slate-950' : 'text-slate-500 hover:text-white'}`}
                 >
                   {tag}
                 </button>
               ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode='popLayout'>
              {projects.filter(p => activeTab === 'all' || p.category === activeTab).map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -10 }}
                  className="premium-card flex flex-col group"
                >
                  <div className="hover-reveal" />
                  <div className="flex justify-between items-start mb-12">
                    <div className="p-4 bg-accent/10 text-accent rounded-xl group-hover:bg-accent group-hover:text-slate-950 transition-all">{project.icon}</div>
                    <a href={project.link} className="p-2 text-dim hover:text-accent transition-all">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-all">{project.title}</h3>
                  <p className="text-dim text-sm mb-12 flex-grow leading-relaxed">{project.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-48 px-6">
        <div className="container">
          <div className="premium-card text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Lock size={120} />
            </div>
            
            <div className="relative z-10 p-10 md:p-24">
              <span className="section-label">Encrypted Communication</span>
              <h2 className="heading-lg mb-12">Establish <span className="text-accent">Contact</span></h2>
              <p className="text-dim text-xl mb-16 max-w-2xl mx-auto leading-relaxed">
                Ready to secure your mission-critical infrastructure? <br/>Initiate a secure inquiry for professional security consulting.
              </p>

              <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                 <a href="mailto:bodavishnuvardhan500@gmail.com" className="btn-primary">
                    <Mail size={18} />
                    Deploy Email
                 </a>
                 <a href="tel:+917730927780" className="btn-outline">
                    <Phone size={18} />
                    Direct Link
                 </a>
                 <div 
                   onClick={copyToClipboard}
                   className="flex items-center gap-4 px-10 py-4 border border-white/5 hover:border-accent/50 rounded-lg transition-all cursor-pointer group bg-white/[0.02]"
                 >
                    {isCopied ? <CheckCircle2 size={18} className="text-accent" /> : <Copy size={18} className="text-dim group-hover:text-accent" />}
                    <span className="text-xs font-bold uppercase tracking-widest">{isCopied ? "Identity Captured" : "Copy Identity"}</span>
                 </div>
              </div>

              <div className="mt-20 space-y-4">
                 <a href="mailto:bodavishnuvardhan500@gmail.com" className="block text-2xl md:text-3xl font-light text-dim hover:text-accent transition-all mono tracking-tight">
                    bodavishnuvardhan500@gmail.com
                 </a>
                 <a href="tel:+917730927780" className="block text-2xl md:text-3xl font-light text-dim hover:text-accent transition-all mono tracking-tight">
                    +91 7730927780
                 </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-[#010409] relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <Shield className="text-accent" size={28} />
                 </div>
                 <span className="text-3xl font-black">VISHNU<span className="text-accent">VARDHAN</span></span>
              </div>
              <p className="text-dim max-w-md text-base leading-relaxed">
                Empowering enterprises with elite cybersecurity records and analysis. Specializing in full-spectrum security regarding all aspects of digital defense.
              </p>
            </div>
            
            <div className="space-y-6">
               <div className="text-xs font-black uppercase tracking-[0.3em] text-accent">Strategic Records</div>
               <nav className="flex flex-col gap-4">
                  {['Projects', 'Profile', 'Expertise', 'Consult'].map(link => (
                    <a key={link} href={`#${link.toLowerCase()}`} className="text-dim hover:text-accent transition-all text-sm">{link}</a>
                  ))}
               </nav>
            </div>
            
            <div className="space-y-6">
               <div className="text-xs font-black uppercase tracking-[0.3em] text-accent">Secure Connect</div>
               <div className="flex flex-col gap-4">
                  <a href="#" className="flex items-center gap-3 text-dim hover:text-accent transition-all text-sm">
                    <LinkedinIcon size={18} /> LinkedIn Professional
                  </a>
                  <a href="#" className="flex items-center gap-3 text-dim hover:text-accent transition-all text-sm">
                    <Globe size={18} /> Global Presence
                  </a>
               </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold text-slate-500 tracking-widest uppercase">
             <div>&copy; 2026 Vishnu Vardhan. All Regarding Cybersecurity // Professional Mission Records</div>
             <div className="flex items-center gap-6">
                <div className="status-indicator">
                  <div className="status-dot" />
                  <span>Encrypted Link Active</span>
                </div>
                <div className="flex items-center gap-2">
                   <Lock size={12} className="text-accent" />
                   AUDIT: VERIFIED
                </div>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
