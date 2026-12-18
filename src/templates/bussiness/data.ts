export type BusinessIconId =
  | 'calendar'
  | 'mapPin'
  | 'shoppingBag'
  | 'phone'
  | 'instagram'
  | 'globe';

export interface BusinessLinkItem {
  id: string;
  label: string;
  description?: string;
  url: string;
  highlight?: boolean;
  icon: BusinessIconId;
}

export interface BusinessSocial {
  id: 'instagram' | 'whatsapp' | 'email';
  label: string;
  url: string;
}

export const BUSINESS_PROFILE = {
  name: 'Studio Aura',
  role: 'Estética & Bem-Estar',
  location: 'Maputo • Atendimento com hora marcada',
  bio: 'Realçamos sua beleza natural com procedimentos seguros e personalizados.',
  avatarUrl:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
};

export const BUSINESS_LINKS: BusinessLinkItem[] = [
  {
    id: 'agendar',
    label: 'Agendar Horário',
    description: 'Reserve sua avaliação pelo WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.',
    highlight: true,
    icon: 'calendar',
  },
  {
    id: 'servicos',
    label: 'Catálogo de Serviços',
    description: 'Procedimentos, valores e pacotes mensais',
    url: 'https://seusite.com/servicos',
    icon: 'shoppingBag',
  },
  {
    id: 'localizacao',
    label: 'Como Chegar',
    description: 'Ver endereço no Google Maps',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
  {
    id: 'site',
    label: 'Nosso Website',
    description: 'Conheça nossa história e resultados',
    url: 'https://seusite.com',
    icon: 'globe',
  },
];

export const BUSINESS_SOCIALS: BusinessSocial[] = [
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
    id: 'email',
    label: 'E-mail',
    url: 'mailto:contato@seusite.com',
  },
];
