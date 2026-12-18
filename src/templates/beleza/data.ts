export type BelezaIconId =
  | 'calendar'
  | 'sparkles'
  | 'heart'
  | 'mapPin'
  | 'info'
  | 'message';

export interface BelezaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: BelezaIconId;
}

export interface BelezaSocialItem {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const BELEZA_PROFILE = {
  name: 'Bella Studio',
  tag: 'LASH, NAILS & BEAUTY',
  bio: 'Alongamento de cílios, unhas em gel e design de sobrancelhas com acabamento natural e durabilidade.',
  hours: 'Ter–Sáb: 09h00 às 19h00',
  location: 'Maputo • Polana / Sommerschield',
  avatarUrl:
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&auto=format&fit=crop&q=80',
};

export const BELEZA_LINKS: BelezaLinkItem[] = [
  {
    id: 'agendar',
    title: 'Agendar meu Horário',
    subtitle: 'Consulte vagas da semana pelo WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20no%20Bella%20Studio.',
    featured: true,
    badge: 'VAGAS DA SEMANA',
    icon: 'calendar',
  },
  {
    id: 'catalogo',
    title: 'Catálogo de Serviços & Valores',
    subtitle: 'Volume brasileiro, fio a fio, gel, manutenção e remoção',
    url: 'https://seusite.com/beleza/catalogo',
    icon: 'sparkles',
  },
  {
    id: 'cuidados',
    title: 'Cuidados & Durabilidade',
    subtitle: 'Como fazer seus cílios e unhas durarem muito mais',
    url: 'https://seusite.com/beleza/cuidados',
    icon: 'heart',
  },
  {
    id: 'regras',
    title: 'Regras de Agendamento & Sinal',
    subtitle: 'Tolerância de atraso e política de remarcação',
    url: 'https://seusite.com/beleza/regras',
    icon: 'info',
  },
  {
    id: 'mapa',
    title: 'Como Chegar ao Estúdio',
    subtitle: 'Localização exata no Google Maps',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
];

export const BELEZA_SOCIALS: BelezaSocialItem[] = [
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
