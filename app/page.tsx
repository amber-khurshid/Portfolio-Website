import Link from 'next/link';
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Briefcase,
  Code2,
  Cpu,
  Eye,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  MonitorSmartphone,
  Phone,
  ScanSearch,
  Sparkles,
  Server,
  Trophy,
  Wand2,
  FileText,
  BookOpen,
  ExternalLink,
  ChevronRight,
  Star,
  Zap,
} from 'lucide-react';
import Reveal from '@/components/reveal';
import ScrollProgress from '@/components/scroll-progress';

const contact = {
  email: 'amberkhurshidraja@gmail.com',
  phone: '+92 304 5584092',
  location: 'Islamabad, Pakistan',
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const profileImage = `${basePath}/profile_picture.jpeg`;

const education = [
  {
    school: 'FAST – National University of Computer and Emerging Sciences',
    degree: 'BS in Artificial Intelligence',
    period: 'Aug 2022 – Jun 2026',
    details:
      'Data Structures, Database Systems, Operating Systems, Artificial Intelligence, Generative AI, Machine Learning, Artificial Neural Networks, Big Data Analytics, Computer Vision, Embedded Artificial Intelligence, Natural Language Processing.',
  },
];

const experience = [
  {
    company: 'Netsol Technologies',
    role: 'AI / Data Science Intern',
    period: 'Internship',
    color: 'cyan',
    bullets: [
      'Worked on real-world applications of Generative AI for intelligent, data-driven solutions.',
      'Built, trained, and evaluated models using core Machine Learning techniques.',
      'Performed data preprocessing, feature engineering, and analysis for Data Science workflows.',
      'Assisted in Computer Vision tasks, including image-based model training and inference.',
      'Developed PDF Web Assistant, a RAG-based system for Q&A from PDFs with web search fallback via Tavily API.',
      'Built an end-to-end pipeline with LangChain, LangGraph, FAISS, HuggingFace embeddings, MongoDB chat history, and Gradio UI.',
      'Leveraged Mistral-7B for generation and implemented error handling with python-dotenv.',
    ],
  },
  {
    company: 'Bytewise Limited',
    role: 'Machine Learning Intern',
    period: 'Internship',
    color: 'violet',
    bullets: [
      'Strengthened Python through hands-on practice, problem-solving, scripting, and data structures.',
      'Built a Heart Disease Prediction System with StandardScaler, Logistic Regression, Random Forest, and TensorFlow/Keras models reaching up to 98% accuracy.',
      'Created a Customer Churn Prediction System with preprocessing, encoding, imputation, and IQR-based outlier removal, reaching 81% accuracy.',
      'Developed a Music Genre Classification System using audio features and an interactive Streamlit interface.',
      'Performed EDA and visualization using Matplotlib and Seaborn.',
      'Implemented model persistence using pickle and saved deep learning models for deployment readiness.',
    ],
  },
];

const projects = [
  {
    name: 'ConfiguraX – AI-Powered CPQ Platform',
    tag: 'Final Year Project',
    icon: Bot,
    accent: 'cyan',
    description:
      'A universal CPQ SaaS platform featuring neurosymbolic AI for automated rule generation using GPT-4 and LangChain.',
    bullets: [
      '>90% preliminary accuracy for automated rule generation.',
      'AC-3 constraint satisfaction solver for conflict detection and rule validation.',
      '<100ms latency across 1000+ rules with a .NET 8 multi-tenant backend.',
      'Agentic AI orchestration for autonomous testing and decision support.',
      'Designed for 1000+ concurrent users with scalable architecture and CI/CD.',
    ],
    codeUrl: '#',
    demoUrl: '#',
  },
  {
    name: 'University Management System',
    tag: 'Web Application',
    icon: Briefcase,
    accent: 'violet',
    description:
      'A system to streamline academic administration and faculty–student communication.',
    bullets: ['Student, course, and faculty management modules.', 'Built with PHP, JavaScript, HTML, CSS, and MySQL.'],
    codeUrl: 'https://github.com/amber-khurshid/University-Management-System-And-Student-Services',
    demoUrl: '#',
  },
  {
    name: 'Pneumonia Detection from Chest X-rays',
    tag: 'Computer Vision',
    icon: Eye,
    accent: 'emerald',
    description: 'A deep learning model for pneumonia detection from chest X-ray images.',
    bullets: ['Improved diagnostic support with real-time inference.', 'Computer vision and deep learning workflow.'],
    codeUrl: 'https://github.com/amber-khurshid/Pneumonia_Detection',
    demoUrl: '#',
  },
  {
    name: 'Hand Sign Language Classification',
    tag: 'Machine Learning',
    icon: Layers3,
    accent: 'sky',
    description: 'A machine learning model for accurate recognition of sign language gestures.',
    bullets: ['Built using Python and machine learning libraries.', 'Focused on robust gesture recognition.'],
    codeUrl: 'https://github.com/amber-khurshid/Multi-Class-Classification-of-Hand-Sign-Language',
    demoUrl: '#',
  },
  {
    name: 'Adversarial Phishing Detection XAI API',
    tag: 'Cybersecurity / XAI',
    icon: ScanSearch,
    accent: 'fuchsia',
    description:
      'A real-time phishing detection API using a transformer, Random Forest, and XGBoost with explainability.',
    bullets: [
      'SHAP and LIME for top-10 feature attributions in JSON responses.',
      'Tested against 500+ LLM-generated adversarial phishing samples.',
      'Built with Python, Hugging Face, FastAPI, SHAP, LIME, Random Forest, XGBoost, and pyngrok.',
    ],
    codeUrl: 'https://github.com/amber-khurshid/PhishShield-XAI',
    demoUrl: '#',
  },
];

const skills = [
  {
    title: 'Languages',
    icon: Code2,
    accent: 'cyan',
    items: ['Python', 'C', 'C++', 'JavaScript', 'Shell Scripting'],
  },
  {
    title: 'AI / ML',
    icon: BrainCircuit,
    accent: 'violet',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI'],
  },
  {
    title: 'Frameworks',
    icon: Layers3,
    accent: 'sky',
    items: ['TensorFlow', 'Scikit-learn', 'Streamlit', 'FastAPI', 'LangChain'],
  },
  {
    title: 'Data & Visualization',
    icon: MonitorSmartphone,
    accent: 'emerald',
    items: ['SQL', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI'],
  },
  {
    title: 'Tools & Platforms',
    icon: Server,
    accent: 'amber',
    items: ['Jupyter', 'Anaconda', 'VS Code', 'Git', 'GitHub', 'Cursor'],
  },
  {
    title: 'AI Dev Tools',
    icon: Wand2,
    accent: 'fuchsia',
    items: ['LangGraph', 'FAISS', 'HuggingFace', 'Claude', 'OpenAI API', 'SHAP', 'LIME'],
  },
];

const certifications = [
  'Supervised Learning with scikit-learn',
  'Crash Course on Python',
  'Working with the OpenAI API',
  'Google AI Essentials',
  'Create Charts and Dashboard using Google Sheets',
];

const languages = ['Urdu', 'English'];

const accentMap: Record<string, { border: string; bg: string; text: string; glow: string; dot: string }> = {
  cyan: { border: 'border-cyan-400/20', bg: 'bg-cyan-400/8', text: 'text-cyan-300', glow: 'shadow-cyan-500/10', dot: 'bg-cyan-400' },
  violet: { border: 'border-violet-400/20', bg: 'bg-violet-400/8', text: 'text-violet-300', glow: 'shadow-violet-500/10', dot: 'bg-violet-400' },
  emerald: { border: 'border-emerald-400/20', bg: 'bg-emerald-400/8', text: 'text-emerald-300', glow: 'shadow-emerald-500/10', dot: 'bg-emerald-400' },
  sky: { border: 'border-sky-400/20', bg: 'bg-sky-400/8', text: 'text-sky-300', glow: 'shadow-sky-500/10', dot: 'bg-sky-400' },
  fuchsia: { border: 'border-fuchsia-400/20', bg: 'bg-fuchsia-400/8', text: 'text-fuchsia-300', glow: 'shadow-fuchsia-500/10', dot: 'bg-fuchsia-400' },
  amber: { border: 'border-amber-400/20', bg: 'bg-amber-400/8', text: 'text-amber-300', glow: 'shadow-amber-500/10', dot: 'bg-amber-400' },
};

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-2xl">
      <span className="section-eyebrow">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        <span className="gradient-text">{title}</span>
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex flex-col gap-3 rounded-2xl border border-white/8 bg-white/3 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-cyan-400/5 hover:shadow-lg hover:shadow-cyan-500/10"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
        <Icon className="h-5 w-5 text-cyan-300" />
      </div>
      <div>
        <div className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</div>
        <div className="mt-1 break-all text-sm font-medium text-slate-200">{value}</div>
      </div>
    </a>
  );
}

