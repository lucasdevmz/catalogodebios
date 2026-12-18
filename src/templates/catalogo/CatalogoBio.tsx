import { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  MessageCircle,
  Music2,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  CATALOGO_CATEGORIES,
  CATALOGO_EXTRA_LINKS,
  CATALOGO_PRODUCTS,
  CATALOGO_PROFILE,
  CATALOGO_SOCIALS,
  type CatalogoIconId,
  type CatalogoSocialItem,
} from './data';
import './CatalogoBio.css';

const EXTRA_ICONS: Record<CatalogoIconId, React.ReactNode> = {
  shoppingBag: <ShoppingBag size={20} strokeWidth={1.9} />,
  tag: <Tag size={20} strokeWidth={1.9} />,
  sparkles: <Sparkles size={20} strokeWidth={1.9} />,
  message: <MessageCircle size={20} strokeWidth={1.9} />,
  externalLink: <ExternalLink size={20} strokeWidth={1.9} />,
};

const SOCIAL_ICONS: Record<CatalogoSocialItem['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function CatalogoBio() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const filteredProducts =
    activeCategory === 'Todos'
      ? CATALOGO_PRODUCTS
      : CATALOGO_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <main className="catbio-page">
      <div className="catbio-container">
        <header className="catbio-header">
          <div className="catbio-avatar-wrap">
            <img
              src={CATALOGO_PROFILE.avatarUrl}
              alt={CATALOGO_PROFILE.name}
              className="catbio-avatar"
            />
          </div>

          <span className="catbio-tag">{CATALOGO_PROFILE.tag}</span>
          <h1 className="catbio-name">{CATALOGO_PROFILE.name}</h1>
          <p className="catbio-bio">{CATALOGO_PROFILE.bio}</p>

          <div className="catbio-meta">
            <span className="catbio-meta-item">
              <Truck size={13} strokeWidth={2} />
              {CATALOGO_PROFILE.delivery}
            </span>
            <span className="catbio-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {CATALOGO_PROFILE.location}
            </span>
          </div>
        </header>

        <section className="catbio-showcase" aria-label="Produtos por categoria">
          <div className="catbio-tabs" role="tablist" aria-label="Categorias de produtos">
            {CATALOGO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`catbio-tab ${isSelected ? 'catbio-tab--active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="catbio-products">
            {filteredProducts.map((product) => (
              <a
                key={product.id}
                href={product.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="catbio-product"
              >
                <div className="catbio-product-info">
                  <div className="catbio-product-top">
                    <strong className="catbio-product-name">{product.name}</strong>
                    {product.badge && (
                      <span className="catbio-product-badge">{product.badge}</span>
                    )}
                  </div>
                  <span className="catbio-product-meta">
                    {product.category} • <strong>{product.priceLabel}</strong>
                  </span>
                </div>

                <span className="catbio-product-cta">
                  <MessageCircle size={15} strokeWidth={2} />
                  Pedir
                </span>
              </a>
            ))}
          </div>
        </section>

        <nav className="catbio-links" aria-label="Ações do catálogo">
          {CATALOGO_EXTRA_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`catbio-card ${item.featured ? 'catbio-card--featured' : ''}`}
            >
              <span className="catbio-icon" aria-hidden="true">
                {EXTRA_ICONS[item.icon]}
              </span>

              <div className="catbio-content">
                <div className="catbio-title-row">
                  <strong className="catbio-title">{item.title}</strong>
                  {item.badge && <span className="catbio-badge">{item.badge}</span>}
                </div>
                {item.subtitle && (
                  <span className="catbio-subtitle">{item.subtitle}</span>
                )}
              </div>

              <span className="catbio-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </nav>

        <footer className="catbio-footer">
          <div className="catbio-socials" aria-label="Redes sociais">
            {CATALOGO_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="catbio-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="catbio-copy">
            © {new Date().getFullYear()} {CATALOGO_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default CatalogoBio;
