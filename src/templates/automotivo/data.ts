export type AutomotivoIconId =
  | 'wrench'
  | 'calendar'
  | 'car'
  | 'shieldCheck'
  | 'mapPin'
  | 'message';

export interface AutomotivoLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: AutomotivoIconId;
}

export interface AutomotivoSocialItem {
  id: 'instagram' | 'whatsapp' | 'facebook';
  label: string;
  url: string;
}

export const AUTOMOTIVO_PROFILE = {
  name: 'Garagem & Torque',
  tag: 'MECÂNICA, REVISÃO & ESTÉTICA AUTOMOTIVA',
  bio: 'Revisão preventiva, diagnóstico computadorizado, travões, suspensão e lavagem técnica para o seu veículo.',
  hours: 'Seg–Sáb: 07h30 às 18h00',
  location: 'Maputo • Atendimento com hora marcada',
  avatarUrl:
    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&auto=format&fit=crop&q=80',
};

export const AUTOMOTIVO_LINKS: AutomotivoLinkItem[] = [
  {
    id: 'agendar',
    title: 'Agendar Revisão ou Orçamento',
    subtitle: 'Informe o modelo do carro e o serviço no WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20servi%C3%A7o%20ou%20pedir%20or%C3%A7amento%20para%20o%20meu%20carro.',
    featured: true,
    badge: 'OFICINA',
    icon: 'calendar',
  },
  {
    id: 'servicos',
    title: 'Serviços Mecânicos & Revisão',
    subtitle: 'Óleo e filtros, suspensão, travões, ar-condicionado e scanner',
    url: 'https://seusite.com/auto/servicos',
    icon: 'wrench',
  },
  {
    id: 'estetica',
    title: 'Estética Automotiva & Detalhamento',
    subtitle: 'Lavagem detalhada, polimento, higienização e proteção',
    url: 'https://seusite.com/auto/estetica',
    icon: 'car',
  },
  {
    id: 'planos',
    title: 'Planos de Revisão & Frotas',
    subtitle: 'Acompanhamento periódico para viaturas particulares e empresas',
    url: 'https://seusite.com/auto/frotas',
    icon: 'shieldCheck',
  },
  {
    id: 'mapa',
    title: 'Localização & Como Chegar',
    subtitle: 'Abra a rota da oficina no Google Maps',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
];

export const AUTOMOTIVO_SOCIALS: AutomotivoSocialItem[] = [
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
    url: 'https://facebook.com/sua_oficina',
  },
];
