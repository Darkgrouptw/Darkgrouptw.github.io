import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Code2, FileText, PlayCircle, X } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assets';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const images = project.images;
  const hasMultipleImages = images.length > 1;
  const docEntries = Object.entries(project.documents);

  const prevImage = () => {
    setImageIndex((idx) => (idx - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    setImageIndex((idx) => (idx + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#181c24] text-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#181c24]/95 px-6 py-4 backdrop-blur-md">
          <h3 id="modal-project-title" className="font-display text-xl font-bold text-white">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Image Gallery */}
          {images.length > 0 && (
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0e1015]">
              <div className="flex h-64 items-center justify-center sm:h-80">
                <img
                  src={resolveAssetUrl(images[imageIndex])}
                  alt={`${project.title} preview ${imageIndex + 1}`}
                  className="h-full w-full object-contain"
                />
              </div>

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <div className="absolute right-0 bottom-3 left-0 flex justify-center gap-1.5">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImageIndex(idx)}
                        aria-label={`Go to image ${idx + 1}`}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          idx === imageIndex ? 'w-5 bg-[#50b4c8]' : 'w-2 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Description */}
          {project.description && (
            <div
              className="text-sm leading-relaxed text-slate-300 [&_a]:text-[#50b4c8] [&_a]:underline [&_b]:text-white [&_.alert]:mb-3 [&_.alert]:rounded-lg [&_.alert]:border [&_.alert]:border-amber-500/30 [&_.alert]:bg-amber-500/10 [&_.alert]:px-3 [&_.alert]:py-2 [&_.alert]:text-amber-200"
              dangerouslySetInnerHTML={{ __html: project.description }}
            />
          )}

          {/* MoreDetails */}
          {project.moreDetails.length > 0 && (
            <div className="border-t border-white/10 pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#e9c46a] uppercase">
                Things I did in this project
              </h4>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-300 [&_a]:text-[#50b4c8] [&_a]:underline [&_b]:text-white">
                {project.moreDetails.map((detail, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: detail }} />
                ))}
              </ul>
            </div>
          )}

          {/* Links Grid: Videos / Code / Documents */}
          <div className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-[#13161d] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-400 uppercase">
                <PlayCircle className="h-4 w-4 text-[#50b4c8]" />
                Video(s)
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {project.videoLinks.length > 0 ? (
                  project.videoLinks.map((url, idx) => (
                    <li key={url}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#50b4c8] hover:underline"
                      >
                        Link {idx + 1}
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="text-slate-500">N/A</li>
                )}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#13161d] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-400 uppercase">
                <Code2 className="h-4 w-4 text-[#e9c46a]" />
                Code(s)
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {project.code ? (
                  <li>
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#50b4c8] hover:underline"
                    >
                      GitHub
                    </a>
                  </li>
                ) : (
                  <li className="text-slate-500">N/A</li>
                )}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#13161d] p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-400 uppercase">
                <FileText className="h-4 w-4 text-slate-300" />
                Document(s)
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm">
                {docEntries.length > 0 ? (
                  docEntries.map(([label, entry]) => {
                    const isDisabled =
                      typeof entry === 'object' && (entry.disabled || !entry.url);
                    const url = typeof entry === 'string' ? entry : (entry.url ?? '');
                    const note = typeof entry === 'object' ? entry.note : undefined;

                    if (isDisabled) {
                      return (
                        <li key={label} className="text-slate-500">
                          <span className="font-medium text-slate-400">{label}</span>
                          {note && <span className="mt-0.5 block text-xs text-slate-500">{note}</span>}
                        </li>
                      );
                    }

                    return (
                      <li key={label}>
                        <a
                          href={resolveAssetUrl(url)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#50b4c8] hover:underline"
                        >
                          {label}
                        </a>
                      </li>
                    );
                  })
                ) : (
                  <li className="text-slate-500">N/A</li>
                )}
              </ul>
            </div>
          </div>

          {/* HashTags */}
          {project.hashTags.length > 0 && (
            <div className="flex flex-wrap justify-end gap-2 border-t border-white/10 pt-4">
              {project.hashTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
