import type { Metadata } from 'next';
import ProjectExplorer from '@/components/ProjectExplorer';
import { categories, projects, toSummary } from '@/data/projects';

export const metadata: Metadata = { title: 'Projects | Michael Ogunkalu', description: 'Selected digital transformation, AI, automation and enterprise technology projects.' };

export default function ProjectsPage() {
  return (
    <section className="container page">
      <p className="kicker">Projects</p>
      <h1 className="page-title">A body of work. <span className="muted">A record of progress.</span></h1>
      <p className="lead">A selection of initiatives across enterprise technology, business process automation, AI and digital experiences. Each represents a business challenge translated into a digital response.</p>
      <ProjectExplorer projects={projects.map(toSummary)} categories={categories} />
    </section>
  );
}
