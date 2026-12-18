import { useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';

export interface CatalogProduct {
  id: string;
  name: string;
  priceLabel: string;
  category: string;
  whatsappUrl: string;
}

interface CatalogSectionProps {
  categories: string[];
  products: CatalogProduct[];
  catalogExternalUrl?: string;
}

export function CatalogSection({
  categories,
  products,
  catalogExternalUrl,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categories[0] ?? 'Todos'
  );

  const visibleProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section aria-label="Catálogo de produtos" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {categories.map((category) => {
          const active = category === selectedCategory;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                background: active ? '#ffffff' : 'rgba(255, 255, 255, 0.06)',
                color: active ? '#0f172a' : '#f8fafc',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {visibleProducts.map((product) => (
          <a
            key={product.id}
            href={product.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 14px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <strong style={{ fontSize: '0.92rem' }}>{product.name}</strong>
              <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>{product.priceLabel}</span>
            </div>

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem', fontWeight: 700 }}>
              <MessageCircle size={15} />
              Pedir
            </span>
          </a>
        ))}
      </div>

      {catalogExternalUrl && (
        <a
          href={catalogExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'rgba(255, 255, 255, 0.12)',
            color: 'inherit',
            textDecoration: 'none',
            fontSize: '0.86rem',
            fontWeight: 700,
          }}
        >
          <ShoppingBag size={16} />
          Ver catálogo completo
        </a>
      )}
    </section>
  );
}
