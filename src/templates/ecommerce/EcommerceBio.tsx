import {
  ArrowRight,
  CreditCard,
  MessageCircle,
  Music2,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  ECOMMERCE_LINKS,
  ECOMMERCE_PROFILE,
  ECOMMERCE_SOCIALS,
  type EcommerceIconId,
  type EcommerceSocialItem,
} from './data';
import './EcommerceBio.css';

const ECOMMERCE_ICONS: Record<EcommerceIconId, React.ReactNode> = {
  shoppingBag: <ShoppingBag size={20} strokeWidth={1.9} />,
  sparkles: <Sparkles size={20} strokeWidth={1.9} />,
  truck: <Truck size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  refreshCw: <RefreshCw size={20} strokeWidth={1.9} />,
  tag: <Tag size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<EcommerceSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function EcommerceBio() {
  return (
    <main className="ecom-page">
      <div className="ecom-container">
        <header className="ecom-header">
          <div className="ecom-avatar-wrap">
            <img
              src={ECOMMERCE_PROFILE.avatarUrl}
              alt={ECOMMERCE_PROFILE.name}
              className="ecom-avatar"
            />
          </div>

          <span className="ecom-tag">{ECOMMERCE_PROFILE.tag}</span>
          <h1 className="ecom-name">{ECOMMERCE_PROFILE.name}</h1>
          <p className="ecom-bio">{ECOMMERCE_PROFILE.bio}</p>

          <div className="ecom-meta">
            <span className="ecom-meta-item">
              <Truck size={13} strokeWidth={2} />
              {ECOMMERCE_PROFILE.shipping}
            </span>
            <span className="ecom-meta-item">
              <CreditCard size={13} strokeWidth={2} />
              {ECOMMERCE_PROFILE.payment}
            </span>
          </div>
        </header>

        <nav className="ecom-links" aria-label="Links da loja">
          {ECOMMERCE_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`ecom-card ${item.featured ? 'ecom-card--featured' : ''}`}
            >
              <span className="ecom-icon" aria-hidden="true">
                {ECOMMERCE_ICONS[item.icon]}
              </span>

              <div className="ecom-content">
                <div className="ecom-title-row">
                  <strong className="ecom-title">{item.title}</strong>
                  {item.badge && <span className="ecom-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="ecom-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="ecom-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="ecom-footer">
          <div className="ecom-socials" aria-label="Redes sociais">
            {ECOMMERCE_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="ecom-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="ecom-copy">
            © {new Date().getFullYear()} {ECOMMERCE_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default EcommerceBio;
