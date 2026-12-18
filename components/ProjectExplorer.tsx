'use client';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { ProjectSummary } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectExplorer({ projects, categories }: { projects: ProjectSummary[]; categories: string[] }) {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => projects.filter((project) =>
    (active === 'All' || project.category === active) &&
    `${project.name} ${project.description} ${project.category} ${project.stack.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  ), [projects, active, query]);

  return <>
    <div className="project-controls">
      <div className="filter-list" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <button key={category} className="filter" aria-pressed={active === category} onClick={() => setActive(category)}>
            {category === 'All' ? `All (${projects.length})` : category}
          </button>
        ))}
      </div>
      <label className="search-box">
        <Search size={16} aria-hidden="true" />
        <span className="sr-only">Search projects</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" />
      </label>
    </div>
    <div className="project-grid">{filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    {filtered.length === 0 && <div className="empty-state">No projects match that search. Try another keyword or category.</div>}
  </>;
}
