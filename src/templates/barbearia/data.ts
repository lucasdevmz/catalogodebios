export type BarbeariaIconId =
  | 'calendar'
  | 'scissors'
  | 'mapPin'
  | 'clock'
  | 'instagram'
  | 'message';

export interface BarbeariaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: BarbeariaIconId;
}

export interface BarbeariaSocialItem {
  id: 'instagram' | 'whatsapp';
  label: string;
  url: string;
}

export const BARBEARIA_PROFILE = {
  name: 'Navalha & Estilo',
  tag: 'BARBEARIA CLÁSSICA & MODERNA',
  bio: 'Corte degradê, barba na toalha quente e atendimento pontual. Reserve seu horário em segundos.',
  hours: 'Ter–Sáb: 08h30 às 20h00',
  location: 'Maputo • Av. Julius Nyerere',
  avatarUrl:
    'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=300&auto=format&fit=crop&q=80',
};

export const BARBEARIA_LINKS: BarbeariaLinkItem[] = [
  {
    id: 'agendar',
    title: 'Agendar Horário',
    subtitle: 'Escolha o dia e o barbeiro pelo WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20agendar%20um%20hor%C3%A1rio%20na%20barbearia.',
    featured: true,
    badge: 'RÁPIDO',
    icon: 'calendar',
  },
  {
    id: 'servicos',
    title: 'Serviços e Tabela de Preços',
    subtitle: 'Corte, barba, combo completo e sobrancelha',
    url: 'https://seusite.com/barbearia/servicos',
    icon: 'scissors',
  },
  {
    id: 'mapa',
    title: 'Como Chegar (Google Maps)',
    subtitle: 'Ver rota e ponto de referência',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
  {
    id: 'horarios',
    title: 'Horários e Regras de Agendamento',
    subtitle: 'Tolerância de atraso e cancelamentos',
    url: 'https://seusite.com/barbearia/horarios',
    icon: 'clock',
  },
];

export const BARBEARIA_SOCIALS: BarbeariaSocialItem[] = [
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
];
