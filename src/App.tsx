import { useState } from 'react';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import experienceData from './data/experience.json';
import portfolioData from './data/portfolio.json';
import profileData from './data/profile.json';
import type {
  ExperienceSection as ExperienceTab,
  PortfolioCategory,
  PortfolioProject,
  ProfileData,
} from './types/portfolio';

const profile = profileData as ProfileData;
const experiences = experienceData as ExperienceTab[];
const portfolio = portfolioData as PortfolioCategory[];

export function App() {
  const [activeCategoryId, setActiveCategoryId] = useState(portfolio[0]?.id ?? '');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const handleOpenProjectFromExperience = (categoryId: string, projectId: string) => {
    const category = portfolio.find((c) => c.id === categoryId);
    if (!category) return;
    const project = category.projects.find((p) => p.id === projectId);
    setActiveCategoryId(category.id);

    const portfolioEl = document.getElementById('portfolio');
    portfolioEl?.scrollIntoView({ behavior: 'smooth' });

    if (project) {
      setSelectedProject(project);
    }
  };

  return (
    <div className="min-h-screen bg-[#111317] text-slate-200">
      <Navbar brandName={profile.name} />

      <main>
        <HeroSection profile={profile} />
        <ExperienceSection
          sections={experiences}
          onOpenProject={handleOpenProjectFromExperience}
        />
        <PortfolioSection
          categories={portfolio}
          activeCategoryId={activeCategoryId}
          onCategoryChange={setActiveCategoryId}
          onSelectProject={setSelectedProject}
        />
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; WebGL.</p>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
