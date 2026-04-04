/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Download, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  User, 
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Phone,
  MapPin,
  Cpu,
  Database,
  Globe,
  Layout,
  Terminal,
  FileText,
  CheckCircle2,
  Trophy,
  Star,
  Send,
  Search,
  Atom,
  Server,
  Zap,
  Shield,
  Palette,
  Box,
  FlaskConical,
  Brain,
  Table,
  Network,
  Hash,
  BarChart,
  Eye,
  Cloud,
  Flame,
  GitBranch,
  Link,
  Figma,
  Triangle,
  FileSpreadsheet,
  Binary,
  FileCode2,
  MessageSquare,
  Users,
  Lightbulb,
  Clock,
  Flag,
  RefreshCw,
  ClipboardList,
  Share2,
  Twitter,
  Copy,
  Check
} from "lucide-react";
import { PROFILE_DATA } from "./constants";

const Section = ({ id, title, children, className = "" }: { id: string; title: string; children: React.ReactNode; className?: string }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`py-20 px-6 max-w-7xl mx-auto ${className}`}
  >
    <div className="flex items-center gap-4 mb-12">
      <h2 className="text-4xl font-bold text-gradient animate-blink">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-blue-500/20 to-transparent" />
    </div>
    {children}
  </motion.section>
);

const Card: React.FC<{ children: React.ReactNode; className?: string; noPadding?: boolean }> = ({ children, className = "", noPadding = false }) => {
  return (
    <motion.div 
      whileHover={{ 
        y: -10, 
        scale: 1.02,
        boxShadow: "0 20px 40px -10px rgba(59, 130, 246, 0.3)"
      }}
      className={`bg-slate-900/40 backdrop-blur-md border border-white/10 card-shadow transition-all duration-500 ${noPadding ? "" : "p-6"} ${className}`}
    >
      {children}
    </motion.div>
  );
}

