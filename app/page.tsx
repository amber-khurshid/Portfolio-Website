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
} from 'lucide-react';
import Reveal from '@/components/reveal';
import ScrollProgress from '@/components/scroll-progress';

const contact = {
  email: 'amberkhurshidraja@gmail.com',
  phone: '+92 304 5584092',
  location: 'Islamabad, Pakistan',
};

const profileImage = '/profile_picture.jpg';

const education = [
  {
    school: 'FAST – National University of Computer and Emerging Sciences',
    degree: 'BS in Artificial Intelligence',
    period: 'Aug 2022 – Jun 2026',
    details:
      'Data Structures, Database Systems, Operating Systems, Artificial Intelligence,Generative AI, Machine Learning, Artificial Neural Networks, Big Data Analytics, Computer Vision,Generative AI,  Embedded Artificial Intelligence, Natural Language Processing.',
  },
];

const experience = [
  {
    company: 'Netsol Technologies',
    role: 'AI / Data Science Intern',
    period: 'Internship',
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
    name: 'University Management System and Student Services',
    tag: 'Web Application',
    icon: Briefcase,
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
    description: 'A deep learning model for pneumonia detection from chest X-ray images.',
    bullets: ['Improved diagnostic support with real-time inference.', 'Computer vision and deep learning workflow.'],
    codeUrl: 'https://github.com/amber-khurshid/Pneumonia_Detection',
    demoUrl: '#',
  },
  {
    name: 'Multi-Class Hand Sign Language Classification',
    tag: 'Machine Learning',
    icon: Layers3,
    description: 'A machine learning model for accurate recognition of sign language gestures.',
    bullets: ['Built using Python and machine learning libraries.', 'Focused on robust gesture recognition.'],
    codeUrl: 'https://github.com/amber-khurshid/Multi-Class-Classification-of-Hand-Sign-Language',
    demoUrl: '#',
  },
  {
    name: 'Adversarial Phishing Detection Real-Time XAI API',
    tag: 'Cybersecurity / XAI',
    icon: ScanSearch,
    description:
      'A real-time phishing detection API using a transformer, Random Forest, and XGBoost with explainability.',
    bullets: [
      'SHAP and LIME for top-10 feature attributions in JSON responses.',
      'Tested against 500+ LLM-generated adversarial phishing samples.',
      'Built with Python, Hugging Face, FastAPI, SHAP, LIME, Random Forest, XGBoost, and pyngrok.',
    ],
    codeUrl: 'https://github.com/amber-khurshid/PhishShield-XAI',
    
  },
];

const skills = [
  {
    title: 'Languages',
    icon: Code2,
    items: ['Python', 'C', 'C++', 'JavaScript', 'Shell Scripting'],
  },
  {
    title: 'AI / ML',
    icon: BrainCircuit,
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI'],
  },
  {
    title: 'Frameworks',
    icon: Layers3,
    items: ['TensorFlow', 'Scikit-learn', 'Streamlit'],
  },
  {
    title: 'Data & Visualization',
    icon: MonitorSmartphone,
    items: ['SQL', 'pandas', 'NumPy', 'Matplotlib', 'Power BI'],
  },
  {
    title: 'Tools',
    icon: Server,
    items: ['Jupyter Notebook', 'Anaconda', 'VS Code', 'Git', 'GitHub', 'Cursor', 'Claude Code', 'Openclaw', 'NanoClaw'],
  },
  {
    title: 'AI Development Tools',
    icon: Wand2,
    items: ['Agentic coding assistants', 'LLM-based development workflows', 'Claude', 'Cursor', 'OpenAI tools'],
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

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.3em] text-cyan-200">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-300 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <p className="mt-4 text-lg leading-8 text-slate-300">{description}</p>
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
      className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/10"
    >
      <Icon className="h-5 w-5 text-cyan-300" />
      <div className="mt-4 text-sm text-slate-400">{label}</div>
      <div className="mt-1 break-all text-sm font-medium text-white">{value}</div>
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
      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
    >
      <span className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-cyan-300" />
        <span>
          <span className="block font-medium text-white">{label}</span>
          <span className="block text-sm text-slate-400">{note}</span>
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-slate-400" />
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
  const placeholderNote = label === 'Live Demo' ? '' : 'Repository link';

  if (isPlaceholder) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-dashed border-white/10 bg-slate-950/40 px-4 py-4 text-slate-300 opacity-85">
        <span className="flex items-center gap-3">
          <Icon className="h-5 w-5 text-cyan-300" />
          <span>
            <span className="block font-medium text-white">{label}</span>
            <span className="block text-sm text-slate-400">{placeholderNote}</span>
          </span>
        </span>
        <span className="text-xs uppercase tracking-[0.2em] text-slate-500"></span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target={href === '#' ? undefined : '_blank'}
      rel={href === '#' ? undefined : 'noreferrer'}
      className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-4 text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
    >
      <span className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-cyan-300" />
        <span>
          <span className="block font-medium text-white">{label}</span>
          <span className="block text-sm text-slate-400">{note}</span>
        </span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-slate-400" />
    </a>
  );
}

