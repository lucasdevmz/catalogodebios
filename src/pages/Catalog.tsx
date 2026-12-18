import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, LayoutGrid, MessageCircle, Search } from 'lucide-react';
import { BIO_TEMPLATES } from '../templates/registry';
import './Catalog.css';

const WHATSAPP_NUMBER = '258875397902';

export function Catalog() {
  const [search, setSearch] = useState('');

  const filtered = BIO_TEMPLATES.filter((item) => {
    const term = search.toLowerCase().trim();
    if (!term) return true;
    return (
      item.niche.toLowerCase().includes(term) ||
      item.name.toLowerCase().includes(term) ||
      item.styleTag.toLowerCase().includes(term)
    );
  });

  const getWhatsAppUrl = (item: (typeof BIO_TEMPLATES)[number]) => {
    const modelUrl = `${window.location.origin}/modelo/${item.slug}`;
    const message = `Olá! Vi o modelo *${item.name}* (${item.niche}) e quero encomendar um link na bio igual para o meu negócio.\n\nLink do modelo: ${modelUrl}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <main className="cat-page">
      <div className="cat-container">
        <header className="cat-header">
          <span className="cat-badge">
            <LayoutGrid size={14} />
            COLEÇÃO DE TEMPLATES ({BIO_TEMPLATES.length})
          </span>
          <h1 className="cat-title">Transforme o link da sua bio numa máquina de vendas</h1>
          <p className="cat-subtitle">
            Escolha o modelo ideal para o seu negócio, teste ao vivo e comece a receber pedidos e agendamentos diretos no seu WhatsApp.
          </p>

          <label className="cat-search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Qual é o seu negócio? (ex: barbearia, loja, clínica...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </header>

        <section className="cat-grid" aria-label="Modelos disponíveis">
          {filtered.map((item) => (
            <article key={item.slug} className="cat-card">
              <div className="cat-card-top">
                <span className="cat-niche">{item.niche}</span>
                {/*<span className="cat-style">{item.styleTag}</span>*/}
              </div>

              <h2 className="cat-card-name">{item.name}</h2>
              <p className="cat-card-desc">{item.description}</p>

              <div className="cat-card-actions">
                <Link to={`/modelo/${item.slug}`} className="cat-btn cat-btn--ghost">
                  Ver ao vivo
                  <ExternalLink size={15} />
                </Link>

                <a
                  href={getWhatsAppUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cat-btn cat-btn--primary"
                >
                  <MessageCircle size={15} />
                  Quero este
                </a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default Catalog;
