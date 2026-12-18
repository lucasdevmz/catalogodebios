import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardList,
  MapPin,
  MessageCircle,
  Sparkles,
  Video,
} from 'lucide-react';
import { FiInstagram, FiYoutube } from 'react-icons/fi';
import {
  NUTRICIONISTA_LINKS,
  NUTRICIONISTA_PROFILE,
  NUTRICIONISTA_SOCIALS,
  type NutricionistaIconId,
  type NutricionistaSocialItem,
} from './data';
import './NutricionistaBio.css';

const NUTRICIONISTA_ICONS: Record<NutricionistaIconId, React.ReactNode> = {
  calendar: <Calendar size={20} strokeWidth={1.9} />,
  clipboardList: <ClipboardList size={20} strokeWidth={1.9} />,
  bookOpen: <BookOpen size={20} strokeWidth={1.9} />,
  video: <Video size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<NutricionistaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  youtube: <FiYoutube size={18} strokeWidth={1.8} />,
};

export function NutricionistaBio() {
  return (
    <main className="nutri-page">
      <div className="nutri-container">
        <header className="nutri-header">
          <div className="nutri-avatar-wrap">
            <img
              src={NUTRICIONISTA_PROFILE.avatarUrl}
              alt={NUTRICIONISTA_PROFILE.name}
              className="nutri-avatar"
            />
          </div>

          <span className="nutri-tag">{NUTRICIONISTA_PROFILE.tag}</span>
          <h1 className="nutri-name">{NUTRICIONISTA_PROFILE.name}</h1>
          <p className="nutri-bio">{NUTRICIONISTA_PROFILE.bio}</p>

          <div className="nutri-meta">
            <span className="nutri-meta-item">
              <Sparkles size={13} strokeWidth={2} />
              {NUTRICIONISTA_PROFILE.modality}
            </span>
            <span className="nutri-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {NUTRICIONISTA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="nutri-links" aria-label="Links da nutricionista">
          {NUTRICIONISTA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`nutri-card ${item.featured ? 'nutri-card--featured' : ''}`}
            >
              <span className="nutri-icon" aria-hidden="true">
                {NUTRICIONISTA_ICONS[item.icon]}
              </span>

              <div className="nutri-content">
                <div className="nutri-title-row">
                  <strong className="nutri-title">{item.title}</strong>
                  {item.badge && <span className="nutri-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="nutri-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="nutri-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="nutri-footer">
          <div className="nutri-socials" aria-label="Redes sociais">
            {NUTRICIONISTA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="nutri-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="nutri-copy">
            © {new Date().getFullYear()} {NUTRICIONISTA_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default NutricionistaBio;
