import {
  ArrowRight,
  Calendar,
  ClipboardList,
  Dumbbell,
  Flame,
  MapPin,
  MessageCircle,
  Trophy,
  Zap,
} from 'lucide-react';
import { FiInstagram, FiYoutube } from 'react-icons/fi';
import {
  PERSONAL_LINKS,
  PERSONAL_PROFILE,
  PERSONAL_SOCIALS,
  type PersonalIconId,
  type PersonalSocialItem,
} from './data';
import './PersonalBio.css';

const PERSONAL_ICONS: Record<PersonalIconId, React.ReactNode> = {
  dumbbell: <Dumbbell size={20} strokeWidth={1.95} />,
  trophy: <Trophy size={20} strokeWidth={1.95} />,
  clipboardList: <ClipboardList size={20} strokeWidth={1.95} />,
  message: <MessageCircle size={20} strokeWidth={1.95} />,
  flame: <Flame size={20} strokeWidth={1.95} />,
  calendar: <Calendar size={20} strokeWidth={1.95} />,
};

const SOCIAL_ICONS: Record<PersonalSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  youtube: <FiYoutube size={18} strokeWidth={1.8} />,
};

export function PersonalBio() {
  return (
    <main className="pers-page">
      <div className="pers-container">
        <header className="pers-header">
          <div className="pers-avatar-wrap">
            <img
              src={PERSONAL_PROFILE.avatarUrl}
              alt={PERSONAL_PROFILE.name}
              className="pers-avatar"
            />
          </div>

          <span className="pers-tag">{PERSONAL_PROFILE.tag}</span>
          <h1 className="pers-name">{PERSONAL_PROFILE.name}</h1>
          <p className="pers-bio">{PERSONAL_PROFILE.bio}</p>

          <div className="pers-meta">
            <span className="pers-meta-item">
              <Zap size={13} strokeWidth={2} />
              {PERSONAL_PROFILE.modality}
            </span>
            <span className="pers-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {PERSONAL_PROFILE.location}
            </span>
          </div>
        </header>

        <nav className="pers-links" aria-label="Links do personal trainer">
          {PERSONAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`pers-card ${item.featured ? 'pers-card--featured' : ''}`}
            >
              <span className="pers-icon" aria-hidden="true">
                {PERSONAL_ICONS[item.icon]}
              </span>

              <div className="pers-content">
                <div className="pers-title-row">
                  <strong className="pers-title">{item.title}</strong>
                  {item.badge && <span className="pers-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="pers-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="pers-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="pers-footer">
          <div className="pers-socials" aria-label="Redes sociais">
            {PERSONAL_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="pers-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="pers-copy">
            © {new Date().getFullYear()} {PERSONAL_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default PersonalBio;
