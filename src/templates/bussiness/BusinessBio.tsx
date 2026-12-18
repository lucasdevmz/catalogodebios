import {
  ArrowUpRight,
  Calendar,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  BUSINESS_LINKS,
  BUSINESS_PROFILE,
  BUSINESS_SOCIALS,
  type BusinessIconId,
  type BusinessSocial,
} from './data';
import './BusinessBio.css';

const LINK_ICONS: Record<BusinessIconId, React.ReactNode> = {
  calendar: <Calendar size={19} strokeWidth={1.8} />,
  mapPin: <MapPin size={19} strokeWidth={1.8} />,
  shoppingBag: <ShoppingBag size={19} strokeWidth={1.8} />,
  phone: <Phone size={19} strokeWidth={1.8} />,
  instagram: <FiInstagram size={19} strokeWidth={1.8} />,
  globe: <Globe size={19} strokeWidth={1.8} />,
};

const SOCIAL_ICONS: Record<BusinessSocial['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.7} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.7} />,
  email: <Mail size={18} strokeWidth={1.7} />,
};

export function BusinessBio() {
  return (
    <main className="biz-page">
      <section className="biz-card">
        {/* Cabeçalho Minimalista */}
        <header className="biz-header">
          <img
            src={BUSINESS_PROFILE.avatarUrl}
            alt={BUSINESS_PROFILE.name}
            className="biz-avatar"
          />
          <span className="biz-role">{BUSINESS_PROFILE.role}</span>
          <h1 className="biz-name">{BUSINESS_PROFILE.name}</h1>
          <p className="biz-bio">{BUSINESS_PROFILE.bio}</p>
          <p className="biz-location">
            <MapPin size={13} strokeWidth={2} />
            {BUSINESS_PROFILE.location}
          </p>
        </header>

        {/* Lista de Links */}
        <nav className="biz-links" aria-label="Links do negócio">
          {BUSINESS_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`biz-link ${item.highlight ? 'biz-link--highlight' : ''}`}
            >
              <span className="biz-link-icon" aria-hidden="true">
                {LINK_ICONS[item.icon]}
              </span>

              <div className="biz-link-text">
                <span className="biz-link-title">{item.label}</span>
                {item.description && (
                  <span className="biz-link-desc">{item.description}</span>
                )}
              </div>

              <span className="biz-link-arrow" aria-hidden="true">
                <ArrowUpRight size={17} strokeWidth={1.8} />
              </span>
            </a>
          ))}
        </nav>

        {/* Rodapé com Redes Sociais */}
        <footer className="biz-footer">
          <div className="biz-socials" aria-label="Redes sociais">
            {BUSINESS_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.url.startsWith('mailto:') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="biz-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="biz-copy">
            © {new Date().getFullYear()} {BUSINESS_PROFILE.name}
          </p>
        </footer>
      </section>
    </main>
  );
}

export default BusinessBio;
