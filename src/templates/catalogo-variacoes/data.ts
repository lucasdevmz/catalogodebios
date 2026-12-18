export interface CatalogoVariacaoProduct {
  id: string;
  name: string;
  priceLabel: string;
  category: 'Roupas & Moda' | 'Acessórios' | 'Casa & Kits';
  variants: string[];
  imageUrl: string;
}

export interface CatalogoVariacaoSocial {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const CATALOGO_VARIACOES_PROFILE = {
  name: 'Grade & Opções',
  tag: 'CATÁLOGO COM VARIAÇÃO RÁPIDA',
  bio: 'Toque no produto, escolha o tamanho ou opção e envie seu pedido já detalhado no WhatsApp.',
  phone: '258840000000',
  delivery: 'Entrega ao domicílio',
  location: 'Maputo • Pronta entrega',
  avatarUrl:
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&auto=format&fit=crop&q=80',
};

export const CATALOGO_VARIACOES_CATEGORIES: Array<
  'Todas' | CatalogoVariacaoProduct['category']
> = ['Todas', 'Roupas & Moda', 'Acessórios', 'Casa & Kits'];

export const CATALOGO_VARIACOES_PRODUCTS: CatalogoVariacaoProduct[] = [
  {
    id: 'var-1',
    name: 'Camisa Linho Casual',
    priceLabel: '1.850 MT',
    category: 'Roupas & Moda',
    variants: ['S', 'M', 'L', 'XL'],
    imageUrl:
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'var-2',
    name: 'Bolsa Estruturada',
    priceLabel: '2.350 MT',
    category: 'Acessórios',
    variants: ['Preto', 'Caramelo', 'Creme'],
    imageUrl:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'var-3',
    name: 'Óculos Acetato Solar',
    priceLabel: '1.150 MT',
    category: 'Acessórios',
    variants: ['Tartaruga', 'Preto Fosco'],
    imageUrl:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'var-4',
    name: 'Conjunto Casa Aroma',
    priceLabel: '1.500 MT',
    category: 'Casa & Kits',
    variants: ['Baunilha', 'Eucalipto', 'Âmbar'],
    imageUrl:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=400&auto=format&fit=crop&q=80',
  },
];

export const CATALOGO_VARIACOES_SOCIALS: CatalogoVariacaoSocial[] = [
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
