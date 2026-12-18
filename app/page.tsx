/* eslint-disable @next/next/no-img-element -- static export serves images unoptimised */
import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, Code2, Download, Layers3, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { projects, toSummary } from '@/data/projects';
import { profile, stats } from '@/data/profile';

const featured = projects.filter((project) => project.featured).slice(0, 6);

const capabilities = [
  { icon: Layers3, title: 'Digital transformation', text: 'Enterprise platforms, modernisation and adoption.' },
  { icon: Code2, title: 'Product & engineering', text: 'Software delivery, automation and digital experiences.' },
  { icon: Sparkles, title: 'AI & innovation', text: 'Practical AI applications and emerging technologies.' },
  { icon: BriefcaseBusiness, title: 'Technology leadership', text: 'Strategy, teams, governance and value creation.' },
];

export default function Home() {
  return <>
    <section className="container hero">
      <div className="hero-copy">
        <p className="kicker">{profile.role} · {profile.organisation}</p>
        <h1>{profile.name}</h1>
        <p className="hero-tagline">{profile.tagline}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <Link href="/projects" className="button">View my projects <ArrowRight size={16} /></Link>
          <a href={profile.cv} className="button button-secondary" download><Download size={16} /> Download CV</a>
        </div>
        <p className="hero-location"><MapPin size={15} /> {profile.location}</p>
      </div>
      <div className="hero-portrait">
        <img src={profile.portrait} alt={`Portrait of ${profile.name}`} width={1080} height={1012} />
      </div>
    </section>

    <section className="container">
      <dl className="stats">
        {stats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
      </dl>
    </section>

    <section className="container section" id="work">
      <div className="section-heading">
        <div>
          <p className="kicker">Selected work</p>
          <h2>Ideas into outcomes.</h2>
        </div>
        <Link href="/projects" className="text-link">View all {projects.length} projects <ArrowRight size={16} /></Link>
      </div>
      <div className="project-grid">{featured.map((project) => <ProjectCard key={project.slug} project={toSummary(project)} />)}</div>
    </section>

    <section className="band">
      <div className="container section split">
        <div>
          <p className="kicker">What I do</p>
          <h2>Technology is most powerful when it <span className="muted">solves the right problem.</span></h2>
          <p className="lead">My work sits at the intersection of business strategy, technology and execution. I bring teams together to shape ideas, build digital products and deliver change that can be seen in the way organisations operate.</p>
          <Link href="/about" className="text-link">More about me <ArrowRight size={16} /></Link>
        </div>
        <div className="capability-grid">
          {capabilities.map(({ icon: Icon, title, text }) => (
            <div key={title} className="capability"><Icon size={22} /><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>

    <section className="container section statement">
      <p>First-class work. <span className="muted">Obsession with excellence.</span> Consistent value creation.</p>
    </section>

    <section className="container section contact" id="contact">
      <p className="kicker">Get in touch</p>
      <h2>Have a challenge worth solving?</h2>
      <p className="lead">I&apos;m always interested in conversations around technology leadership, digital transformation, AI and building solutions that create measurable value.</p>
      <div className="actions actions-center">
        <a href={`mailto:${profile.email}`} className="button"><Mail size={16} /> {profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button button-secondary"><Linkedin size={16} /> LinkedIn</a>
      </div>
    </section>
  </>;
}
