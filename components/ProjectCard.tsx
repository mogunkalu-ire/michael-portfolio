/* eslint-disable @next/next/no-img-element -- static export serves images unoptimised */
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectSummary } from '@/data/projects';

export default function ProjectCard({ project }: { project: ProjectSummary }) {
  const initials = project.name.split(' ').map((word) => word[0]).join('').slice(0, 3);
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <div className="project-media">
        {project.image
          ? <img src={project.image} alt={`${project.name} screenshot`} width={1440} height={900} loading="lazy" />
          : <div className="project-tile" aria-hidden="true"><span>{initials}</span></div>}
      </div>
      <div className="project-body">
        <span className="eyebrow">{project.category}</span>
        <h3>{project.name} <ArrowUpRight size={18} className="card-arrow" /></h3>
        <p>{project.description}</p>
        <span className={`status status-${project.status === 'Live' ? 'live' : 'pilot'}`}>{project.status}</span>
      </div>
    </Link>
  );
}
