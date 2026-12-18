import {
  ArrowRight,
  Calendar,
  Clock,
  Heart,
  Info,
  MapPin,
  MessageCircle,
  Music2,
  Sparkles,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  BELEZA_LINKS,
  BELEZA_PROFILE,
  BELEZA_SOCIALS,
  type BelezaIconId,
  type BelezaSocialItem,
} from './data';
import './BelezaBio.css';

const BELEZA_ICONS: Record<BelezaIconId, React.ReactNode> = {
  calendar: <Calendar size={20} strokeWidth={1.85} />,
  sparkles: <Sparkles size={20} strokeWidth={1.85} />,
  heart: <Heart size={20} strokeWidth={1.85} />,
  mapPin: <MapPin size={20} strokeWidth={1.85} />,
  info: <Info size={20} strokeWidth={1.85} />,
  message: <MessageCircle size={20} strokeWidth={1.85} />,
};

const SOCIAL_ICONS: Record<BelezaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function BelezaBio() {
  return (
    <main className="bel-page">
      <div className="bel-container">
        <header className="bel-header">
          <div className="bel-avatar-wrap">
            <img
              src={BELEZA_PROFILE.avatarUrl}
              alt={BELEZA_PROFILE.name}
              className="bel-avatar"
            />
          </div>

          <span className="bel-tag">{BELEZA_PROFILE.tag}</span>
          <h1 className="bel-name">{BELEZA_PROFILE.name}</h1>
          <p className="bel-bio">{BELEZA_PROFILE.bio}</p>

          <div className="bel-meta">
            <span className="bel-meta-item">
              <Clock size={13} strokeWidth={2} />
              {BELEZA_PROFILE.hours}
            </span>
            <span className="bel-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {BELEZA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="bel-links" aria-label="Links do estúdio de beleza">
          {BELEZA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`bel-card ${item.featured ? 'bel-card--featured' : ''}`}
            >
              <span className="bel-icon" aria-hidden="true">
                {BELEZA_ICONS[item.icon]}
              </span>

              <div className="bel-content">
                <div className="bel-title-row">
                  <strong className="bel-title">{item.title}</strong>
                  {item.badge && <span className="bel-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="bel-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="bel-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="bel-footer">
          <div className="bel-socials" aria-label="Redes sociais">
            {BELEZA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="bel-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="bel-copy">
            © {new Date().getFullYear()} {BELEZA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default BelezaBio;
