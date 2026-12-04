import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Cpu, Database, Gauge } from 'lucide-react';
import { ARCHITECTURE_NODES, TECH_CATEGORIES } from '../data/content';

const TAB_ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Database,
  ai: Cpu,
  automation: Gauge,
};

export function TechStack() {
  const [activeTabId, setActiveTabId] = useState(TECH_CATEGORIES[0].id);
  const [activeLayer, setActiveLayer] = useState(ARCHITECTURE_NODES[0].step);

  const activeCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeTabId) ?? TECH_CATEGORIES[0];

  return (
    <section id="tech" className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:px-10 md:py-32">
        <p className="editorial-label">TECHNOLOGY &amp; ENGINEERING</p>
        <h2 className="section-h2 mt-4 text-[var(--foreground)]">
          Engineered for <em className="font-normal italic text-[var(--primary)]">clarity</em> and
          scale.
        </h2>

        {/* Interactive Category Tabs */}
        <div className="mt-10 flex flex-wrap gap-3 border-b border-[var(--border)] pb-6">
          {TECH_CATEGORIES.map((category) => {
            const Icon = TAB_ICONS[category.id] ?? Code2;
            const isActive = category.id === activeTabId;
            return (
              <button
                key={category.id}
                type="button"
                data-cursor-theme={isActive ? 'dark' : undefined}
                onClick={() => setActiveTabId(category.id)}
                className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-200 ${
                  isActive
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                    : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]/75 hover:border-[var(--foreground)]/40 hover:text-[var(--foreground)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Stack Grid */}
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <p className="max-w-2xl text-[17px] font-light text-[var(--muted-foreground)]">
            {activeCategory.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeCategory.items.map((tech) => (
              <div
                key={tech.name}
                className="border border-[var(--border)] bg-[var(--card)] p-5 transition-colors duration-200 hover:border-[var(--primary)]/50"
              >
                <h3 className="font-display text-lg font-semibold text-[var(--foreground)]">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-sm font-light text-[var(--muted-foreground)]">
                  {tech.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Solution Architecture Diagram */}
        <div className="mt-16 border border-[var(--border)] bg-[var(--card)] p-6 md:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="editorial-label">SYSTEM ARCHITECTURE</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--foreground)]">
                How the layers connect
              </h3>
            </div>
            <p className="text-sm font-light text-[var(--muted-foreground)]">
              Select a layer to inspect how frontend, APIs, AI agents, and performance fit together.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
            {ARCHITECTURE_NODES.map((node, index) => {
              const selected = activeLayer === node.step;
              return (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => setActiveLayer(node.step)}
                  className={`relative flex flex-col justify-between border p-5 text-left transition-all duration-200 ${
                    selected
                      ? 'border-[var(--primary)] bg-[var(--background)]'
                      : 'border-[var(--border)] bg-[var(--background)]/50 hover:border-[var(--foreground)]/30'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="editorial-label">{node.step}</span>
                      {index < ARCHITECTURE_NODES.length - 1 && (
                        <ArrowRight className="hidden h-4 w-4 text-[var(--muted-foreground)]/50 md:block" />
                      )}
                    </div>
                    <p className="mt-3 text-[11px] font-medium tracking-[0.16em] text-[var(--muted-foreground)] uppercase">
                      {node.layer}
                    </p>
                    <h4 className="font-display mt-1 text-lg font-semibold text-[var(--foreground)]">
                      {node.title}
                    </h4>
                  </div>

                  <p className="mt-4 text-sm font-light text-[var(--muted-foreground)]">
                    {node.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
