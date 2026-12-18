import {
  ArrowRight,
  Building2,
  FileCheck,
  Home,
  KeyRound,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { FiInstagram, FiLinkedin } from 'react-icons/fi';
import {
  IMOBILIARIA_LINKS,
  IMOBILIARIA_PROFILE,
  IMOBILIARIA_SOCIALS,
  type ImobiliariaIconId,
  type ImobiliariaSocialItem,
} from './data';
import './ImobiliariaBio.css';

const IMOBILIARIA_ICONS: Record<ImobiliariaIconId, React.ReactNode> = {
  home: <Home size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  building2: <Building2 size={20} strokeWidth={1.9} />,
  fileCheck: <FileCheck size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  keyRound: <KeyRound size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<ImobiliariaSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  linkedin: <FiLinkedin size={18} strokeWidth={1.8} />,
};

export function ImobiliariaBio() {
  return (
    <main className="imob-page">
      <div className="imob-container">
        <header className="imob-header">
          <div className="imob-avatar-wrap">
            <img
              src={IMOBILIARIA_PROFILE.avatarUrl}
              alt={IMOBILIARIA_PROFILE.name}
              className="imob-avatar"
            />
          </div>

          <span className="imob-tag">{IMOBILIARIA_PROFILE.tag}</span>
          <h1 className="imob-name">{IMOBILIARIA_PROFILE.name.trim()}</h1>
          <p className="imob-bio">{IMOBILIARIA_PROFILE.bio}</p>

          <div className="imob-meta">
            <span className="imob-meta-item">
              <ShieldCheck size={13} strokeWidth={2} />
              {IMOBILIARIA_PROFILE.focus}
            </span>
            <span className="imob-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {IMOBILIARIA_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="imob-links" aria-label="Links imobiliários">
          {IMOBILIARIA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`imob-card ${item.featured ? 'imob-card--featured' : ''}`}
            >
              <span className="imob-icon" aria-hidden="true">
                {IMOBILIARIA_ICONS[item.icon]}
              </span>

              <div className="imob-content">
                <div className="imob-title-row">
                  <strong className="imob-title">{item.title}</strong>
                  {item.badge && <span className="imob-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="imob-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="imob-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="imob-footer">
          <div className="imob-socials" aria-label="Redes sociais">
            {IMOBILIARIA_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="imob-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="imob-copy">
            © {new Date().getFullYear()} {IMOBILIARIA_PROFILE.name.trim()}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default ImobiliariaBio;
