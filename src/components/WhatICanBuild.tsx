import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bot,
  Cpu,
  Globe,
  Layers,
  LayoutDashboard,
  SearchCheck,
  ServerCog,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { BUILD_CAPABILITIES, type BuildCapability } from '../data/content';

const CAPABILITY_ICONS: Record<string, typeof Globe> = {
  'business-websites': Globe,
  'custom-web-apps': Layers,
  'saas-platforms': LayoutDashboard,
  'ai-applications': Sparkles,
  'intelligent-agents': Bot,
  'workflow-automation': Workflow,
  'management-systems': Cpu,
  'api-backend': ServerCog,
  'seo-platforms': SearchCheck,
};

const CATEGORIES = ['All', 'Web & Product', 'AI & Automation', 'Systems & Backend'] as const;

export function WhatICanBuild() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCategory === 'All'
      ? BUILD_CAPABILITIES
      : BUILD_CAPABILITIES.filter((item) => item.category === activeCategory);

  return (
    <section id="capabilities" className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="editorial-label">CAPABILITIES & SERVICES</p>
          <h2 className="section-h2 mt-4 text-[var(--foreground)]">
            What I can <em className="font-normal italic text-[var(--primary)]">build</em>.
          </h2>
        </div>

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                data-cursor-theme={isActive ? 'dark' : undefined}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors duration-200 ${
                  isActive
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                    : 'border-[var(--border)] bg-transparent text-[var(--muted-foreground)] hover:border-[var(--foreground)]/40 hover:text-[var(--foreground)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item: BuildCapability, idx: number) => {
          const Icon = CAPABILITY_ICONS[item.id] ?? Globe;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col justify-between border border-[var(--border)] bg-[var(--card)] p-7 transition-colors duration-300 hover:border-[var(--primary)]/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="editorial-label">{item.index}</span>
                  <Icon className="h-5 w-5 text-[var(--primary)] transition-transform duration-300 group-hover:scale-110" />
                </div>

                <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-[var(--foreground)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.65] font-light text-[var(--muted-foreground)]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                {item.deliverables.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium tracking-[0.08em] text-[var(--foreground)]/75 uppercase"
                  >
                    · {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
