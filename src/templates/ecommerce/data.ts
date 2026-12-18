export type EcommerceIconId =
  | 'shoppingBag'
  | 'sparkles'
  | 'truck'
  | 'message'
  | 'refreshCw'
  | 'tag';

export interface EcommerceLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: EcommerceIconId;
}

export interface EcommerceSocialItem {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const ECOMMERCE_PROFILE = {
  name: 'Norte Store',
  tag: 'MODA & ACESSÓRIOS ONLINE',
  bio: 'Peças atemporais com entrega rápida para todo o país. Escolha uma opção abaixo para comprar.',
  shipping: 'Entregas em 24h–48h',
  payment: 'M-Pesa, e-Mola & Cartão',
  avatarUrl:
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&auto=format&fit=crop&q=80',
};

export const ECOMMERCE_LINKS: EcommerceLinkItem[] = [
  {
    id: 'colecao',
    title: 'Nova Coleção • Ver Catálogo',
    subtitle: 'Lançamentos da semana com estoque limitado',
    url: 'https://seusite.com/loja/colecao-nova',
    featured: true,
    badge: 'NOVO',
    icon: 'sparkles',
  },
  {
    id: 'promocoes',
    title: 'Outlet & Promoções Ativas',
    subtitle: 'Até 30% OFF em peças selecionadas',
    url: 'https://seusite.com/loja/promocoes',
    icon: 'tag',
  },
  {
    id: 'whatsapp',
    title: 'Comprar pelo WhatsApp',
    subtitle: 'Ajuda com tamanhos, cores e pedido rápido',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Vim%20pelo%20Instagram%20e%20quero%20fazer%20um%20pedido.',
    icon: 'message',
  },
  {
    id: 'rastreio',
    title: 'Rastrear meu Pedido',
    subtitle: 'Acompanhe o status da sua entrega',
    url: 'https://seusite.com/loja/rastreio',
    icon: 'truck',
  },
  {
    id: 'trocas',
    title: 'Política de Trocas e Devoluções',
    subtitle: 'Prazo de até 7 dias para primeira troca',
    url: 'https://seusite.com/loja/trocas',
    icon: 'refreshCw',
  },
];

export const ECOMMERCE_SOCIALS: EcommerceSocialItem[] = [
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
