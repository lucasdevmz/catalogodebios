export type ConfeitariaIconId =
  | 'cakeSlice'
  | 'calendar'
  | 'gift'
  | 'sparkles'
  | 'message'
  | 'mapPin';

export interface ConfeitariaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: ConfeitariaIconId;
}

export interface ConfeitariaSocialItem {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const CONFEITARIA_PROFILE = {
  name: 'Doce Atelier',
  tag: 'CONFEITARIA ARTESANAL & EVENTOS',
  bio: 'Bolos personalizados, doces finos e kits festa feitos com ingredientes selecionados. Encomendas sob reserva.',
  notice: 'Pedidos com 48h de antecedência',
  location: 'Maputo • Retirada & Entrega',
  avatarUrl:
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&auto=format&fit=crop&q=80',
};

export const CONFEITARIA_LINKS: ConfeitariaLinkItem[] = [
  {
    id: 'encomenda',
    title: 'Pedir Orçamento ou Encomendar',
    subtitle: 'Informe a data, tema e número de pessoas no WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento%20de%20bolo%20%2F%20encomenda.',
    featured: true,
    badge: 'ENCOMENDAS',
    icon: 'calendar',
  },
  {
    id: 'catalogo',
    title: 'Catálogo de Bolos e Sabores',
    subtitle: 'Recheios, massas, tamanhos e valores base',
    url: 'https://seusite.com/confeitaria/catalogo',
    icon: 'cakeSlice',
  },
  {
    id: 'kits',
    title: 'Kits Festa & Caixas Presente',
    subtitle: 'Opções prontas para aniversários e datas especiais',
    url: 'https://seusite.com/confeitaria/kits',
    icon: 'gift',
  },
  {
    id: 'eventos',
    title: 'Casamentos & Mesas de Doces',
    subtitle: 'Atendimento personalizado para grandes celebrações',
    url: 'https://seusite.com/confeitaria/eventos',
    icon: 'sparkles',
  },
];

export const CONFEITARIA_SOCIALS: ConfeitariaSocialItem[] = [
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
