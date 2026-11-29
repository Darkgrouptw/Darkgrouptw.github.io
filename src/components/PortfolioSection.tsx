import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { PortfolioCategory, PortfolioProject } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assets';

interface PortfolioCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

function PortfolioCard({ project, onSelect }: PortfolioCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = project.images;
  const hasMultiple = images.length > 1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <article
      onClick={() => onSelect(project)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#191d25] transition duration-200 hover:-translate-y-1 hover:border-[#50b4c8]/50 hover:shadow-xl hover:shadow-black/30"
    >
      {/* Image Carousel */}
      <div className="relative h-52 w-full overflow-hidden bg-[#0e1015]">
        {images.length > 0 ? (
          <img
            src={resolveAssetUrl(images[imgIdx])}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">
            No preview image
          </div>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous preview"
              className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-1.5 text-white opacity-0 transition group-hover:opacity-100 hover:bg-black/85"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next preview"
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-1.5 text-white opacity-0 transition group-hover:opacity-100 hover:bg-black/85"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute right-0 bottom-2 left-0 flex justify-center gap-1">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImgIdx(idx);
                  }}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    idx === imgIdx ? 'w-4 bg-[#50b4c8]' : 'w-1.5 bg-white/40'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <span className="absolute top-2.5 right-2.5 rounded-md bg-black/60 p-1.5 text-slate-300 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="font-display text-base font-semibold text-white transition group-hover:text-[#50b4c8]">
          {project.title}
        </h3>

        {project.hashTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.hashTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-400"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

interface PortfolioSectionProps {
  categories: PortfolioCategory[];
  activeCategoryId: string;
  onCategoryChange: (categoryId: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({
  categories,
  activeCategoryId,
  onCategoryChange,
  onSelectProject,
}: PortfolioSectionProps) {
  const activeCategory = categories.find((c) => c.id === activeCategoryId) ?? categories[0];

  if (!activeCategory) return null;

  return (
    <section id="portfolio" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-[#50b4c8] uppercase">
            Selected Works
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Portfolio
          </h2>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2 border-b border-white/10 pb-4"
          role="tablist"
          aria-label="Portfolio categories"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border-[#50b4c8] bg-[#50b4c8]/15 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                <span>{cat.title}</span>
                <span className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-xs text-slate-400">
                  {cat.projects.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory.projects.map((project) => (
            <PortfolioCard key={project.id} project={project} onSelect={onSelectProject} />
          ))}
        </div>
      </div>
    </section>
  );
}
