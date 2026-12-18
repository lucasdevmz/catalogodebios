import {
  ArrowRight,
  Calendar,
  Car,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { FiFacebook, FiInstagram } from 'react-icons/fi';
import {
  AUTOMOTIVO_LINKS,
  AUTOMOTIVO_PROFILE,
  AUTOMOTIVO_SOCIALS,
  type AutomotivoIconId,
  type AutomotivoSocialItem,
} from './data';
import './AutomotivoBio.css';

const AUTOMOTIVO_ICONS: Record<AutomotivoIconId, React.ReactNode> = {
  wrench: <Wrench size={20} strokeWidth={1.9} />,
  calendar: <Calendar size={20} strokeWidth={1.9} />,
  car: <Car size={20} strokeWidth={1.9} />,
  shieldCheck: <ShieldCheck size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<AutomotivoSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  facebook: <FiFacebook size={18} strokeWidth={1.8} />,
};

export function AutomotivoBio() {
  return (
    <main className="auto-page">
      <div className="auto-container">
        <header className="auto-header">
          <div className="auto-avatar-wrap">
            <img
              src={AUTOMOTIVO_PROFILE.avatarUrl}
              alt={AUTOMOTIVO_PROFILE.name}
              className="auto-avatar"
            />
          </div>

          <span className="auto-tag">{AUTOMOTIVO_PROFILE.tag}</span>
          <h1 className="auto-name">{AUTOMOTIVO_PROFILE.name}</h1>
          <p className="auto-bio">{AUTOMOTIVO_PROFILE.bio}</p>

          <div className="auto-meta">
            <span className="auto-meta-item">
              <Clock size={13} strokeWidth={2} />
              {AUTOMOTIVO_PROFILE.hours}
            </span>
            <span className="auto-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {AUTOMOTIVO_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="auto-links" aria-label="Links automotivos">
          {AUTOMOTIVO_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`auto-card ${item.featured ? 'auto-card--featured' : ''}`}
            >
              <span className="auto-icon" aria-hidden="true">
                {AUTOMOTIVO_ICONS[item.icon]}
              </span>

              <div className="auto-content">
                <div className="auto-title-row">
                  <strong className="auto-title">{item.title}</strong>
                  {item.badge && <span className="auto-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="auto-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="auto-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="auto-footer">
          <div className="auto-socials" aria-label="Redes sociais">
            {AUTOMOTIVO_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="auto-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="auto-copy">
            © {new Date().getFullYear()} {AUTOMOTIVO_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default AutomotivoBio;
