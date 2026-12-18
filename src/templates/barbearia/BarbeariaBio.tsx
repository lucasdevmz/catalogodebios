import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Scissors,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  BARBEARIA_LINKS,
  BARBEARIA_PROFILE,
  BARBEARIA_SOCIALS,
  type BarbeariaIconId,
  type BarbeariaSocialItem,
} from './data';
import './BarbeariaBio.css';

const BARBEARIA_ICONS: Record<BarbeariaIconId, React.ReactNode> = {
  calendar: <Calendar size={20} strokeWidth={1.9} />,
  scissors: <Scissors size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  clock: <Clock size={20} strokeWidth={1.9} />,
  instagram: <FiInstagram size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<BarbeariaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
};

export function BarbeariaBio() {
  return (
    <main className="barb-page">
      <div className="barb-container">
        <header className="barb-header">
          <div className="barb-avatar-wrap">
            <img
              src={BARBEARIA_PROFILE.avatarUrl}
              alt={BARBEARIA_PROFILE.name}
              className="barb-avatar"
            />
          </div>

          <span className="barb-tag">{BARBEARIA_PROFILE.tag}</span>
          <h1 className="barb-name">{BARBEARIA_PROFILE.name}</h1>
          <p className="barb-bio">{BARBEARIA_PROFILE.bio}</p>

          <div className="barb-meta">
            <span className="barb-meta-item">
              <Clock size={13} strokeWidth={2} />
              {BARBEARIA_PROFILE.hours}
            </span>
            <span className="barb-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {BARBEARIA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="barb-links" aria-label="Links da barbearia">
          {BARBEARIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`barb-card ${item.featured ? 'barb-card--featured' : ''}`}
            >
              <span className="barb-icon" aria-hidden="true">
                {BARBEARIA_ICONS[item.icon]}
              </span>

              <div className="barb-content">
                <div className="barb-title-row">
                  <strong className="barb-title">{item.title}</strong>
                  {item.badge && <span className="barb-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="barb-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="barb-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="barb-footer">
          <div className="barb-socials" aria-label="Redes sociais">
            {BARBEARIA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="barb-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="barb-copy">
            © {new Date().getFullYear()} {BARBEARIA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default BarbeariaBio;
