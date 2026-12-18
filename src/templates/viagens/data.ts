export type ViagensIconId =
  | 'plane'
  | 'compass'
  | 'message'
  | 'calendar'
  | 'creditCard'
  | 'mapPin';

export interface ViagensLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: ViagensIconId;
}

export interface ViagensSocialItem {
  id: 'instagram' | 'whatsapp' | 'facebook';
  label: string;
  url: string;
}

export const VIAGENS_PROFILE = {
  name: 'Rota Sol & Mar',
  tag: 'VIAGENS, PACOTES & TRANSFERS',
  bio: 'Roteiros nacionais e internacionais, reservas de hotéis, passagens e traslados com suporte do início ao embarque.',
  support: 'Atendimento consultivo',
  location: 'Maputo • Saídas semanais & sob medida',
  avatarUrl:
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&auto=format&fit=crop&q=80',
};

export const VIAGENS_LINKS: ViagensLinkItem[] = [
  {
    id: 'cotacao',
    title: 'Pedir Cotação Personalizada',
    subtitle: 'Informe destino, datas e número de viajantes no WhatsApp',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20uma%20cota%C3%A7%C3%A3o%20de%20viagem.',
    featured: true,
    badge: 'ATENDIMENTO',
    icon: 'message',
  },
  {
    id: 'pacotes',
    title: 'Pacotes & Escapadas em Destaque',
    subtitle: 'Praias, resorts, grupos e feriados prolongados',
    url: 'https://seusite.com/viagens/pacotes',
    icon: 'compass',
  },
  {
    id: 'transfers',
    title: 'Reservar Transfer / Transporte',
    subtitle: 'Aeroporto, hotéis e rotas regionais com conforto',
    url: 'https://seusite.com/viagens/transfers',
    icon: 'plane',
  },
  {
    id: 'pagamento',
    title: 'Condições de Reserva & Parcelamento',
    subtitle: 'Como garantir sua vaga e prazos de pagamento',
    url: 'https://seusite.com/viagens/condicoes',
    icon: 'creditCard',
  },
  {
    id: 'roteiros',
    title: 'Roteiros & Dicas de Viagem',
    subtitle: 'O que levar, melhor época e informações essenciais',
    url: 'https://seusite.com/viagens/roteiros',
    icon: 'calendar',
  },
];

export const VIAGENS_SOCIALS: ViagensSocialItem[] = [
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
    url: 'https://facebook.com/sua_agencia',
  },
];
