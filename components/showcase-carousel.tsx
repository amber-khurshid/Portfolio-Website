'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, BadgeCheck, Bot, BrainCircuit, Eye, Layers3, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const slides = [
  {
    eyebrow: 'Profile',
    title: 'Amber Khurshid',
    description: 'AI Engineer • Data Science Intern • Machine Learning Developer',
    accent: 'Open for opportunities',
    content: (
      <div className="flex flex-col items-center text-center">
        <div className="relative h-56 w-56 overflow-hidden rounded-full border border-white/10 bg-slate-950 p-2 shadow-[0_20px_80px_rgba(34,211,238,0.18)] sm:h-64 sm:w-64">
          <Image
            src="/public/profile_picture.jpeg"
            
            alt="Amber Khurshid profile picture"
            fill
            className="rounded-full object-cover"
            sizes="(max-width: 640px) 224px, 256px"
            priority
          />
        </div>
        <p className="mt-6 text-sm uppercase tracking-[0.3em] text-cyan-300">Profile Picture</p>
        <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
          Building intelligent systems with generative AI, machine learning, computer vision, and full-stack AI workflows.
        </p>
      </div>
    ),
  },
  {
    eyebrow: 'Strengths',
    title: 'Practical AI delivery',
    description: 'Hands-on experience across internships, university projects, and deployment-ready AI workflows.',
    accent: 'Interactive slide',
    content: (
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { icon: BrainCircuit, title: 'Generative AI', text: 'LangChain, LangGraph, HuggingFace, Mistral-7B' },
          { icon: Eye, title: 'Computer Vision', text: 'Image inference, diagnostics, and analysis' },
          { icon: Layers3, title: 'Machine Learning', text: 'Classification, evaluation, and deployment' },
          { icon: Bot, title: 'Agentic AI', text: 'RAG systems, orchestration, and automation' },
        ].map((item) => (
          <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <item.icon className="h-6 w-6 text-cyan-300" />
            <p className="mt-4 text-sm text-slate-400">{item.title}</p>
            <p className="mt-1 text-sm font-semibold text-white">{item.text}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    eyebrow: 'Highlights',
    title: 'Built for real impact',
    description: 'Scroll through the portfolio to see projects, experience, and technical depth.',
    accent: 'Auto-playing carousel',
    content: (
      <div className="space-y-3">
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-slate-200">
          <div className="flex items-center gap-2 text-cyan-200">
            <Sparkles className="h-4 w-4" />
            Featured focus areas
          </div>
          <p className="mt-3 leading-7">Python, TensorFlow, Streamlit, FastAPI, SQL, Power BI, and AI development tools.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {['FAST NUCES', 'Netsol Technologies', 'Bytewise Limited'].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm text-slate-200">
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function ShowcaseCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/25 via-sky-500/10 to-violet-500/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-glow">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-sm text-slate-400">Interactive showcase</p>
            <h2 className="text-xl font-semibold text-white">Swipe through highlights</h2>
          </div>
          <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
            Slide {active + 1}/{slides.length}
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {slides.map((slide) => (
              <section key={slide.title} className="w-full flex-shrink-0 px-6 py-8">
                <div className="flex min-h-[470px] flex-col justify-between gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{slide.eyebrow}</p>
                    <h3 className="mt-3 text-3xl font-semibold text-white">{slide.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{slide.description}</p>
                  </div>

                  <div className="flex-1">{slide.content}</div>

                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3">
                    <span className="text-xs uppercase tracking-[0.25em] text-slate-400">{slide.accent}</span>
                    <BadgeCheck className="h-4 w-4 text-cyan-300" />
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-4">
          <button
            type="button"
            onClick={() => goToSlide(active - 1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
            aria-label="Previous slide"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all ${index === active ? 'w-8 bg-cyan-300' : 'w-2.5 bg-white/30'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToSlide(active + 1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
            aria-label="Next slide"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
