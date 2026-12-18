import { useState } from 'react';
import {
  Check,
  MapPin,
  MessageCircle,
  Music2,
  Plus,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { FiInstagram } from 'react-icons/fi';
import {
  SELECAO_CATALOGO_GROUPS,
  SELECAO_CATALOGO_ITEMS,
  SELECAO_CATALOGO_PROFILE,
  SELECAO_CATALOGO_SOCIALS,
  type SelecaoCatalogoSocial,
} from './data';
import './CatalogoSelecaoBio.css';

const SOCIAL_ICONS: Record<SelecaoCatalogoSocial['id'], React.ReactNode> = {
  instagram: <FiInstagram size={18} strokeWidth={1.8} />,
  whatsapp: <MessageCircle size={18} strokeWidth={1.8} />,
  tiktok: <Music2 size={18} strokeWidth={1.8} />,
};

export function CatalogoSelecaoBio() {
  const [selectedGroup, setSelectedGroup] = useState<string>('Todos');
  const [selectedIds, setSelectedIds] = useState<string[]>(['sel-1']);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleItems =
    selectedGroup === 'Todos'
      ? SELECAO_CATALOGO_ITEMS
      : SELECAO_CATALOGO_ITEMS.filter((item) => item.group === selectedGroup);

  const selectedItems = SELECAO_CATALOGO_ITEMS.filter((item) =>
    selectedIds.includes(item.id)
  );

  const totalEstimate = selectedItems.reduce((acc, item) => acc + item.price, 0);

  const buildWhatsAppUrl = () => {
    if (selectedItems.length === 0) {
      return `https://wa.me/${SELECAO_CATALOGO_PROFILE.phone}?text=${encodeURIComponent(
        'Olá! Vim pelo catálogo na bio e gostaria de tirar uma dúvida.'
      )}`;
    }

    const lines = selectedItems.map(
      (item) => `• ${item.name} (${item.priceLabel})`
    );
    const message = [
      'Olá! Gostaria de pedir os seguintes itens do catálogo:',
      ...lines,
      `Estimativa: ${totalEstimate.toLocaleString('pt-PT')} MT`,
    ].join('\n');

    return `https://wa.me/${SELECAO_CATALOGO_PROFILE.phone}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <main className="catsel-page">
      <div className="catsel-container">
        <header className="catsel-header">
          <div className="catsel-avatar-wrap">
            <img
              src={SELECAO_CATALOGO_PROFILE.avatarUrl}
              alt={SELECAO_CATALOGO_PROFILE.name}
              className="catsel-avatar"
            />
          </div>

          <span className="catsel-tag">{SELECAO_CATALOGO_PROFILE.tag}</span>
          <h1 className="catsel-name">{SELECAO_CATALOGO_PROFILE.name}</h1>
          <p className="catsel-bio">{SELECAO_CATALOGO_PROFILE.bio}</p>

          <div className="catsel-meta">
            <span className="catsel-meta-item">
              <Truck size={13} strokeWidth={2} />
              {SELECAO_CATALOGO_PROFILE.delivery}
            </span>
            <span className="catsel-meta-item">
              <MapPin size={13} strokeWidth={2} />
              {SELECAO_CATALOGO_PROFILE.location}
            </span>
          </div>
        </header>

        <div className="catsel-tabs" role="tablist" aria-label="Grupos de produtos">
          {SELECAO_CATALOGO_GROUPS.map((group) => {
            const active = selectedGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGroup(group)}
                className={`catsel-tab ${active ? 'catsel-tab--active' : ''}`}
              >
                {group}
              </button>
            );
          })}
        </div>

        <section className="catsel-list" aria-label="Produtos selecionáveis">
          {visibleItems.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={isSelected}
                className={`catsel-card ${isSelected ? 'catsel-card--selected' : ''}`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="catsel-thumb"
                />

                <div className="catsel-info">
                  <div className="catsel-top">
                    <strong className="catsel-title">{item.name}</strong>
                    <span className="catsel-group">{item.group}</span>
                  </div>
                  <p className="catsel-desc">{item.detail}</p>
                  <span className="catsel-price">{item.priceLabel}</span>
                </div>

                <span className="catsel-check" aria-hidden="true">
                  {isSelected ? <Check size={16} strokeWidth={2.4} /> : <Plus size={16} strokeWidth={2.2} />}
                </span>
              </button>
            );
          })}
        </section>

        <section className="catsel-summary" aria-label="Resumo do pedido">
          <div className="catsel-summary-info">
            <span className="catsel-summary-label">
              <ShoppingBag size={15} />
              {selectedItems.length}{' '}
              {selectedItems.length === 1 ? 'item selecionado' : 'itens selecionados'}
            </span>
            <strong className="catsel-summary-total">
              {totalEstimate.toLocaleString('pt-PT')} MT
            </strong>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="catsel-send-btn"
          >
            <MessageCircle size={17} strokeWidth={2.1} />
            Enviar lista no WhatsApp
          </a>
        </section>

        <footer className="catsel-footer">
          <div className="catsel-socials" aria-label="Redes sociais">
            {SELECAO_CATALOGO_SOCIALS.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="catsel-social-btn"
              >
                {SOCIAL_ICONS[social.id]}
              </a>
            ))}
          </div>

          <p className="catsel-copy">
            © {new Date().getFullYear()} {SELECAO_CATALOGO_PROFILE.name}
          </p>
        </footer>
      </div>
    </main>
  );
}

export default CatalogoSelecaoBio;

