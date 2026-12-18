export type CatalogoIconId =
  | 'shoppingBag'
  | 'tag'
  | 'sparkles'
  | 'message'
  | 'externalLink';

export interface CatalogoProductItem {
  id: string;
  name: string;
  priceLabel: string;
  category: 'Destaques' | 'Mais Vendidos' | 'Combos';
  badge?: string;
  whatsappUrl: string;
}

export interface CatalogoActionItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: CatalogoIconId;
}

export interface CatalogoSocialItem {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const CATALOGO_PROFILE = {
  name: 'Vitrine & Catálogo',
  tag: 'CATÁLOGO INTERATIVO DE PRODUTOS',
  bio: 'Explore os itens em destaque por categoria ou peça direto no WhatsApp sem perder tempo.',
  delivery: 'Entrega rápida & retirada',
  location: 'Maputo • Atendimento direto',
  avatarUrl:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80',
};

export const CATALOGO_CATEGORIES: Array<'Todos' | CatalogoProductItem['category']> = [
  'Todos',
  'Destaques',
  'Mais Vendidos',
  'Combos',
];

export const CATALOGO_PRODUCTS: CatalogoProductItem[] = [
  {
    id: 'prod-1',
    name: 'Kit Essencial da Semana',
    priceLabel: '2.450 MT',
    category: 'Destaques',
    badge: 'NOVO',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20pedir%20o%20Kit%20Essencial%20da%20Semana%20(2.450%20MT).',
  },
  {
    id: 'prod-2',
    name: 'Linha Clássica Unidade',
    priceLabel: '1.200 MT',
    category: 'Mais Vendidos',
    badge: 'TOP',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Tenho%20interesse%20na%20Linha%20Cl%C3%A1ssica%20Unidade%20(1.200%20MT).',
  },
  {
    id: 'prod-3',
    name: 'Combo Presente Completo',
    priceLabel: '3.800 MT',
    category: 'Combos',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20encomendar%20o%20Combo%20Presente%20Completo%20(3.800%20MT).',
  },
  {
    id: 'prod-4',
    name: 'Edição Limitada Mensal',
    priceLabel: '1.850 MT',
    category: 'Destaques',
    whatsappUrl:
      'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20consultar%20disponibilidade%20da%20Edi%C3%A7%C3%A3o%20Limitada%20Mensal.',
  },
];

export const CATALOGO_EXTRA_LINKS: CatalogoActionItem[] = [
  {
    id: 'catalogo-completo',
    title: 'Abrir Catálogo Completo / PDF',
    subtitle: 'Veja toda a tabela de itens, variações e condições',
    url: 'https://seusite.com/catalogo-completo',
    featured: true,
    badge: 'COMPLETO',
    icon: 'shoppingBag',
  },
  {
    id: 'atendimento',
    title: 'Falar com Atendimento no WhatsApp',
    subtitle: 'Tire dúvidas sobre tamanhos, prazos e entrega',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Vim%20pelo%20cat%C3%A1logo%20e%20preciso%20de%20ajuda.',
    icon: 'message',
  },
];

export const CATALOGO_SOCIALS: CatalogoSocialItem[] = [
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
