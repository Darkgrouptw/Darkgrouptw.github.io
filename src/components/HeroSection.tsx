import { useState } from 'react';
import { ChevronDown, ExternalLink, FileText, Globe, Layers } from 'lucide-react';
import type { ProfileData } from '../types/portfolio';
import { ShaderCanvas } from './ShaderCanvas';

interface HeroSectionProps {
  profile: ProfileData;
}

type PanelMode = 'none' | 'skills' | 'links';

export function HeroSection({ profile }: HeroSectionProps) {
  const [activePanel, setActivePanel] = useState<PanelMode>('none');

  const togglePanel = (mode: Exclude<PanelMode, 'none'>) => {
    setActivePanel((prev) => (prev === mode ? 'none' : mode));
  };

  const renderLinkIcon = (type: string) => {
    switch (type) {
      case 'cv':
        return <FileText className="h-5 w-5 text-[#e9c46a]" />;
      case 'linkedin':
        return <ExternalLink className="h-5 w-5 text-[#50b4c8]" />;
      default:
        return <Globe className="h-5 w-5 text-slate-400" />;
    }
  };

  return (
    <section
      id="main"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/10 pt-16"
    >
      <ShaderCanvas />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {profile.greeting}
          </h1>
          <p className="mt-3 font-display text-xl font-medium text-[#50b4c8] sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-5 text-lg font-semibold text-[#e9c46a] sm:text-xl">
            “{profile.keywords}”
          </p>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">{profile.subtitle}</p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              id="btn-toggle-skills"
              onClick={() => togglePanel('skills')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                activePanel === 'skills'
                  ? 'border-[#50b4c8] bg-[#50b4c8]/15 text-white'
                  : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              <Layers className="h-4 w-4 text-[#50b4c8]" />
              Skills
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  activePanel === 'skills' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <button
              type="button"
              id="btn-toggle-links"
              onClick={() => togglePanel('links')}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                activePanel === 'links'
                  ? 'border-[#e9c46a] bg-[#e9c46a]/15 text-white'
                  : 'border-white/15 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              <ExternalLink className="h-4 w-4 text-[#e9c46a]" />
              Other links
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  activePanel === 'links' ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Skills Matrix Panel */}
          {activePanel === 'skills' && (
            <div className="mt-6 rounded-xl border border-white/10 bg-[#161920]/90 p-5 backdrop-blur-md">
              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <h2 className="font-mono text-xs font-semibold tracking-wider text-[#e9c46a] uppercase">
                    Expert
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {profile.skills.expert.map((skill) => (
                      <li key={skill} className="leading-snug">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <h2 className="font-mono text-xs font-semibold tracking-wider text-[#50b4c8] uppercase">
                    Good At
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {profile.skills.goodAt.map((skill) => (
                      <li key={skill} className="leading-snug">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Familiar
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {profile.skills.ok.map((skill) => (
                      <li key={skill} className="leading-snug">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Other Links Panel */}
          {activePanel === 'links' && (
            <div
              className={`mt-6 grid grid-cols-1 gap-3 ${
                profile.links.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              }`}
            >
              {profile.links.map((link) => {
                if (link.disabled) {
                  return (
                    <div
                      key={link.label}
                      className="flex items-center gap-3 rounded-xl border border-white/5 bg-[#161920]/50 px-4 py-3 text-slate-500 opacity-60"
                      title="Link disabled"
                    >
                      {renderLinkIcon(link.type)}
                      <span className="text-sm font-medium">{link.label}</span>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#161920]/90 px-4 py-3 text-slate-200 backdrop-blur-md transition hover:border-[#50b4c8]/60 hover:bg-[#1c2029] hover:text-white"
                  >
                    {renderLinkIcon(link.type)}
                    <span className="text-sm font-medium">{link.label}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
