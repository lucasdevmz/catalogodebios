import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { FiFacebook, FiInstagram } from 'react-icons/fi';
import {
  SERVICOS_LINKS,
  SERVICOS_PROFILE,
  SERVICOS_SOCIALS,
  type ServicosIconId,
  type ServicosSocialItem,
} from './data';
import './ServicosBio.css';

const SERVICOS_ICONS: Record<ServicosIconId, React.ReactNode> = {
  wrench: <Wrench size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  mapPin: <MapPin size={20} strokeWidth={1.9} />,
  shieldCheck: <ShieldCheck size={20} strokeWidth={1.9} />,
  clock: <Clock size={20} strokeWidth={1.9} />,
  clipboardCheck: <Wrench size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<ServicosSocialItem['id'], React.ReactNode> = {
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  facebook: <FiFacebook size={18} strokeWidth={1.8} />,
};

export function ServicosBio() {
  return (
    <main className="serv-page">
      <div className="serv-container">
        <header className="serv-header">
          <div className="serv-avatar-wrap">
            <img
              src={SERVICOS_PROFILE.avatarUrl}
              alt={SERVICOS_PROFILE.name}
              className="serv-avatar"
            />
          </div>

          <span className="serv-tag">{SERVICOS_PROFILE.tag}</span>
          <h1 className="serv-name">{SERVICOS_PROFILE.name}</h1>
          <p className="serv-bio">{SERVICOS_PROFILE.bio}</p>

          <div className="serv-meta">
            <span className="serv-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {SERVICOS_PROFILE.availability}
            </span>
            <span className="serv-meta-item">
              <Clock size={13} strokeWidth={2} />
              {SERVICOS_PROFILE.hours}
            </span>
          </div>
        </header>

        <nav className="serv-links" aria-label="Links de serviços técnicos">
          {SERVICOS_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`serv-card ${item.featured ? 'serv-card--featured' : ''}`}
            >
              <span className="serv-icon" aria-hidden="true">
                {SERVICOS_ICONS[item.icon]}
              </span>

              <div className="serv-content">
                <div className="serv-title-row">
                  <strong className="serv-title">{item.title}</strong>
                  {item.badge && <span className="serv-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="serv-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="serv-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="serv-footer">
          <div className="serv-socials" aria-label="Redes sociais">
            {SERVICOS_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="serv-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="serv-copy">
            © {new Date().getFullYear()} {SERVICOS_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default ServicosBio;
