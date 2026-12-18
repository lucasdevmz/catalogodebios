import { useState } from 'react';
import {
  Check,
  MapPin,
  MessageCircle,
  Music2,
  Truck,
  X,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  CATALOGO_VARIACOES_CATEGORIES,
  CATALOGO_VARIACOES_PRODUCTS,
  CATALOGO_VARIACOES_PROFILE,
  CATALOGO_VARIACOES_SOCIALS,
  type CatalogoVariacaoProduct,
  type CatalogoVariacaoSocial,
} from './data';
import './CatalogoVariacoesBio.css';

const SOCIAL_ICONS: Record<CatalogoVariacaoSocial['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function CatalogoVariacoesBio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [activeProduct, setActiveProduct] =
    useState<CatalogoVariacaoProduct | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  const visibleProducts =
    selectedCategory === 'Todas'
      ? CATALOGO_VARIACOES_PRODUCTS
      : CATALOGO_VARIACOES_PRODUCTS.filter(
          (item) => item.category === selectedCategory
        );

  const openProductSheet = (product: CatalogoVariacaoProduct) => {
    setActiveProduct(product);
    setSelectedVariant(product.variants[0] ?? '');
  };

  const closeProductSheet = () => {
    setActiveProduct(null);
    setSelectedVariant('');
  };

  const buildOrderUrl = () => {
    if (!activeProduct) return '#';
    const text = `Olá! Tenho interesse em: ${activeProduct.name} (${activeProduct.priceLabel}) — Opção: ${selectedVariant}.`;
    return `https://wa.me/${CATALOGO_VARIACOES_PROFILE.phone}?text=${encodeURIComponent(
      text
    )}`;
  };

  return (
    <main className="catvar-page">
      <div className="catvar-container">
        <header className="catvar-header">
          <div className="catvar-avatar-wrap">
            <img
              src={CATALOGO_VARIACOES_PROFILE.avatarUrl}
              alt={CATALOGO_VARIACOES_PROFILE.name}
              className="catvar-avatar"
            />
          </div>

          <span className="catvar-tag">{CATALOGO_VARIACOES_PROFILE.tag}</span>
          <h1 className="catvar-name">{CATALOGO_VARIACOES_PROFILE.name}</h1>
          <p className="catvar-bio">{CATALOGO_VARIACOES_PROFILE.bio}</p>

          <div className="catvar-meta">
            <span className="catvar-meta-item">
              <Truck size={13} strokeWidth={2} />
              {CATALOGO_VARIACOES_PROFILE.delivery}
            </span>
            <span className="catvar-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {CATALOGO_VARIACOES_PROFILE.location}
            </span>
          </div>
        </header>

        <div className="catvar-tabs" role="tablist" aria-label="Categorias">
          {CATALOGO_VARIACOES_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`catvar-tab ${active ? 'catvar-tab--active' : ''}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <section className="catvar-grid" aria-label="Grade de produtos">
          {visibleProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => openProductSheet(product)}
              className="catvar-tile"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="catvar-tile-img"
              />
              <div className="catvar-tile-body">
                <strong className="catvar-tile-title">{product.name}</strong>
                <span className="catvar-tile-price">{product.priceLabel}</span>
                <span className="catvar-tile-hint">
                  {product.variants.length} opções
                </span>
              </div>
            </button>
          ))}
        </section>

        {activeProduct && (
          <div
            className="catvar-sheet-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeProduct.name}
          >
            <div className="catvar-sheet">
              <div className="catvar-sheet-head">
                <div>
                  <span className="catvar-sheet-cat">
                    {activeProduct.category}
                  </span>
                  <h2 className="catvar-sheet-title">{activeProduct.name}</h2>
                  <strong className="catvar-sheet-price">
                    {activeProduct.priceLabel}
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={closeProductSheet}
                  aria-label="Fechar detalhes do produto"
                  className="catvar-close-btn"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="catvar-variants">
                <span className="catvar-variants-label">
                  Escolha a variação:
                </span>
                <div className="catvar-variants-list">
                  {activeProduct.variants.map((variant) => {
                    const isPicked = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`catvar-variant-pill ${
                          isPicked ? 'catvar-variant-pill--active' : ''
                        }`}
                      >
                        {isPicked && <Check size={13} strokeWidth={2.5} />}
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>

              <a
                href={buildOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="catvar-cta"
              >
                <MessageCircle size={17} strokeWidth={2.1} />
                Pedir {selectedVariant ? `(${selectedVariant})` : ''} no WhatsApp
              </a>
            </div>
          </div>
        )}

        <footer className="catvar-footer">
          <div className="catvar-socials" aria-label="Redes sociais">
            {CATALOGO_VARIACOES_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="catvar-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="catvar-copy">
            © {new Date().getFullYear()} {CATALOGO_VARIACOES_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default CatalogoVariacoesBio;
