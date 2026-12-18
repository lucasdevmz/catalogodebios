export type SomIconId =
  | 'volume2'
  | 'headphones'
  | 'calendar'
  | 'fileText'
  | 'message'
  | 'music';

export interface SomLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: SomIconId;
}

export interface SomSocialItem {
  id: 'instagram' | 'whatsapp' | 'youtube';
  label: string;
  url: string;
}

export const SOM_PROFILE = {
  name: 'Pulse Sound & Beats',
  tag: 'SONORIZAÇÃO, DJ & PRODUÇÃO',
  bio: 'Som de alta potência para eventos, sets ao vivo e produções sob medida. Consulte datas e peça orçamento.',
  availability: 'Agenda aberta para eventos',
  location: 'Maputo • Cobertura nacional',
  avatarUrl:
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80',
};

export const SOM_LINKS: SomLinkItem[] = [
  {
    id: 'booking',
    title: 'Solicitar Orçamento ou Booking',
    subtitle: 'Festas, casamentos, corporativos e locação de som',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento%20de%20som%20%2F%20agenda.',
    featured: true,
    badge: 'AGENDA ABERTA',
    icon: 'calendar',
  },
  {
    id: 'sets',
    title: 'Ouvir Último Set ou Mix',
    subtitle: 'Amostra ao vivo de som e seleção musical',
    url: 'https://seusite.com/som/sets',
    icon: 'headphones',
  },
  {
    id: 'pacotes',
    title: 'Pacotes de Som & Estrutura',
    subtitle: 'Caixas, microfones, mesa de som e iluminação',
    url: 'https://seusite.com/som/pacotes',
    icon: 'volume2',
  },
  {
    id: 'presskit',
    title: 'Presskit & Rider Técnico',
    subtitle: 'Especificações, fotos e informações para produtores',
    url: 'https://seusite.com/som/presskit',
    icon: 'fileText',
  },
];

export const SOM_SOCIALS: SomSocialItem[] = [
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
    id: 'youtube',
    label: 'YouTube',
    url: 'https://youtube.com/@seu_canal',
  },
];