function ProfileLink({
  icon: Icon,
  label,
  href,
  note,
}: {
  icon: LucideIcon;
  label: string;
  href: string;
  note: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center justify-between rounded-xl border border-white/8 bg-white/3 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/25 hover:bg-cyan-400/5"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5">
          <Icon className="h-4 w-4 text-cyan-300" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-white">{label}</span>
          <span className="block text-xs text-slate-500">{note}</span>
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-slate-600 transition-all group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function ProjectLink({
  icon: Icon,
  label,
  href,
  note,
}: {
  icon: LucideIcon;
  label: string;
  href: string;
  note: string;
}) {
  const isPlaceholder = href === '#';
  if (isPlaceholder) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/8 bg-slate-950/30 px-4 py-3 opacity-50">
        <Icon className="h-4 w-4 text-slate-600" />
        <span className="text-sm text-slate-500">{label}</span>
        <span className="ml-auto text-xs text-slate-600">Coming soon</span>
      </div>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-3 rounded-xl border border-white/8 bg-white/3 px-4 py-3 transition-all duration-200 hover:border-cyan-400/25 hover:bg-cyan-400/5"
    >
      <Icon className="h-4 w-4 text-cyan-400" />
      <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{label}</span>
      <ExternalLink className="ml-auto h-3.5 w-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
    </a>
  );
}

export default function Home() {
  return (
    <main className="relative isolate" id="top">
      <ScrollProgress />
      <div className="site-grid" />
      <div className="site-aurora" />

      {/* ─── NAVBAR ─────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-white/6 bg-slate-950/75 backdrop-blur-2xl">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="#top" className="group flex items-center gap-3">
            <span className="relative grid h-10 w-10 overflow-hidden rounded-xl border border-white/12 bg-white/5 shadow-glow-sm ring-1 ring-white/5 transition-all duration-300 group-hover:border-cyan-400/30 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]">
              <Image src={profileImage} alt="Amber Khurshid" fill className="object-cover" sizes="40px" priority />
            </span>
            <span className="hidden sm:block">
              <span className="block text-sm font-semibold text-white">Amber Khurshid</span>
              <span className="block text-xs font-medium text-slate-500">AI Engineer</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {['About', 'Education', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
                {item}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${contact.email}`}
            className="btn-primary text-sm"
            style={{ padding: '0.5rem 1.25rem' }}
          >
            Hire Me
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* ─── HERO ───────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 sm:py-32 lg:py-36">
        {/* Ambient orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[100px] animate-float" />
          <div className="absolute right-1/4 top-20 h-80 w-80 rounded-full bg-violet-500/10 blur-[90px] animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/6 blur-[80px] animate-float" style={{ animationDelay: '4s' }} />
        </div>

        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-[1fr_420px] lg:items-center">
            <Reveal>
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/8 px-4 py-2 shadow-lg shadow-cyan-500/10">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  AI Engineer · ML Developer · Data Science
                </span>
              </div>

              {/* Headline */}
              <h1 className="mt-7 font-display text-5xl font-bold tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
                Amber{' '}
                <span className="gradient-text">Khurshid</span>
              </h1>
              <p className="mt-4 font-display text-xl font-light text-slate-400 sm:text-2xl">
                Building intelligent systems with{' '}
                <span className="font-medium text-white">AI & ML</span>
              </p>

              {/* Description */}
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 text-balance">
                BS in Artificial Intelligence graduate from FAST with hands-on experience in Generative AI,
                machine learning, computer vision, explainable AI, and full-stack AI product development.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#projects" className="btn-primary">
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={`mailto:${contact.email}`} className="btn-secondary">
                  Get in Touch
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              {/* Stats */}
              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Focus Area', value: 'AI / ML / CV', icon: BrainCircuit },
                  { label: 'University', value: 'FAST NUCES', icon: GraduationCap },
                  { label: 'Status', value: 'Open to Opportunities', icon: Zap },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-2 rounded-2xl border border-white/6 bg-white/3 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/5"
                  >
                    <item.icon className="h-4 w-4 text-cyan-400" />
                    <div className="text-xs font-medium text-slate-500">{item.label}</div>
                    <div className="text-sm font-semibold text-white leading-tight">{item.value}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Profile Card */}
            <Reveal className="lg:pl-4">
              <div className="relative mx-auto max-w-sm">
                {/* Glow behind card */}
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-emerald-500/10 blur-2xl" />

                <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-slate-900/80 shadow-glow backdrop-blur-xl">
                  {/* Card header */}
                  <div className="flex items-center justify-between border-b border-white/6 px-6 py-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Portfolio</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">AI Engineer Profile</p>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulseSoft" />
                      <span className="text-xs font-medium text-emerald-300">Available</span>
                    </div>
                  </div>

                  {/* Profile photo */}
                  <div className="flex flex-col items-center px-6 py-8">
                    <div className="relative">
                      <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-500 opacity-25 blur-sm" />
                      <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-white/10">
                        <Image
                          src={profileImage}
                          alt="Amber Khurshid profile picture"
                          fill
                          className="rounded-full object-cover"
                          sizes="160px"
                          priority
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-900">
                        <BadgeCheck className="h-4 w-4 text-cyan-400" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-white">Amber Khurshid</h3>
                    <p className="mt-1 text-sm text-slate-400">AI Engineer · FAST NUCES 26</p>
                    <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                      {['Python', 'TensorFlow', 'LangChain', 'FastAPI'].map((t) => (
                        <span key={t} className="rounded-full border border-white/8 bg-white/4 px-2.5 py-0.5 text-xs text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expertise grid */}
                  <div className="grid grid-cols-2 gap-px border-t border-white/6 bg-white/6">
                    {[
                      { icon: BrainCircuit, label: 'Gen AI', color: 'text-cyan-400' },
                      { icon: Eye, label: 'Vision', color: 'text-violet-400' },
                      { icon: Cpu, label: 'ML', color: 'text-emerald-400' },
                      { icon: Bot, label: 'Agentic AI', color: 'text-fuchsia-400' },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col items-center gap-2 bg-slate-900/80 py-5 transition-colors hover:bg-slate-900/60">
                        <item.icon className={`h-5 w-5 ${item.color}`} />
                        <span className="text-xs font-medium text-slate-400">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────── */}
      <section id="about" className="py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="About"
              title="Focused on practical AI that solves real problems."
              description="Blending academic foundations with hands-on internship experience across AI, data science, machine learning, computer vision, and explainable systems."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: GraduationCap,
                title: 'AI Graduate',
                text: 'BS in Artificial Intelligence from FAST NUCES, completed in 2026.',
                accent: 'cyan',
              },
              {
                icon: Briefcase,
                title: 'Internship Experience',
                text: 'Netsol Technologies and Bytewise Limited — hands-on AI and ML workflows.',
                accent: 'violet',
              },
              {
                icon: Trophy,
                title: 'Product-Oriented Builder',
                text: 'Projects spanning CPQ platforms, health tech, NLP, CV, and cybersecurity.',
                accent: 'emerald',
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 100}>
                <div className="glass group h-full rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl border ${accentMap[item.accent].border} ${accentMap[item.accent].bg}`}>
                    <item.icon className={`h-5 w-5 ${accentMap[item.accent].text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EDUCATION ──────────────────────────────── */}
      <section id="education" className="py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Education"
              title="Academic foundation in artificial intelligence."
              description="Coursework covers core computer science, machine learning, and advanced AI topics applied throughout the portfolio."
            />
          </Reveal>

          <div className="mt-12 grid gap-5">
            {education.map((item, index) => (
              <Reveal key={item.school} delay={index * 100}>
                <div className="glass group rounded-2xl p-7 shadow-xl transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                        <GraduationCap className="h-6 w-6 text-cyan-300" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{item.school}</h3>
                        <p className="mt-1 font-medium text-cyan-300">{item.degree}</p>
                      </div>
                    </div>
                    <span className="flex-shrink-0 self-start rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-400">
                      {item.period}
                    </span>
                  </div>
                  <div className="mt-5 h-px bg-white/6" />
                  <p className="mt-5 text-sm leading-8 text-slate-400">{item.details}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCE ─────────────────────────────── */}
      <section id="experience" className="py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Experience"
              title="Internship work across AI, data science, and ML."
              description="Hands-on experience building systems using modern AI tools, machine learning pipelines, and deployment-ready workflows."
            />
          </Reveal>

          <div className="mt-12 grid gap-5">
            {experience.map((item, index) => {
              const accent = accentMap[item.color] ?? accentMap.cyan;
              return (
                <Reveal key={item.company} delay={index * 100}>
                  <article className="glass group rounded-2xl p-7 shadow-xl transition-all duration-300 hover:-translate-y-0.5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border ${accent.border} ${accent.bg}`}>
                          <Briefcase className={`h-5 w-5 ${accent.text}`} />
                        </div>
                        <div>
                          <span className={`text-xs font-semibold uppercase tracking-widest ${accent.text}`}>
                            {item.period}
                          </span>
                          <h3 className="mt-1 text-xl font-bold text-white">{item.company}</h3>
                          <p className="mt-0.5 text-sm font-medium text-slate-400">{item.role}</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 h-px bg-white/6" />
                    <ul className="mt-5 space-y-3">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-7 text-slate-400">
                          <span className={`timeline-dot mt-2 flex-shrink-0 h-1.5 w-1.5 rounded-full ${accent.dot}`} style={{ marginTop: '10px', boxShadow: 'none', width: '6px', height: '6px' }} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ───────────────────────────────── */}
      <section id="projects" className="py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Projects"
              title="Selected work from university and internships."
              description="AI-powered applications, machine learning systems, and practical software built from the ground up."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {projects.map((project, index) => {
              const Icon = project.icon;
              const accent = accentMap[project.accent] ?? accentMap.cyan;
              return (
                <Reveal key={project.name} delay={index * 80}>
                  <article className="glass group flex h-full flex-col rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1">
                    {/* Card header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accent.border} ${accent.bg}`}>
                        <Icon className={`h-5 w-5 ${accent.text}`} />
                      </div>
                      <span className={`rounded-full border ${accent.border} ${accent.bg} px-3 py-1 text-xs font-semibold ${accent.text} uppercase tracking-wide`}>
                        {project.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold leading-snug text-white">{project.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{project.description}</p>

                    <ul className="mt-5 flex-1 space-y-2">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <ChevronRight className={`mt-0.5 h-4 w-4 flex-shrink-0 ${accent.text}`} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 space-y-2">
                      <ProjectLink
                        icon={Github}
                        label="View on GitHub"
                        href={project.codeUrl}
                        note="Repository"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SKILLS ─────────────────────────────────── */}
      <section id="skills" className="py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Technical Skills"
              title="Tools and technologies across projects."
              description="A practical stack centred on Python, AI/ML, visualization, and deployment-ready tooling."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, index) => {
              const accent = accentMap[group.accent] ?? accentMap.cyan;
              return (
                <Reveal key={group.title} delay={index * 80}>
                  <div className="glass h-full rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.border} ${accent.bg}`}>
                        <group.icon className={`h-5 w-5 ${accent.text}`} />
                      </div>
                      <h3 className="text-base font-semibold text-white">{group.title}</h3>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="skill-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CERTS + LANGUAGES ──────────────────────── */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-2">
              {/* Certifications */}
              <div className="glass rounded-2xl p-7 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <FileText className="h-5 w-5 text-cyan-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Licenses & Certifications</h3>
                </div>
                <div className="mt-6 space-y-2.5">
                  {certifications.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-white/6 bg-white/3 px-4 py-3 text-sm text-slate-300 transition-colors hover:border-cyan-400/15 hover:text-white"
                    >
                      <Star className="h-3.5 w-3.5 flex-shrink-0 text-cyan-400" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages + Summary */}
              <div className="flex flex-col gap-5">
                <div className="glass rounded-2xl p-7 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
                      <BookOpen className="h-5 w-5 text-violet-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Languages</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {languages.map((item) => (
                      <span key={item} className="rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-1.5 text-sm font-medium text-violet-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="glass flex-1 rounded-2xl p-7 shadow-xl">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <BadgeCheck className="h-5 w-5 text-cyan-400" />
                    Collaboration & Tooling
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Strong in collaborative AI development workflows, LLM-based tooling, and building production-minded prototypes with modern agentic frameworks.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── CONTACT ────────────────────────────────── */}
      <section id="contact" className="pb-24 pt-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
              {/* Left: Main contact */}
              <div className="glass rounded-2xl p-8 shadow-xl sm:p-10">
                <span className="section-eyebrow">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block" />
                  Contact
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s build something{' '}
                  <span className="gradient-text">intelligent</span>.
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  Open to AI engineering, machine learning, data science, and computer vision opportunities.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <ContactCard icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
                  <ContactCard icon={Phone} label="Phone" value={contact.phone} href={`tel:${contact.phone.replace(/\s/g, '')}`} />
                  <ContactCard icon={MapPin} label="Location" value={contact.location} href="#top" />
                </div>
              </div>

              {/* Right: Links & summary */}
              <div className="flex flex-col gap-5">
                <div className="glass rounded-2xl p-6 shadow-xl">
                  <h3 className="text-base font-semibold text-white">Online Profiles</h3>
                  <div className="mt-4 space-y-2.5">
                    <ProfileLink
                      icon={Linkedin}
                      label="LinkedIn"
                      href="https://www.linkedin.com/in/amber-khurshid/"
                      note="linkedin.com/in/amber-khurshid"
                    />
                    <ProfileLink
                      icon={Github}
                      label="GitHub"
                      href="https://github.com/amber-khurshid"
                      note="github.com/amber-khurshid"
                    />
                  </div>
                </div>

                <div className="glass flex-1 rounded-2xl p-6 shadow-xl">
                  <h3 className="text-base font-semibold text-white">Quick Summary</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    FAST AI graduate with internship experience at Netsol Technologies and Bytewise Limited, building projects in generative AI, machine learning, computer vision, and explainable AI.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── FOOTER ─────────────────────────────────── */}
      <footer className="border-t border-white/6 py-8">
        <div className="container mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-600">© 2026 Amber Khurshid. All rights reserved.</p>
          <p className="text-xs text-slate-600">Built with Next.js · Tailwind CSS · TypeScript</p>
        </div>
      </footer>
    </main>
  );
}
