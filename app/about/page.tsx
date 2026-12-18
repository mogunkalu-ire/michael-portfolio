/* eslint-disable @next/next/no-img-element -- static export serves images unoptimised */
import type { Metadata } from 'next';
import { Compass, Download, Lightbulb, Linkedin, Users, Workflow } from 'lucide-react';
import { achievements, certifications, education, experience, profile } from '@/data/profile';

export const metadata: Metadata = { title: 'About | Michael Ogunkalu', description: 'About Michael Ogunkalu, technology leader focused on digital transformation, enterprise applications and AI.' };

const principles = [
  { icon: Compass, title: 'Start with the business', text: 'Technology choices should be grounded in real needs and outcomes.' },
  { icon: Workflow, title: 'Design for adoption', text: 'A solution creates value when people can use it consistently.' },
  { icon: Users, title: 'Build through people', text: 'Strong teams and clear ownership make transformation sustainable.' },
  { icon: Lightbulb, title: 'Keep learning', text: 'Stay curious, test ideas and turn promising concepts into practice.' },
];

export default function AboutPage() {
  return (
    <div className="container page">
      <section className="about-intro">
        <div>
          <p className="kicker">About</p>
          <h1 className="page-title">Business-minded. <span className="muted">Technology-led.</span></h1>
          <p className="lead">{profile.summary}</p>
          <p className="body">I enjoy working from the problem outward: understanding how a business operates, identifying where technology can make a difference, and bringing the right people and capabilities together to deliver it. I&apos;m particularly interested in the practical application of AI, scalable digital products and the leadership required to turn innovation into sustained business value.</p>
          <div className="actions">
            <a href={profile.cv} className="button" download><Download size={16} /> Download CV</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button button-secondary"><Linkedin size={16} /> LinkedIn</a>
          </div>
        </div>
        <img className="about-portrait" src={profile.portrait} alt={`Portrait of ${profile.name}`} width={1080} height={1012} />
      </section>

      <section className="section">
        <h2 className="section-title">Leadership &amp; impact</h2>
        <div className="card-grid">
          {achievements.map((item) => <div key={item.title} className="card"><h3>{item.title}</h3><p>{item.text}</p></div>)}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Experience</h2>
        <ol className="timeline">
          {experience.map((job) => (
            <li key={job.role}>
              <span className="timeline-period">{job.period}</span>
              <div><h3>{job.role}</h3><p className="timeline-company">{job.company}</p><p>{job.text}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section split-even">
        <div>
          <h2 className="section-title">Education</h2>
          {education.map((item) => <div key={item.title} className="edu-item"><h3>{item.title}</h3><p>{item.detail}</p></div>)}
        </div>
        <div>
          <h2 className="section-title">Certifications</h2>
          <ul className="tags">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">How I think about the work</h2>
        <div className="card-grid card-grid-4">
          {principles.map(({ icon: Icon, title, text }) => <div key={title} className="card"><Icon size={22} className="card-icon" /><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>
    </div>
  );
}
