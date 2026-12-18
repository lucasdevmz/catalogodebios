import { useState } from 'react';
import {
  MapPin,
  MessageCircle,
  Music2,
  Search,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  CATALOGO_DIRETO_CATEGORIES,
  CATALOGO_DIRETO_ITEMS,
  CATALOGO_DIRETO_PROFILE,
  CATALOGO_DIRETO_SOCIALS,
  type CatalogoDiretoSocial,
} from './data';
import './CatalogoDiretoBio.css';

const SOCIAL_ICONS: Record<CatalogoDiretoSocial['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function CatalogoDiretoBio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tudo');
  const [query, setQuery] = useState<string>('');

  const visibleItems = CATALOGO_DIRETO_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Tudo' || item.category === selectedCategory;
    const term = query.trim().toLowerCase();
    const matchesQuery =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term);

    return matchesCategory && matchesQuery;
  });

  return (
    <main className="catdir-page">
      <div className="catdir-container">
        <header className="catdir-header">
          <div className="catdir-avatar-wrap">
            <img
              src={CATALOGO_DIRETO_PROFILE.avatarUrl}
              alt={CATALOGO_DIRETO_PROFILE.name}
              className="catdir-avatar"
            />
          </div>

          <span className="catdir-tag">{CATALOGO_DIRETO_PROFILE.tag}</span>
          <h1 className="catdir-name">{CATALOGO_DIRETO_PROFILE.name}</h1>
          <p className="catdir-bio">{CATALOGO_DIRETO_PROFILE.bio}</p>

          <div className="catdir-meta">
            <span className="catdir-meta-item">
              <Truck size={13} strokeWidth={2} />
              {CATALOGO_DIRETO_PROFILE.delivery}
            </span>
            <span className="catdir-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {CATALOGO_DIRETO_PROFILE.location}
            </span>
          </div>
        </header>

        <section className="catdir-controls" aria-label="Filtrar e buscar produtos">
          <label className="catdir-search">
            <Search size={16} strokeWidth={2} />
            <input
              type="text"
              placeholder="Buscar produto..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="catdir-tabs" role="tablist" aria-label="Categorias">
            {CATALOGO_DIRETO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`catdir-tab ${active ? 'catdir-tab--active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        <section className="catdir-grid" aria-label="Produtos disponíveis">
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <article key={item.id} className="catdir-card">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="catdir-thumb"
                />

                <div className="catdir-info">
                  <div className="catdir-top">
                    <strong className="catdir-title">{item.name}</strong>
                    {item.badge && (
                      <span className="catdir-badge">{item.badge}</span>
                    )}
                  </div>

                  <p className="catdir-desc">{item.description}</p>

                  <div className="catdir-bottom">
                    <span className="catdir-price">{item.priceLabel}</span>

                    <a
                      href={item.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="catdir-order-btn"
                    >
                      <MessageCircle size={14} strokeWidth={2.2} />
                      Pedir agora
                    </a>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="catdir-empty">
              <ShoppingBag size={22} />
              <p>Nenhum produto encontrado para esse filtro.</p>
            </div>
          )}
        </section>

        <footer className="catdir-footer">
          <div className="catdir-socials" aria-label="Redes sociais">
            {CATALOGO_DIRETO_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="catdir-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="catdir-copy">
            © {new Date().getFullYear()} {CATALOGO_DIRETO_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default CatalogoDiretoBio;
