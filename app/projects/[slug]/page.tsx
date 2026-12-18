import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import BrowserFrame from '@/components/BrowserFrame';
import { projects } from '@/data/projects';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: 'Project | Michael Ogunkalu' };
  return {
    title: `${project.name} | Michael Ogunkalu`,
    description: project.description,
    openGraph: project.image ? { images: [project.image] } : undefined,
  };
}

export default async function ProjectDetail({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const publicUrl = project.internal ? undefined : project.url;

  return (
    <article className="container page detail">
      <Link href="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link>
      <header className="detail-header">
        <p className="kicker">{project.category}</p>
        <h1 className="page-title">{project.name}</h1>
        <p className="lead">{project.description}</p>
        <div className="detail-meta">
          <span className={`status status-${project.status === 'Live' ? 'live' : 'pilot'}`}>{project.status}</span>
          {publicUrl && <a className="text-link" href={publicUrl} target="_blank" rel="noreferrer">Visit live project <ExternalLink size={15} /></a>}
        </div>
      </header>

      {project.image && <div className="detail-media"><BrowserFrame src={project.image} alt={`${project.name} screenshot`} url={publicUrl} priority /></div>}

      <div className="detail-layout">
        <div className="detail-main">
          <section><h2>The challenge</h2><p>{project.challenge}</p></section>
          <section><h2>The approach</h2><p>{project.approach}</p></section>
          <section><h2>The impact</h2><p>{project.impact}</p></section>
        </div>
        <aside className="detail-aside">
          <div><h3>My role</h3><p>{project.role}</p></div>
          <div><h3>Technology & methods</h3><ul className="tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <p className="note">Some implementation details are intentionally high-level to respect organisational confidentiality.</p>
        </aside>
      </div>

      <Link href={`/projects/${next.slug}`} className="next-project">
        <span>Next project</span>
        <strong>{next.name} <ArrowRight size={20} /></strong>
      </Link>
    </article>
  );
}