const Badge: React.FC<{ children: React.ReactNode; icon?: React.ReactNode }> = ({ children, icon }) => {
  return (
    <span className="px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20 flex items-center gap-2 hover:bg-blue-500/20 transition-colors">
      {icon}
      {children}
    </span>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [sharingProject, setSharingProject] = useState<number | null>(null);
  const [expandedProject, setExpandedProject] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const aboutRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setSharingProject(null);
    }, 1500);
  };

  const allTags = Array.from(new Set(PROFILE_DATA.projects.flatMap(p => p.tags))).sort();

  const SKILL_ICONS: Record<string, React.ReactNode> = {
    "Python": <Terminal size={14} />,
    "JavaScript": <FileCode2 size={14} />,
    "C/C++": <Cpu size={14} />,
    "SQL": <Database size={14} />,
    "React.js": <Atom size={14} />,
    "Node.js": <Server size={14} />,
    "MongoDB": <Database size={14} />,
    "Express.js": <Zap size={14} />,
    "Angular": <Shield size={14} />,
    "HTML": <Layout size={14} />,
    "CSS": <Palette size={14} />,
    "Bootstrap": <Box size={14} />,
    "Django": <Globe size={14} />,
    "Flask": <FlaskConical size={14} />,
    "Scikit-learn": <Brain size={14} />,
    "Pandas": <Table size={14} />,
    "TensorFlow/Keras": <Network size={14} />,
    "NumPy": <Hash size={14} />,
    "Matplotlib": <BarChart size={14} />,
    "OpenCV": <Eye size={14} />,
    "MySQL": <Database size={14} />,
    "MariaDB": <Database size={14} />,
    "AWS": <Cloud size={14} />,
    "Firebase": <Flame size={14} />,
    "Git": <GitBranch size={14} />,
    "Linux": <Terminal size={14} />,
    "REST API": <Link size={14} />,
    "Figma": <Figma size={14} />,
    "Vercel": <Triangle size={14} />,
    "Excel": <FileSpreadsheet size={14} />,
    "DSA (C++)": <Binary size={14} />,
    "Communication skill": <MessageSquare size={14} />,
    "Teamwork & problem solving": <Users size={14} />,
    "Critical thinking": <Lightbulb size={14} />,
    "Time management & hardworking": <Clock size={14} />,
    "Leadership & consistency": <Flag size={14} />,
    "Adaptability": <RefreshCw size={14} />,
    "Project Management": <ClipboardList size={14} />
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sharingProject !== null) {
        setSharingProject(null);
      }
    };
    if (sharingProject !== null) {
      window.addEventListener("click", handleClickOutside);
    }
    return () => window.removeEventListener("click", handleClickOutside);
  }, [sharingProject]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "experience", "resume", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-blue-200 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 animate-glow-pulse">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter text-blue-400"
          >
            {PROFILE_DATA.name.toUpperCase()}
          </motion.span>
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar py-2">
            {["Home", "About", "Projects", "Experience", "Resume", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors whitespace-nowrap ${
                  activeSection === item.toLowerCase() ? "text-blue-400" : "text-slate-400 hover:text-blue-400"
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-[90vh] flex flex-col lg:flex-row items-center justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-blue-600 font-semibold mb-4 tracking-wide">Hi, I'm</p>
          <h1 className="text-6xl lg:text-8xl font-bold mb-6 tracking-tight text-white animate-blink">
            {PROFILE_DATA.name.toUpperCase()}
          </h1>
          <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-10">
            {PROFILE_DATA.title.split(' | ').map((part, i) => (
              <span 
                key={i} 
                className="text-xs lg:text-sm font-bold px-4 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full hover:bg-blue-500/20 transition-all cursor-default animate-glow-pulse whitespace-nowrap"
              >
                {part}
              </span>
            ))}
          </div>
          <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
            Passionate about leveraging <span className="text-blue-400 font-semibold">AI and machine learning</span> to solve real-world problems. Currently pursuing B.Tech in Computer Science with expertise in <span className="text-blue-400 font-semibold">MERN stack development</span>.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8">
            <a href="#contact" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2 animate-pulse hover:animate-none">
              <Mail size={18} /> Get In Touch
            </a>
            <a href="#projects" className="px-8 py-4 bg-slate-800/50 text-slate-300 border border-slate-700 rounded-xl font-semibold hover:border-blue-500 hover:text-blue-400 transition-all flex items-center gap-2 group">
              <Layout size={18} className="group-hover:text-blue-400 transition-colors" /> <span className="group-hover:animate-blink transition-colors">View Projects</span>
            </a>
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-slate-400 text-sm">
            <div className="flex items-center gap-2"><Phone size={14} /> {PROFILE_DATA.contact.phone}</div>
            <div className="flex items-center gap-2"><Mail size={14} /> {PROFILE_DATA.contact.email}</div>
            <div className="flex items-center gap-2"><MapPin size={14} /> {PROFILE_DATA.contact.location}</div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="w-72 h-72 lg:w-96 lg:h-96 rounded-full border-8 border-slate-800 shadow-2xl overflow-hidden relative z-10 animate-glow-pulse">
            <img 
              src="/profile.png" 
              alt={PROFILE_DATA.name}
              className="w-full h-full object-cover transition-all duration-700"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/tarun/800/800";
              }}
            />
          </div>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -top-4 -right-4 z-20 bg-slate-800 p-4 rounded-2xl shadow-xl border border-white/10 animate-glow-pulse">
            <Cpu className="text-blue-400" size={24} />
          </motion.div>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute -bottom-4 -left-4 z-20 bg-slate-800 p-4 rounded-2xl shadow-xl border border-white/10 animate-glow-pulse">
            <Database className="text-purple-400" size={24} />
          </motion.div>
          <motion.div animate={{ x: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 0.5 }} className="absolute top-1/2 -right-8 z-20 bg-slate-800 p-4 rounded-2xl shadow-xl border border-white/10 animate-glow-pulse">
            <Globe className="text-cyan-400" size={24} />
          </motion.div>
          <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full -z-10 animate-pulse group-hover:bg-blue-400/40 transition-colors"></div>
        </motion.div>
      </section>

      {/* About Me Section */}
      <div ref={aboutRef as any} className="relative overflow-hidden">
        {/* Parallax Background Elements */}
        <motion.div 
          style={{ y: y1, rotate }}
          className="absolute top-20 -left-20 w-64 h-64 bg-blue-400/10 blur-3xl rounded-full -z-10 animate-pulse"
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-20 -right-20 w-80 h-80 bg-purple-400/10 blur-3xl rounded-full -z-10 animate-pulse"
          transition={{ delay: 1 }}
        />
        <motion.div 
          style={{ y: y1, x: y2 }}
          className="absolute top-1/2 left-1/4 opacity-20 -z-10 text-blue-200"
        >
          <Code2 size={120} />
        </motion.div>
        <motion.div 
          style={{ y: y2, x: y1 }}
          className="absolute bottom-1/4 right-1/4 opacity-20 -z-10 text-purple-200"
        >
          <Brain size={100} />
        </motion.div>

        <Section id="about" title="About Me">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-lg text-slate-400 leading-relaxed">
              {PROFILE_DATA.about}
            </p>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-blue-500/5 border-blue-500/20">
                <h4 className="font-bold text-blue-400 mb-1">14+</h4>
                <p className="text-sm text-slate-400">Projects Completed</p>
              </Card>
              <Card className="bg-purple-500/5 border-purple-500/20">
                <h4 className="font-bold text-purple-400 mb-1">240+</h4>
                <p className="text-sm text-slate-400">NSS Service Hours</p>
              </Card>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white"><GraduationCap className="text-blue-400" /> Education</h3>
              <div className="space-y-4">
                {PROFILE_DATA.education.map((edu, idx) => (
                  <Card key={idx} className="hover:border-blue-500/30 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white">{edu.degree}</h4>
                        <p className="text-sm text-slate-400">{edu.institution}</p>
                        <p className="text-xs text-blue-400 mt-1">{edu.details}</p>
                      </div>
                      <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">{edu.year}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white"><Terminal className="text-blue-400" /> Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {Object.values(PROFILE_DATA.skills).flat().map((skill, idx) => (
                  <Badge key={idx} icon={SKILL_ICONS[skill]}>{skill}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white"><User className="text-blue-400" /> Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {PROFILE_DATA.softSkills.map((skill, idx) => (
                  <Badge key={idx} icon={SKILL_ICONS[skill]}>{skill}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white"><Award className="text-blue-400" /> Certifications</h3>
              <div className="space-y-3">
                {PROFILE_DATA.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-slate-400">
                    <CheckCircle2 size={16} className="text-blue-400 shrink-0" />
                    <span className="text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
      </div>

      {/* Projects Section */}
      <Section id="projects" title="Featured Projects">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-slate-400" size={18} />
            </div>
            <input
              type="text"
              placeholder="Search projects by name or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-slate-900/50 backdrop-blur-sm text-white placeholder:text-slate-500"
            />
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm font-medium text-slate-400 mr-2">Filter by tag:</span>
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedTag === null 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 animate-pulse" 
                  : "bg-slate-800 text-slate-400 border border-white/5 hover:border-blue-500/30"
              }`}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedTag === tag 
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20 animate-pulse" 
                    : "bg-slate-800 text-slate-400 border border-white/5 hover:border-blue-500/30"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROFILE_DATA.projects
            .filter(project => {
              const matchesSearch = 
                project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
              
              const matchesTag = selectedTag ? project.tags.includes(selectedTag) : true;
              
              return matchesSearch && matchesTag;
            })
            .map((project, idx) => (
              <Card key={idx} className="group overflow-hidden flex flex-col h-full">
          <div className="p-3 bg-blue-500/10 rounded-xl w-fit group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Code2 size={24} className="text-blue-400 group-hover:text-white" />
          </div>
          <h3 className="text-xl font-bold mb-1 text-white">{project.title}</h3>
          <div className="flex gap-2 mb-3">
            {project.technologies?.map((tech, tIdx) => (
              <div key={tIdx} className="text-slate-500 hover:text-blue-400 transition-colors" title={tech}>
                {SKILL_ICONS[tech]}
              </div>
            ))}
          </div>
          <p className="text-slate-400 text-sm mb-4">{project.description}</p>
                
                <button 
                  onClick={() => setExpandedProject(expandedProject === idx ? null : idx)}
                  className="flex items-center gap-2 text-xs font-bold text-blue-400 mb-4 hover:text-blue-300 transition-colors group"
                >
                  {expandedProject === idx ? (
                    <>Show Less <ChevronUp size={14} className="group-hover:animate-bounce" /></>
                  ) : (
                    <>Read More <ChevronDown size={14} className="group-hover:animate-bounce" /></>
                  )}
                </button>

                <AnimatePresence>
                  {expandedProject === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mb-4 space-y-3"
                    >
                      <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Challenges</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{(project as any).details?.challenges}</p>
                      </div>
                      <div className="p-3 bg-blue-900/30 rounded-xl border border-blue-800/50">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-2">Solutions</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{(project as any).details?.solutions}</p>
                      </div>
                      <div className="p-3 bg-purple-900/30 rounded-xl border border-purple-800/50">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-purple-500 mb-2">Lessons</h4>
                        <p className="text-xs text-slate-400 leading-relaxed">{(project as any).details?.lessons}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <button 
                      key={tIdx} 
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedTag(tag);
                      }}
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md transition-all ${
                        selectedTag === tag
                          ? "bg-blue-600 text-white"
                          : "bg-slate-800 text-slate-400 hover:bg-blue-500/10 hover:text-blue-400"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <a href={project.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold text-blue-400 hover:gap-3 transition-all group">
                    <span className="group-hover:animate-blink">View Project</span> <ExternalLink size={14} className="group-hover:animate-pulse" />
                  </a>
                  
                  <div className="relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSharingProject(sharingProject === idx ? null : idx);
                      }}
                      className="p-2 text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all hover:animate-pulse"
                      title="Share Project"
                    >
                      <Share2 size={16} />
                    </button>

                    {sharingProject === idx && (
                      <div 
                        onClick={(e) => e.stopPropagation()}
                        className="absolute bottom-full right-0 mb-2 w-48 bg-slate-900 rounded-xl shadow-xl border border-white/10 p-2 z-30 animate-in fade-in slide-in-from-bottom-2"
                      >
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 py-2">Share via</div>
                        <button 
                          onClick={() => window.open(`https://twitter.com/intent/tweet?text=Check out this project: ${project.title}&url=${project.link}`, '_blank')}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-colors"
                        >
                          <Twitter size={14} /> Twitter
                        </button>
                        <button 
                          onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${project.link}`, '_blank')}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-colors"
                        >
                          <Linkedin size={14} /> LinkedIn
                        </button>
                        <button 
                          onClick={() => window.open(`mailto:?subject=Check out this project: ${project.title}&body=I found this interesting project: ${project.link}`, '_blank')}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-colors"
                        >
                          <Mail size={14} /> Email
                        </button>
                        <hr className="my-1 border-white/10" />
                        <button 
                          onClick={() => handleCopy(project.link)}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-400 hover:bg-blue-500/10 hover:text-blue-400 rounded-lg transition-colors"
                        >
                          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />} 
                          {copied ? "Copied!" : "Copy Link"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))
          }
          {PROFILE_DATA.projects.filter(project => {
            const matchesSearch = 
              project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
              project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
            
            const matchesTag = selectedTag ? project.tags.includes(selectedTag) : true;
            
            return matchesSearch && matchesTag;
          }).length === 0 && (
            <div className="col-span-full py-12 text-center">
              <p className="text-slate-500 italic">
                No projects found matching {selectedTag ? `tag "${selectedTag}"` : ""} 
                {searchQuery ? `${selectedTag ? " and " : ""}search "${searchQuery}"` : ""}
              </p>
              <button 
                onClick={() => { setSelectedTag(null); setSearchQuery(""); }}
                className="mt-4 text-blue-400 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" title="Experience & Volunteering">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-white"><Briefcase className="text-blue-400" /> Training & Internships</h3>
            {PROFILE_DATA.training.map((item, idx) => (
              <Card key={idx} className="bg-slate-900/60 text-white border-white/5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-blue-400">{item.title}</h3>
                    <p className="text-slate-400">{item.organization}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-medium border border-white/5">{item.duration}</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-white"><Trophy className="text-blue-400" /> Key Achievements</h3>
            <div className="space-y-4">
              {PROFILE_DATA.achievements.map((achievement, idx) => (
                <Card key={idx} className="border-l-4 border-l-blue-500 bg-slate-900/60 hover:bg-blue-500/5 transition-colors border-white/5">
                  <div className="flex gap-4">
                    <div className="mt-1 text-blue-400"><Star size={18} /></div>
                    <p className="text-slate-300 text-sm font-medium">{achievement}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Resume Section */}
      <Section id="resume" title="Download My Resume" className="text-center">
        <p className="text-slate-400 mb-12 max-w-2xl mx-auto">
          Get a comprehensive overview of my skills, experience, and achievements in AI/ML, full-stack development, and community leadership.
        </p>
        <Card className="max-w-3xl mx-auto p-8 border-dashed border-2 border-blue-500/30 bg-blue-500/5 animate-glow-pulse">
          <div className="flex flex-col items-center gap-6">
            <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-500/20">
              <FileText size={48} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Tarun Sahu - Professional Resume</h3>
              <div className="flex justify-center gap-2 mb-6">
                <Badge>AI & ML Specialist</Badge>
                <Badge>MERN Developer</Badge>
                <Badge>NSS Leader</Badge>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="/resume.pdf" 
                download 
                className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-500/20 animate-pulse hover:animate-none"
                onClick={(e) => {
                  // If file doesn't exist, show the online viewer instead
                  if (!window.location.href.includes('resume.pdf')) {
                    e.preventDefault();
                    setIsResumeOpen(true);
                  }
                }}
              >
                <Download size={18} /> Download PDF
              </a>
              <button 
                onClick={() => setIsResumeOpen(true)}
                className="px-8 py-3 bg-slate-800 text-slate-300 border border-white/10 rounded-xl font-bold hover:border-blue-500 hover:text-blue-400 transition-all flex items-center gap-2 group"
              >
                <FileText size={18} className="group-hover:animate-blink" /> View Online
              </button>
            </div>
          </div>
        </Card>
      </Section>

      {/* Contact Section */}
      <Section id="contact" title="Get in Touch">
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="bg-slate-900/60 border-white/5">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-slate-800/50 text-white placeholder:text-slate-600" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all bg-slate-800/50 text-white placeholder:text-slate-600" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none bg-slate-800/50 text-white placeholder:text-slate-600" placeholder="Your message here..."></textarea>
              </div>
              <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 group">
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform group-hover:animate-blink" /> Send Message
              </button>
            </form>
          </Card>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Connect with Me</h3>
              <div className="space-y-4">
                <a href={`mailto:${PROFILE_DATA.contact.email}`} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-800/50 hover:shadow-md transition-all group border border-transparent hover:border-white/5">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Email</p>
                    <p className="text-slate-300 font-medium">{PROFILE_DATA.contact.email}</p>
                  </div>
                </a>
                <a href={PROFILE_DATA.contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-800/50 hover:shadow-md transition-all group">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">LinkedIn</p>
                    <p className="text-slate-300 font-medium">Professional Profile</p>
                  </div>
                </a>
                <a href={PROFILE_DATA.contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-800/50 hover:shadow-md transition-all group">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Github size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">GitHub</p>
                    <p className="text-slate-300 font-medium">Code Repositories</p>
                  </div>
                </a>
              </div>
            </div>
            <Card className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-600 text-white border-none bg-[length:200%_200%] animate-gradient-bg">
              <h4 className="font-bold mb-2 flex items-center gap-2"><Star size={18} /> Open for Opportunities</h4>
              <p className="text-sm text-blue-100 leading-relaxed">
                I'm currently looking for internships and entry-level roles in AI/ML and Full-Stack Development. Let's build something amazing together!
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center">
        <div className="flex justify-center gap-6 mb-6">
          <a href={PROFILE_DATA.contact.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors"><Github size={20} /></a>
          <a href={PROFILE_DATA.contact.linkedin} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors"><Linkedin size={20} /></a>
          <a href={`mailto:${PROFILE_DATA.contact.email}`} className="text-slate-500 hover:text-blue-400 transition-colors"><Mail size={20} /></a>
        </div>
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} {PROFILE_DATA.name}. All rights reserved.
        </p>
      </footer>

      {/* Resume Modal */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-950/95 backdrop-blur-md overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl relative flex flex-col max-h-[90vh] border border-white/10"
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-800/50 rounded-t-2xl">
              <div className="flex items-center gap-2 text-slate-300">
                <FileText size={20} />
                <span className="font-bold">Resume Preview</span>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => window.print()}
                  className="p-2 hover:bg-blue-500/10 text-blue-400 rounded-lg transition-colors flex items-center gap-2 px-4 font-bold text-sm animate-glow-pulse"
                >
                  <Download size={16} /> Save as PDF
                </button>
                <button 
                  onClick={() => setIsResumeOpen(false)}
                  className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                >
                  <CheckCircle2 size={24} className="rotate-45" />
                </button>
              </div>
            </div>

            {/* Resume Content (Printable) */}
            <div id="resume-content" className="flex-1 overflow-y-auto p-4 md:p-8 print:p-0 print:overflow-visible bg-slate-950">
              <div className="max-w-[900px] mx-auto bg-slate-900 shadow-2xl flex min-h-[1100px] print:shadow-none print:bg-white border border-white/5">
                {/* Left Sidebar */}
                <div className="w-1/3 bg-slate-800/50 p-6 border-r border-white/5 flex flex-col gap-8 print:bg-slate-50 print:border-slate-200">
                  {/* Profile Pic */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-32 h-32 rounded-full border-4 border-slate-700 shadow-md overflow-hidden bg-slate-800 print:border-white print:bg-slate-200">
                      <img 
                        src="/profile.png" 
                        alt={PROFILE_DATA.name} 
                        className="w-full h-full object-cover transition-all duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "https://picsum.photos/seed/tarun/200/200";
                        }}
                      />
                    </div>
                    <div className="text-center">
                      <h2 className="text-xl font-bold text-blue-400 uppercase tracking-tight print:text-blue-900">Contact</h2>
                      <div className="h-1 w-12 bg-blue-500 mx-auto mt-1 print:bg-blue-600"></div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-slate-300 print:text-slate-700">
                      <div className="w-8 h-8 rounded-full bg-slate-800 shadow-sm flex items-center justify-center text-blue-400 border border-white/5 print:bg-white print:text-blue-600 print:border-none"><Phone size={14} /></div>
                      <span>{PROFILE_DATA.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-300 print:text-slate-700">
                      <div className="w-8 h-8 rounded-full bg-slate-800 shadow-sm flex items-center justify-center text-blue-400 border border-white/5 print:bg-white print:text-blue-600 print:border-none"><Mail size={14} /></div>
                      <span className="break-all">{PROFILE_DATA.contact.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-300 print:text-slate-700">
                      <div className="w-8 h-8 rounded-full bg-slate-800 shadow-sm flex items-center justify-center text-blue-400 border border-white/5 print:bg-white print:text-blue-600 print:border-none"><MapPin size={14} /></div>
                      <span>{PROFILE_DATA.contact.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-300 print:text-slate-700">
                      <div className="w-8 h-8 rounded-full bg-slate-800 shadow-sm flex items-center justify-center text-blue-400 border border-white/5 print:bg-white print:text-blue-600 print:border-none"><Github size={14} /></div>
                      <span>tarunsahu90</span>
                    </div>
                  </div>

                  {/* Education */}
                  <section>
                    <h2 className="text-xl font-bold text-blue-400 uppercase tracking-tight mb-4 print:text-blue-900">Education</h2>
                    <div className="space-y-4">
                      {PROFILE_DATA.education.map((edu, i) => (
                        <div key={i} className="relative pl-4 border-l-2 border-blue-500/30 print:border-blue-200">
                          <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-blue-500 print:bg-blue-600"></div>
                          <h3 className="font-bold text-xs text-slate-200 print:text-slate-800">{edu.degree}</h3>
                          <p className="text-[10px] text-slate-400 print:text-slate-500">{edu.institution}</p>
                          <p className="text-[10px] font-bold text-blue-400 print:text-blue-600">{edu.year}</p>
                          {edu.details && <p className="text-[9px] text-slate-500 italic print:text-slate-400">{edu.details}</p>}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Skills (Soft) */}
                  <section>
                    <h2 className="text-xl font-bold text-blue-400 uppercase tracking-tight mb-4 print:text-blue-900">Skills</h2>
                    <div className="space-y-2">
                      {PROFILE_DATA.softSkills.map((skill, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300 print:text-slate-700">
                          <span className="text-blue-500 print:text-blue-600">❖</span>
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Achievements */}
                  <section>
                    <h2 className="text-xl font-bold text-blue-400 uppercase tracking-tight mb-4 print:text-blue-900">Achievements</h2>
                    <div className="space-y-3">
                      {PROFILE_DATA.achievements.map((ach, i) => (
                        <div key={i} className="flex gap-2 text-[10px] text-slate-300 leading-tight print:text-slate-700">
                          <span className="text-blue-500 shrink-0 print:text-blue-600">❖</span>
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-8 flex flex-col gap-8 print:bg-white">
                  {/* Header */}
                  <header className="text-center border-b-2 border-white/5 pb-6 print:border-slate-100">
                    <h1 className="text-5xl font-black text-white tracking-tighter mb-2 print:text-slate-800">{PROFILE_DATA.name}</h1>
                    <p className="text-slate-400 font-bold text-sm uppercase tracking-[0.2em] mb-4 print:text-slate-500">{PROFILE_DATA.title}</p>
                    <div className="flex justify-center gap-6 text-xs font-bold text-slate-500 print:text-slate-400">
                      <span className="flex items-center gap-1">Portfolio: <span className="text-blue-400 underline print:text-blue-600">https://tarunsahu.vercel.app/</span></span>
                      <span className="flex items-center gap-1">LinkedIn: <span className="text-blue-400 underline print:text-blue-600">linkedin.com/in/tarun-sahu-8389ba389</span></span>
                    </div>
                  </header>

                  {/* Professional Overview */}
                  <section>
                    <h2 className="text-2xl font-black text-blue-500 uppercase tracking-tight mb-3 print:text-blue-600">Professional Overview</h2>
                    <p className="text-sm text-slate-300 leading-relaxed text-justify print:text-slate-600">
                      {PROFILE_DATA.about}
                    </p>
                  </section>

                  {/* Technical Skills */}
                  <section>
                    <h2 className="text-2xl font-black text-blue-500 uppercase tracking-tight mb-3 print:text-blue-600">Technical Skill</h2>
                    <div className="space-y-1">
                      {Object.entries(PROFILE_DATA.skills).map(([category, skills]) => (
                        <div key={category} className="flex gap-2 text-sm text-slate-300 print:text-slate-700">
                          <span className="text-blue-500 font-bold print:text-blue-600">❖</span>
                          <span className="font-bold capitalize">{category.replace(/([A-Z])/g, ' $1')}:</span>
                          <span>{skills.join(", ")}</span>
                        </div>
                      ))}
                      <div className="flex gap-2 text-sm text-slate-300 print:text-slate-700">
                        <span className="text-blue-500 font-bold print:text-blue-600">❖</span>
                        <span className="font-bold">DSA (C++)</span>
                      </div>
                    </div>
                  </section>

                  {/* Projects */}
                  <section>
                    <h2 className="text-2xl font-black text-blue-500 uppercase tracking-tight mb-3 print:text-blue-600">Projects</h2>
                    <div className="space-y-2">
                      {PROFILE_DATA.projects.map((proj, i) => (
                        <div key={i} className="text-sm text-slate-300 leading-snug print:text-slate-700">
                          <div className="flex gap-2">
                            <span className="text-blue-500 font-bold print:text-blue-600">❖</span>
                            <p>
                              <span className="font-bold">{proj.title}</span> – {proj.description} 
                              <span className="text-blue-400 text-xs ml-2 italic print:text-blue-600">GitHub: {proj.link}</span>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Industrial Training */}
                  <section>
                    <h2 className="text-2xl font-black text-blue-500 uppercase tracking-tight mb-3 print:text-blue-600">Industrial & Vocational Training</h2>
                    <div className="space-y-4">
                      {PROFILE_DATA.training.map((item, i) => (
                        <div key={i} className="text-sm text-slate-300 print:text-slate-700">
                          <div className="flex gap-2 mb-1">
                            <span className="text-blue-500 font-bold print:text-blue-600">❖</span>
                            <p><span className="font-bold">{item.organization}</span> {item.title} | {item.duration}</p>
                          </div>
                          <p className="pl-6 text-slate-500 text-xs italic print:text-slate-500">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Certification */}
                  <section>
                    <h2 className="text-2xl font-black text-blue-500 uppercase tracking-tight mb-3 text-center print:text-blue-600">Certification</h2>
                    <div className="grid grid-cols-1 gap-1">
                      {PROFILE_DATA.certifications.map((cert, i) => (
                        <div key={i} className="flex gap-2 text-sm text-slate-300 print:text-slate-700">
                          <span className="text-blue-500 font-bold print:text-blue-600">❖</span>
                          <span>{cert}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-slate-800 border-t border-white/10 rounded-b-2xl text-center text-xs text-slate-500">
              Tip: Click "Save as PDF" and select "Save as PDF" in your browser's print destination.
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
