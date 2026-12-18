import {
  ArrowRight,
  Calendar,
  Compass,
  CreditCard,
  MapPin,
  MessageCircle,
  Plane,
  Sun,
} from 'lucide-react';
import { FiFacebook, FiInstagram } from 'react-icons/fi';
import {
  VIAGENS_LINKS,
  VIAGENS_PROFILE,
  VIAGENS_SOCIALS,
  type ViagensIconId,
  type ViagensSocialItem,
} from './data';
import './ViagensBio.css';

const VIAGENS_ICONS: Record<ViagensIconId, React.ReactNode> = {
  plane: <Plane size={20} strokeWidth={1.9} />,
  compass: <Compass size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  calendar: <Calendar size={20} strokeWidth={1.9} />,
  creditCard: <CreditCard size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<ViagensSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  facebook: <FiFacebook size={18} strokeWidth={1.8} />,
};

export function ViagensBio() {
  return (
    <main className="viag-page">
      <div className="viag-container">
        <header className="viag-header">
          <div className="viag-avatar-wrap">
            <img
              src={VIAGENS_PROFILE.avatarUrl}
              alt={VIAGENS_PROFILE.name}
              className="viag-avatar"
            />
          </div>

          <span className="viag-tag">{VIAGENS_PROFILE.tag}</span>
          <h1 className="viag-name">{VIAGENS_PROFILE.name}</h1>
          <p className="viag-bio">{VIAGENS_PROFILE.bio}</p>

          <div className="viag-meta">
            <span className="viag-meta-item">
              <Sun size={13} strokeWidth={2} />
              {VIAGENS_PROFILE.support}
            </span>
            <span className="viag-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {VIAGENS_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="viag-links" aria-label="Links de viagens e reservas">
          {VIAGENS_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`viag-card ${item.featured ? 'viag-card--featured' : ''}`}
            >
              <span className="viag-icon" aria-hidden="true">
                {VIAGENS_ICONS[item.icon]}
              </span>

              <div className="viag-content">
                <div className="viag-title-row">
                  <strong className="viag-title">{item.title}</strong>
                  {item.badge && <span className="viag-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="viag-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="viag-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="viag-footer">
          <div className="viag-socials" aria-label="Redes sociais">
            {VIAGENS_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="viag-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="viag-copy">
            © {new Date().getFullYear()} {VIAGENS_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default ViagensBio;
