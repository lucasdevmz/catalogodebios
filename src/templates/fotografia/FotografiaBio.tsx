import {
  Aperture,
  ArrowRight,
  Calendar,
  Camera,
  FileText,
  Film,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { FiInstagram, FiYoutube } from 'react-icons/fi';
import {
  FOTOGRAFIA_LINKS,
  FOTOGRAFIA_PROFILE,
  FOTOGRAFIA_SOCIALS,
  type FotografiaIconId,
  type FotografiaSocialItem,
} from './data';
import './FotografiaBio.css';

const FOTOGRAFIA_ICONS: Record<FotografiaIconId, React.ReactNode> = {
  camera: <Camera size={20} strokeWidth={1.85} />,
  calendar: <Calendar size={20} strokeWidth={1.85} />,
  film: <Film size={20} strokeWidth={1.85} />,
  fileText: <FileText size={20} strokeWidth={1.85} />,
  sparkles: <Aperture size={20} strokeWidth={1.85} />,
  message: <MessageCircle size={20} strokeWidth={1.85} />,
};

const SOCIAL_ICONS: Record<FotografiaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.75} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.75} />,
  youtube: <FiYoutube size={18} strokeWidth={1.75} />,
};

export function FotografiaBio() {
  return (
    <main className="foto-page">
      <div className="foto-container">
        <header className="foto-header">
          <div className="foto-avatar-wrap">
            <img
              src={FOTOGRAFIA_PROFILE.avatarUrl}
              alt={FOTOGRAFIA_PROFILE.name}
              className="foto-avatar"
            />
          </div>

          <span className="foto-tag">{FOTOGRAFIA_PROFILE.tag}</span>
          <h1 className="foto-name">{FOTOGRAFIA_PROFILE.name}</h1>
          <p className="foto-bio">{FOTOGRAFIA_PROFILE.bio}</p>

          <div className="foto-meta">
            <span className="foto-meta-item">
              <Aperture size={13} strokeWidth={2} />
              {FOTOGRAFIA_PROFILE.specialty}
            </span>
            <span className="foto-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {FOTOGRAFIA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="foto-links" aria-label="Links de fotografia e vídeo">
          {FOTOGRAFIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`foto-card ${item.featured ? 'foto-card--featured' : ''}`}
            >
              <span className="foto-icon" aria-hidden="true">
                {FOTOGRAFIA_ICONS[item.icon]}
              </span>

              <div className="foto-content">
                <div className="foto-title-row">
                  <strong className="foto-title">{item.title}</strong>
                  {item.badge && <span className="foto-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="foto-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="foto-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="foto-footer">
          <div className="foto-socials" aria-label="Redes sociais">
            {FOTOGRAFIA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="foto-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="foto-copy">
            © {new Date().getFullYear()} {FOTOGRAFIA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default FotografiaBio;
