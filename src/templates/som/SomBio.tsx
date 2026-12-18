import {
  ArrowRight,
  Calendar,
  FileText,
  Headphones,
  MapPin,
  MessageCircle,
  Sparkles,
  Volume2
} from 'lucide-react';
import { FiInstagram, FiYoutube } from 'react-icons/fi';
import {
  SOM_LINKS,
  SOM_PROFILE,
  SOM_SOCIALS,
  type SomIconId,
  type SomSocialItem,
} from './data';
import './SomBio.css';

const SOM_ICONS: Record<SomIconId, React.ReactNode> = {
  volume2: <Volume2 size={20} strokeWidth={1.9} />,
  headphones: <Headphones size={20} strokeWidth={1.9} />,
  calendar: <Calendar size={20} strokeWidth={1.9} />,
  fileText: <FileText size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  music: <Volume2 size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<SomSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  youtube: <FiYoutube size={18} strokeWidth={1.8} />,
};

export function SomBio() {
  return (
    <main className="som-page">
      <div className="som-container">
        <header className="som-header">
          <div className="som-avatar-wrap">
            <img
              src={SOM_PROFILE.avatarUrl}
              alt={SOM_PROFILE.name}
              className="som-avatar"
            />
          </div>

          <span className="som-tag">{SOM_PROFILE.tag}</span>
          <h1 className="som-name">{SOM_PROFILE.name}</h1>
          <p className="som-bio">{SOM_PROFILE.bio}</p>

          <div className="som-meta">
            <span className="som-meta-item">
              <Sparkles size={13} strokeWidth={2} />
              {SOM_PROFILE.availability}
            </span>
            <span className="som-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {SOM_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="som-links" aria-label="Links de som e agenda">
          {SOM_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`som-card ${item.featured ? 'som-card--featured' : ''}`}
            >
              <span className="som-icon" aria-hidden="true">
                {SOM_ICONS[item.icon]}
              </span>

              <div className="som-content">
                <div className="som-title-row">
                  <strong className="som-title">{item.title}</strong>
                  {item.badge && <span className="som-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="som-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="som-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="som-footer">
          <div className="som-socials" aria-label="Redes sociais">
            {SOM_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="som-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="som-copy">
            © {new Date().getFullYear()} {SOM_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default SomBio;