export default function Home() {
  return (
    <main className="relative isolate">
      <ScrollProgress />
      <div className="site-grid" />
      <div className="site-aurora" />

      <header className="sticky top-0 z-50 border-b border-cyan-300/10 bg-slate-950/55 backdrop-blur-2xl">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="#top" className="flex items-center gap-3">
            <span className="relative grid h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-glow">
              <Image src={profileImage} alt="Amber Khurshid profile picture" fill className="object-cover" sizes="44px" priority />
            </span>
            <span className="hidden sm:block">
              <span className="block text-sm font-semibold text-white">Amber Khurshid</span>
              <span className="block text-xs text-slate-400">AI Engineer Portfolio</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-200">About</a>
            <a href="#education" className="transition hover:text-cyan-200">Education</a>
            <a href="#experience" className="transition hover:text-cyan-200">Experience</a>
            <a href="#projects" className="transition hover:text-cyan-200">Projects</a>
            <a href="#contact" className="transition hover:text-cyan-200">Contact</a>
          </nav>

          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:-translate-y-0.5 hover:bg-cyan-400/20"
          >
            Email Me
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial opacity-90" />
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl animate-float" />
        <div className="absolute right-[-4rem] top-32 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute left-10 bottom-10 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="container mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 shadow-lg shadow-cyan-500/10">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                AI Engineer • Data Science Intern • Machine Learning Developer
              </div>
              <h1 className="mt-6 max-w-3xl text-5xl font-bold tracking-tight text-white text-balance sm:text-6xl lg:text-7xl">
                Amber Khurshid
                <span className="mt-3 block bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                  Building intelligent systems with AI and ML
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 text-balance">
                BS in Artificial Intelligence graduate from FAST with hands-on experience in Generative AI, machine learning, computer vision, explainable AI, and full-stack AI product development.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-400/30"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/10 px-6 py-3 text-sm font-semibold text-violet-100 transition hover:-translate-y-0.5 hover:bg-violet-400/15"
                >
                  Contact
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Focus', value: 'AI / ML / CV' },
                  { label: 'Education', value: 'FAST NUCES' },
                  { label: 'Availability', value: 'Open to opportunities' },
                ].map((item) => (
                  <div key={item.label} className="glass rounded-3xl p-5 shadow-xl transition hover:-translate-y-1 hover:border-cyan-300/25">
                    <div className="text-sm text-cyan-200/80">{item.label}</div>
                    <div className="mt-2 text-lg font-semibold text-white">{item.value}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="lg:pl-10">
              <div className="relative mx-auto max-w-md">
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/25 via-sky-500/10 to-violet-500/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-glow">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-sm text-slate-400">Profile Snapshot</p>
                      <h2 className="text-xl font-semibold text-white">AI Engineer Portfolio</h2>
                    </div>
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300 animate-pulseSoft">
                      Open for opportunities
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-center rounded-[2rem] border border-white/10 bg-white/5 px-6 py-8 text-center">
                    <div className="relative h-56 w-56 overflow-hidden rounded-full border border-white/10 bg-slate-950 p-2 shadow-[0_20px_80px_rgba(34,211,238,0.16)] sm:h-64 sm:w-64">
                      <Image
                        src={profileImage}
                        alt="Amber Khurshid profile picture"
                        fill
                        className="rounded-full object-cover"
                        sizes="(max-width: 640px) 224px, 256px"
                        priority
                      />
                    </div>
                    <div className="mt-5">
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Profile Picture</p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">Amber Khurshid</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        AI engineer focused on generative AI, machine learning, and computer vision.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/5 p-4 transition hover:-translate-y-1 hover:bg-cyan-300/10">
                      <BrainCircuit className="h-6 w-6 text-cyan-300" />
                      <p className="mt-4 text-sm text-cyan-200/80">Generative AI</p>
                      <p className="mt-1 font-semibold text-white">LangChain, LangGraph, HuggingFace, Mistral-7B</p>
                    </div>
                    <div className="rounded-3xl border border-violet-300/20 bg-violet-300/5 p-4 transition hover:-translate-y-1 hover:bg-violet-300/10">
                      <Eye className="h-6 w-6 text-violet-300" />
                      <p className="mt-4 text-sm text-violet-200/80">Computer Vision</p>
                      <p className="mt-1 font-semibold text-white">Image-based training, inference, and diagnostics</p>
                    </div>
                    <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/5 p-4 transition hover:-translate-y-1 hover:bg-emerald-300/10">
                      <Cpu className="h-6 w-6 text-emerald-300" />
                      <p className="mt-4 text-sm text-emerald-200/80">Machine Learning</p>
                      <p className="mt-1 font-semibold text-white">Classification, preprocessing, evaluation, deployment</p>
                    </div>
                    <div className="rounded-3xl border border-fuchsia-300/20 bg-fuchsia-300/5 p-4 transition hover:-translate-y-1 hover:bg-fuchsia-300/10">
                      <Bot className="h-6 w-6 text-fuchsia-300" />
                      <p className="mt-4 text-sm text-fuchsia-200/80">Agentic AI</p>
                      <p className="mt-1 font-semibold text-white">RAG systems, workflows, automation, and orchestration</p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-5">
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                      <BadgeCheck className="h-4 w-4 text-cyan-300" />
                      Internship experience in AI / Data Science and Machine Learning
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['Python', 'TensorFlow', 'Streamlit', 'FastAPI', 'SQL', 'Power BI'].map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="About"
              title="Focused on practical AI that solves real problems."
              description="Amber Khurshid blends academic foundations with hands-on internship and university project experience across AI, data science, machine learning, computer vision, and explainable systems."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: GraduationCap, title: 'AI graduate', text: 'BS in Artificial Intelligence from FAST, completed in 2026.' },
              { icon: Briefcase, title: 'Internship experience', text: 'Netsol Technologies and Bytewise Limited experience in AI and ML workflows.' },
              { icon: Trophy, title: 'Product-oriented builder', text: 'Projects span CPQ, health tech, NLP, computer vision, and cybersecurity.' },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 120}>
                <div className="glass h-full rounded-[1.75rem] p-6 shadow-xl transition hover:-translate-y-1 hover:border-cyan-400/30">
                  <item.icon className="h-8 w-8 text-cyan-300" />
                  <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Education"
              title="Academic foundation in artificial intelligence."
              description="Coursework covers core computer science, machine learning, and advanced AI topics used throughout the portfolio."
            />
          </Reveal>

          <div className="mt-10 grid gap-6">
            {education.map((item, index) => (
              <Reveal key={item.school} delay={index * 120}>
                <div className="glass rounded-[1.75rem] p-6 shadow-xl">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold text-white">{item.school}</h3>
                      <p className="mt-2 text-lg text-cyan-200">{item.degree}</p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-5 leading-8 text-slate-300">{item.details}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Experience"
              title="Internship work across data science, AI, and applied machine learning."
              description="Hands-on experience building and evaluating systems that use modern AI tools, machine learning pipelines, and practical deployment workflows."
            />
          </Reveal>

          <div className="mt-10 grid gap-6">
            {experience.map((item, index) => (
              <Reveal key={item.company} delay={index * 120}>
                <article className="glass rounded-[1.75rem] p-6 shadow-xl">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">{item.period}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">{item.company}</h3>
                      <p className="mt-1 text-lg text-slate-300">{item.role}</p>
                    </div>
                  </div>
                  <ul className="mt-6 grid gap-3 text-slate-200">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 leading-7">
                        <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.55)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Projects"
              title="Selected projects from university and internship work."
              description="A portfolio of AI-powered applications, machine learning systems, and practical software projects."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Reveal key={project.name} delay={index * 120}>
                  <article className="glass flex h-full flex-col rounded-[1.75rem] p-6 shadow-xl transition hover:-translate-y-1 hover:border-cyan-400/30">
                    <div className="flex items-center justify-between gap-4">
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
                        {project.tag}
                      </span>
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold text-white">{project.name}</h3>
                    <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
                    <ul className="mt-6 space-y-3 text-sm text-slate-200">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-cyan-300" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 grid gap-3">
                      <ProjectLink
                        icon={Github}
                        label="GitHub Code"
                        href={project.codeUrl}
                        note="GitHub repository"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Technical Skills"
              title="Tools and technologies used across projects and internships."
              description="A practical stack centered on Python, AI/ML, visualization, and deployment-friendly tooling."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((group, index) => (
              <Reveal key={group.title} delay={index * 120}>
                <div className="glass h-full rounded-[1.75rem] p-6 shadow-xl">
                  <div className="flex items-center gap-3">
                    <group.icon className="h-6 w-6 text-cyan-300" />
                    <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass rounded-[2rem] p-8 shadow-xl">
                <div className="flex items-center gap-3">
                  <FileText className="h-6 w-6 text-cyan-300" />
                  <h3 className="text-xl font-semibold text-white">Licenses & Certifications</h3>
                </div>
                <div className="mt-6 space-y-3">
                  {certifications.map((item, index) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-200" style={{ transitionDelay: `${index * 100}ms` }}>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-[2rem] p-8 shadow-xl">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-6 w-6 text-cyan-300" />
                  <h3 className="text-xl font-semibold text-white">Languages</h3>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {languages.map((item, index) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-7 text-slate-200">
                  Strong in collaborative workflows, AI development tools, and building production-minded prototypes.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="pb-20 pt-10 sm:pb-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
              <div className="glass rounded-[2rem] p-8 shadow-xl sm:p-10">
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Contact</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Let’s build something intelligent.
                </h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  Open to AI engineering, machine learning, data science, and computer vision opportunities.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <ContactCard icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
                  <ContactCard icon={Phone} label="Phone" value={contact.phone} href={`tel:${contact.phone.replace(/\s/g, '')}`} />
                  <ContactCard icon={MapPin} label="Location" value={contact.location} href="#top" />
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="glass rounded-[2rem] p-8 shadow-xl">
                  <h3 className="text-xl font-semibold text-white">Profiles</h3>
                  <div className="mt-6 space-y-3">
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

                <div className="glass rounded-[2rem] p-8 shadow-xl">
                  <h3 className="text-xl font-semibold text-white">Quick Summary</h3>
                  <p className="mt-3 text-slate-300">
                    FAST AI graduate with internship experience at Netsol Technologies and Bytewise Limited, and projects spanning generative AI, machine learning, computer vision, and explainable AI.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="container mx-auto flex max-w-7xl flex-col gap-4 px-4 text-sm text-slate-400 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
          <p>Built for Amber Khurshid.</p>
          <p>Designed with Next.js, Tailwind CSS, and TypeScript.</p>
        </div>
      </footer>
    </main>
  );
}
