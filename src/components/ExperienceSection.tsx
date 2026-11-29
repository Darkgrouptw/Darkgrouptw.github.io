import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { ExperienceSection as ExperienceTab } from '../types/portfolio';

interface ExperienceSectionProps {
  sections: ExperienceTab[];
  onOpenProject: (categoryId: string, projectId: string) => void;
}

export function ExperienceSection({ sections, onOpenProject }: ExperienceSectionProps) {
  const [activeTabId, setActiveTabId] = useState(sections[0]?.id ?? '');
  const currentTab = sections.find((s) => s.id === activeTabId) ?? sections[0];

  if (!currentTab) return null;

  return (
    <section id="about-me" className="border-b border-white/10 bg-[#14171d] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#50b4c8] uppercase">
              Background
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              About Me
            </h2>
          </div>

          {/* Era Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Experience categories">
            {sections.map((tab) => {
              const isActive = tab.id === currentTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`cursor-pointer rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'border-[#50b4c8] bg-[#50b4c8]/15 text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                  }`}
                >
                  {tab.tabTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Columns */}
        <div
          className={`mt-12 grid gap-10 ${
            currentTab.columns.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
          }`}
        >
          {currentTab.columns.map((col) => (
            <div key={col.sectionTitle}>
              <h3 className="mb-6 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                {col.sectionTitle}
              </h3>

              <div className="relative space-y-8 border-l-2 border-white/15 pl-6">
                {col.items.map((item, idx) => (
                  <article key={`${item.organization}-${idx}`} className="relative">
                    {/* Timeline node */}
                    <span className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 border-[#50b4c8] bg-[#14171d]" />

                    <div className="rounded-xl border border-white/10 bg-[#191d25] p-5 transition hover:border-white/20">
                      <p className="font-mono text-xs text-slate-400">{item.period}</p>
                      <h4 className="mt-1.5 font-display text-lg font-semibold text-[#e9c46a]">
                        {item.title}
                      </h4>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                        <a
                          href={item.organizationUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#50b4c8] hover:underline"
                        >
                          {item.organization}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      </div>

                      {item.products && item.products.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                            Products
                          </span>
                          {item.products.map((product) => {
                            const name = typeof product === 'string' ? product : product.name;
                            const url = typeof product === 'string' ? undefined : product.url;

                            if (url) {
                              return (
                                <a
                                  key={name}
                                  href={url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-md border border-[#50b4c8]/30 bg-[#50b4c8]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#8fd8e6] transition hover:border-[#50b4c8]/70 hover:bg-[#50b4c8]/20 hover:text-white"
                                >
                                  {name}
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              );
                            }

                            return (
                              <span
                                key={name}
                                className="rounded-md border border-[#50b4c8]/30 bg-[#50b4c8]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#8fd8e6]"
                              >
                                {name}
                              </span>
                            );
                          })}
                        </div>
                      )}

                      {item.description && (
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      )}

                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-3.5 list-disc space-y-2 pl-5 text-sm text-slate-300 marker:text-[#50b4c8]/70">
                          {item.highlights.map((hl, hIdx) => (
                            <li key={hIdx} className="leading-relaxed">
                              <span>{hl.text}</span>{' '}
                              {hl.linkUrl && (
                                <a
                                  href={hl.linkUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-0.5 text-[#50b4c8] hover:underline"
                                >
                                  {hl.linkText || 'Link'}
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.groups && item.groups.length > 0 && (
                        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                          {item.groups.map((grp) => (
                            <div
                              key={grp.label}
                              className="rounded-lg border border-white/5 bg-[#14171d]/70 p-4"
                            >
                              <h5 className="font-mono text-xs font-semibold tracking-wider text-[#50b4c8] uppercase">
                                {grp.label}
                              </h5>
                              <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-300">
                                {grp.bullets.map((b, bIdx) => (
                                  <li key={bIdx}>
                                    {b.text}{' '}
                                    {b.linkUrl && (
                                      <a
                                        href={b.linkUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[#50b4c8] hover:underline"
                                      >
                                        ({b.linkText || 'Link'})
                                      </a>
                                    )}
                                  </li>
                                ))}
                              </ol>
                            </div>
                          ))}
                        </div>
                      )}

                      {item.projectRef && (
                        <div className="mt-3">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenProject(item.projectRef!.categoryId, item.projectRef!.projectId)
                            }
                            className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-[#50b4c8] hover:underline"
                          >
                            {item.projectRef.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
