import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FiFacebook, FiInstagram } from 'react-icons/fi';
import {
  ODONTOLOGIA_LINKS,
  ODONTOLOGIA_PROFILE,
  ODONTOLOGIA_SOCIALS,
  type OdontologiaIconId,
  type OdontologiaSocialItem,
} from './data';
import './OdontologiaBio.css';

const ODONTOLOGIA_ICONS: Record<OdontologiaIconId, React.ReactNode> = {
  calendar: <Calendar size={20} strokeWidth={1.9} />,
  sparkles: <Sparkles size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  shieldCheck: <ShieldCheck size={20} strokeWidth={1.9} />,
  clock: <Clock size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<OdontologiaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  facebook: <FiFacebook size={18} strokeWidth={1.8} />,
};

export function OdontologiaBio() {
  return (
    <main className="odonto-page">
      <div className="odonto-container">
        <header className="odonto-header">
          <div className="odonto-avatar-wrap">
            <img
              src={ODONTOLOGIA_PROFILE.avatarUrl}
              alt={ODONTOLOGIA_PROFILE.name}
              className="odonto-avatar"
            />
          </div>

          <span className="odonto-tag">{ODONTOLOGIA_PROFILE.tag}</span>
          <h1 className="odonto-name">{ODONTOLOGIA_PROFILE.name}</h1>
          <p className="odonto-bio">{ODONTOLOGIA_PROFILE.bio}</p>

          <div className="odonto-meta">
            <span className="odonto-meta-item">
              <Clock size={13} strokeWidth={2} />
              {ODONTOLOGIA_PROFILE.hours}
            </span>
            <span className="odonto-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {ODONTOLOGIA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="odonto-links" aria-label="Links da clínica odontológica">
          {ODONTOLOGIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`odonto-card ${item.featured ? 'odonto-card--featured' : ''}`}
            >
              <span className="odonto-icon" aria-hidden="true">
                {ODONTOLOGIA_ICONS[item.icon]}
              </span>

              <div className="odonto-content">
                <div className="odonto-title-row">
                  <strong className="odonto-title">{item.title}</strong>
                  {item.badge && <span className="odonto-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="odonto-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="odonto-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="odonto-footer">
          <div className="odonto-socials" aria-label="Redes sociais">
            {ODONTOLOGIA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="odonto-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="odonto-copy">
            © {new Date().getFullYear()} {ODONTOLOGIA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default OdontologiaBio;
