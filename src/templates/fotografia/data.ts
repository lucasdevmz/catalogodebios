export type FotografiaIconId =
  | 'camera'
  | 'calendar'
  | 'film'
  | 'fileText'
  | 'sparkles'
  | 'message';

export interface FotografiaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: FotografiaIconId;
}

export interface FotografiaSocialItem {
  id: 'instagram' | 'whatsapp' | 'youtube';
  label: string;
  url: string;
}

export const FOTOGRAFIA_PROFILE = {
  name: 'Lente & Frame',
  tag: 'FOTOGRAFIA, VÍDEO & DIREÇÃO VISUAL',
  bio: 'Retratos editoriais, cobertura de eventos, ensaios e vídeos comerciais com estética limpa e entrega pontual.',
  specialty: 'Foto & Vídeo Comercial',
  location: 'Maputo • Disponível para viagens',
  avatarUrl:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&auto=format&fit=crop&q=80',
};

export const FOTOGRAFIA_LINKS: FotografiaLinkItem[] = [
  {
    id: 'orcamento',
    title: 'Solicitar Orçamento ou Reservar Data',
    subtitle: 'Ensaios, eventos, marcas e produções audiovisuais',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20foto%20ou%20v%C3%ADdeo.',
    featured: true,
    badge: 'AGENDA',
    icon: 'calendar',
  },
  {
    id: 'portfolio',
    title: 'Ver Portfólio de Fotografias',
    subtitle: 'Retratos, editoriais, marcas e cobertura ao vivo',
    url: 'https://seusite.com/foto/portfolio',
    icon: 'camera',
  },
  {
    id: 'showreel',
    title: 'Assistir Showreel ou Vídeos',
    subtitle: 'Reels comerciais, bastidores e vídeos promocionais',
    url: 'https://seusite.com/foto/videos',
    icon: 'film',
  },
  {
    id: 'pacotes',
    title: 'Pacotes & Media Kit',
    subtitle: 'Formatos de entrega, prazos e informações para agências',
    url: 'https://seusite.com/foto/pacotes',
    icon: 'fileText',
  },
];

export const FOTOGRAFIA_SOCIALS: FotografiaSocialItem[] = [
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
