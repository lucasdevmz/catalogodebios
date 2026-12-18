export interface CatalogoDiretoItem {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  category: 'Novidades' | 'Mais Vendidos' | 'Ofertas';
  badge?: string;
  imageUrl: string;
  whatsappUrl: string;
}

export interface CatalogoDiretoSocial {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const CATALOGO_DIRETO_PROFILE = {
  name: 'Loja Direta',
  tag: 'CATÁLOGO NA BIO • PEDIDO RÁPIDO',
  bio: 'Veja os produtos disponíveis, filtre por categoria e mande seu pedido direto no WhatsApp em um toque.',
  delivery: 'Entrega ao domicílio & levantamento',
  location: 'Maputo • Stock atualizado',
  avatarUrl:
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&auto=format&fit=crop&q=80',
};

export const CATALOGO_DIRETO_CATEGORIES: Array<
  'Tudo' | CatalogoDiretoItem['category']
> = ['Tudo', 'Novidades', 'Mais Vendidos', 'Ofertas'];

export const CATALOGO_DIRETO_ITEMS: CatalogoDiretoItem[] = [
  {
    id: 'item-1',
    name: 'Ténis Casual Urbano',
    description: 'Solado leve, acabamento respirável e uso diário.',
    priceLabel: '2.850 MT',
    category: 'Novidades',
    badge: 'NOVO',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop&q=80',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20encomendar%20o%20T%C3%A9nis%20Casual%20Urbano%20(2.850%20MT).',
  },
  {
    id: 'item-2',
    name: 'Mochila Executiva Impermeável',
    description: 'Compartimento para portátil até 15.6" e bolsos organizadores.',
    priceLabel: '2.100 MT',
    category: 'Mais Vendidos',
    badge: 'TOP',
    imageUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&auto=format&fit=crop&q=80',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20encomendar%20a%20Mochila%20Executiva%20Imperme%C3%A1vel%20(2.100%20MT).',
  },
  {
    id: 'item-3',
    name: 'Relógio Minimalista Couro',
    description: 'Caixa em aço escovado e pulseira ajustável.',
    priceLabel: '1.650 MT',
    category: 'Ofertas',
    badge: '-20%',
    imageUrl:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&auto=format&fit=crop&q=80',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20aproveitar%20a%20oferta%20do%20Rel%C3%B3gio%20Minimalista%20Couro%20(1.650%20MT).',
  },
  {
    id: 'item-4',
    name: 'Óculos de Sol Clássico',
    description: 'Lentes com proteção UV e armação leve.',
    priceLabel: '950 MT',
    category: 'Mais Vendidos',
    imageUrl:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&auto=format&fit=crop&q=80',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20encomendar%20os%20%C3%93culos%20de%20Sol%20Cl%C3%A1ssico%20(950%20MT).',
  },
];

export const CATALOGO_DIRETO_SOCIALS: CatalogoDiretoSocial[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com/seu_instagram',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: 'https://wa.me/258840000000',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://tiktok.com/@seu_tiktok',
  },
];
