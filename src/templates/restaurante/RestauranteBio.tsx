import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  RESTAURANTE_LINKS,
  RESTAURANTE_PROFILE,
  RESTAURANTE_SOCIALS,
  type RestauranteIconId,
  type RestauranteSocialItem,
} from './data';
import './RestauranteBio.css';

const RESTAURANTE_ICONS: Record<RestauranteIconId, React.ReactNode> = {
  utensils: <Utensils size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  clock: <Clock size={20} strokeWidth={1.9} />,
  sparkles: <Sparkles size={20} strokeWidth={1.9} />,
  instagram: <FiInstagram size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<RestauranteSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
};

export function RestauranteBio() {
  return (
    <main className="rest-page">
      <div className="rest-container">
        <header className="rest-header">
          <div className="rest-avatar-wrap">
            <img
              src={RESTAURANTE_PROFILE.avatarUrl}
              alt={RESTAURANTE_PROFILE.name}
              className="rest-avatar"
            />
          </div>

          <span className="rest-tag">{RESTAURANTE_PROFILE.tag}</span>
          <h1 className="rest-name">{RESTAURANTE_PROFILE.name}</h1>
          <p className="rest-bio">{RESTAURANTE_PROFILE.bio}</p>

          <div className="rest-meta">
            <span className="rest-meta-item">
              <Clock size={13} strokeWidth={2} />
              {RESTAURANTE_PROFILE.hours}
            </span>
            <span className="rest-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {RESTAURANTE_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="rest-links" aria-label="Links do restaurante">
          {RESTAURANTE_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`rest-card ${item.featured ? 'rest-card--featured' : ''}`}
            >
              <span className="rest-icon" aria-hidden="true">
                {RESTAURANTE_ICONS[item.icon]}
              </span>

              <div className="rest-content">
                <div className="rest-title-row">
                  <strong className="rest-title">{item.title}</strong>
                  {item.badge && <span className="rest-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="rest-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="rest-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="rest-footer">
          <div className="rest-socials" aria-label="Redes sociais">
            {RESTAURANTE_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="rest-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="rest-copy">
            © {new Date().getFullYear()} {RESTAURANTE_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default RestauranteBio;
