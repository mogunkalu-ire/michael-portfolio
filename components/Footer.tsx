import { Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{profile.name}</strong>
          <span>{profile.role} · {profile.location}</span>
        </div>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}><Mail size={15} /> Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
