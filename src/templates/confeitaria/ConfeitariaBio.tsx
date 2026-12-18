import {
  ArrowRight,
  CakeSlice,
  Calendar,
  Clock,
  Gift,
  MapPin,
  MessageCircle,
  Music2,
  Sparkles,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  CONFEITARIA_LINKS,
  CONFEITARIA_PROFILE,
  CONFEITARIA_SOCIALS,
  type ConfeitariaIconId,
  type ConfeitariaSocialItem,
} from './data';
import './ConfeitariaBio.css';

const CONFEITARIA_ICONS: Record<ConfeitariaIconId, React.ReactNode> = {
  cakeSlice: <CakeSlice size={20} strokeWidth={1.85} />,
  calendar: <Calendar size={20} strokeWidth={1.85} />,
  gift: <Gift size={20} strokeWidth={1.85} />,
  sparkles: <Sparkles size={20} strokeWidth={1.85} />,
  message: <MessageCircle size={20} strokeWidth={1.85} />,
  mapPin: <MapPin size={20} strokeWidth={1.85} />,
};

const SOCIAL_ICONS: Record<ConfeitariaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function ConfeitariaBio() {
  return (
    <main className="conf-page">
      <div className="conf-container">
        <header className="conf-header">
          <div className="conf-avatar-wrap">
            <img
              src={CONFEITARIA_PROFILE.avatarUrl}
              alt={CONFEITARIA_PROFILE.name}
              className="conf-avatar"
            />
          </div>

          <span className="conf-tag">{CONFEITARIA_PROFILE.tag}</span>
          <h1 className="conf-name">{CONFEITARIA_PROFILE.name}</h1>
          <p className="conf-bio">{CONFEITARIA_PROFILE.bio}</p>

          <div className="conf-meta">
            <span className="conf-meta-item">
              <Clock size={13} strokeWidth={2} />
              {CONFEITARIA_PROFILE.notice}
            </span>
            <span className="conf-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {CONFEITARIA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="conf-links" aria-label="Links da confeitaria">
          {CONFEITARIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`conf-card ${item.featured ? 'conf-card--featured' : ''}`}
            >
              <span className="conf-icon" aria-hidden="true">
                {CONFEITARIA_ICONS[item.icon]}
              </span>

              <div className="conf-content">
                <div className="conf-title-row">
                  <strong className="conf-title">{item.title}</strong>
                  {item.badge && <span className="conf-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="conf-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="conf-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="conf-footer">
          <div className="conf-socials" aria-label="Redes sociais">
            {CONFEITARIA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="conf-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="conf-copy">
            © {new Date().getFullYear()} {CONFEITARIA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default ConfeitariaBio;
