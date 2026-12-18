export type OdontologiaIconId =
  | 'calendar'
  | 'sparkles'
  | 'mapPin'
  | 'shieldCheck'
  | 'clock'
  | 'message';

export interface OdontologiaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: OdontologiaIconId;
}

export interface OdontologiaSocialItem {
  id: 'instagram' | 'whatsapp' | 'facebook';
  label: string;
  url: string;
}

export const ODONTOLOGIA_PROFILE = {
  name: 'Clínica Sorriso Vivo',
  tag: 'ODONTOLOGIA & ESTÉTICA DO SORRISO',
  bio: 'Ortodontia, clareamento, implantes e prevenção com foco em conforto e diagnóstico claro.',
  hours: 'Seg–Sáb: 08h00 às 18h30',
  location: 'Maputo • Coop',
  avatarUrl:
    'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=300&auto=format&fit=crop&q=80',
};

export const ODONTOLOGIA_LINKS: OdontologiaLinkItem[] = [
  {
    id: 'avaliacao',
    title: 'Agendar Avaliação Odontológica',
    subtitle: 'Escolha o melhor dia e horário pelo WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20odontol%C3%B3gica.',
    featured: true,
    badge: 'CONSULTA',
    icon: 'calendar',
  },
  {
    id: 'tratamentos',
    title: 'Tratamentos & Especialidades',
    subtitle: 'Clareamento, aparelho, limpeza, restaurações e implantes',
    url: 'https://seusite.com/odonto/tratamentos',
    icon: 'sparkles',
  },
  {
    id: 'planos',
    title: 'Convênios & Formas de Pagamento',
    subtitle: 'Seguros aceitos e parcelamento de tratamentos',
    url: 'https://seusite.com/odonto/convenios',
    icon: 'shieldCheck',
  },
  {
    id: 'mapa',
    title: 'Como Chegar à Clínica',
    subtitle: 'Ver localização no Google Maps',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
];

export const ODONTOLOGIA_SOCIALS: OdontologiaSocialItem[] = [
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
    id: 'facebook',
    label: 'Facebook',
    url: 'https://facebook.com/sua_clinica',
  },
];
