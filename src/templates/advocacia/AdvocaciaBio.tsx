import {
  ArrowRight,
  Briefcase,
  Calendar,
  FileText,
  MapPin,
  MessageCircle,
  Scale,
  Shield,
} from 'lucide-react';
import { FiInstagram, FiLinkedin } from 'react-icons/fi';
import {
  ADVOCACIA_LINKS,
  ADVOCACIA_PROFILE,
  ADVOCACIA_SOCIALS,
  type AdvocaciaIconId,
  type AdvocaciaSocialItem,
} from './data';
import './AdvocaciaBio.css';

const ADVOCACIA_ICONS: Record<AdvocaciaIconId, React.ReactNode> = {
  scale: <Scale size={20} strokeWidth={1.85} />,
  calendar: <Calendar size={20} strokeWidth={1.85} />,
  briefcase: <Briefcase size={20} strokeWidth={1.85} />,
  fileText: <FileText size={20} strokeWidth={1.85} />,
  message: <MessageCircle size={20} strokeWidth={1.85} />,
  mapPin: <MapPin size={20} strokeWidth={1.85} />,
};

const SOCIAL_ICONS: Record<AdvocaciaSocialItem['id'], React.ReactNode> = {
  linkedin: <FiLinkedin size={18} strokeWidth={1.75} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.75} />,
  instagram: <FiInstagram size={18} strokeWidth={1.75} />,
};

export function AdvocaciaBio() {
  return (
    <main className="adv-page">
      <div className="adv-container">
        <header className="adv-header">
          <div className="adv-avatar-wrap">
            <img
              src={ADVOCACIA_PROFILE.avatarUrl}
              alt={ADVOCACIA_PROFILE.name}
              className="adv-avatar"
            />
          </div>

          <span className="adv-tag">{ADVOCACIA_PROFILE.tag}</span>
          <h1 className="adv-name">{ADVOCACIA_PROFILE.name}</h1>
          <p className="adv-bio">{ADVOCACIA_PROFILE.bio}</p>

          <div className="adv-meta">
            <span className="adv-meta-item">
              <Shield size={13} strokeWidth={2} />
              {ADVOCACIA_PROFILE.modality}
            </span>
            <span className="adv-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {ADVOCACIA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="adv-links" aria-label="Links jurídicos">
          {ADVOCACIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`adv-card ${item.featured ? 'adv-card--featured' : ''}`}
            >
              <span className="adv-icon" aria-hidden="true">
                {ADVOCACIA_ICONS[item.icon]}
              </span>

              <div className="adv-content">
                <div className="adv-title-row">
                  <strong className="adv-title">{item.title}</strong>
                  {item.badge && <span className="adv-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="adv-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="adv-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="adv-footer">
          <div className="adv-socials" aria-label="Redes sociais">
            {ADVOCACIA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="adv-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="adv-copy">
            © {new Date().getFullYear()} {ADVOCACIA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default AdvocaciaBio;
