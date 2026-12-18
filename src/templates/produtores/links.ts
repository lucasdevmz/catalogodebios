export type BioLinkIconId = 'flame' | 'handshake' | 'message' | 'mail';
export type SocialIconId = 'instagram' | 'whatsapp' | 'youtube' | 'linkedin' | 'email';

export interface BioLink {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  variant: 'primary' | 'secondary';
  badge?: string;
  icon: BioLinkIconId;
}

export interface SocialLink {
  id: SocialIconId;
  label: string;
  url: string;
}

export const PROFILE = {
  name: 'Seu Nome ou Marca',
  handle: '@seu_instagram',
  bio: 'Acesso rápido e exclusivo para afiliados e produtores. Escolha seu canal abaixo:',
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&auto=format&fit=crop&q=80',
};

export const BIO_LINKS: BioLink[] = [
  {
    id: 'vip',
    title: 'Acessar Página VIP',
    subtitle: 'Condições exclusivas, bônus e materiais de apoio',
    url: 'https://seusite.com/vip',
    variant: 'primary',
    badge: 'DESTAQUE',
    icon: 'flame',
  },
  {
    id: 'afiliacao',
    title: 'Quero ser Afiliado(a)',
    subtitle: 'Solicite sua afiliação e comece a divulgar',
    url: 'https://seusite.com/afiliados',
    variant: 'secondary',
    icon: 'handshake',
  },
  {
    id: 'whatsapp',
    title: 'Falar no WhatsApp',
    subtitle: 'Suporte rápido para parceiros e dúvidas',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Vim%20pelo%20Instagram%20e%20tenho%20interesse%20em%20parceria%2Fafilia%C3%A7%C3%A3o.',
    variant: 'secondary',
    icon: 'message',
  },
  {
    id: 'contato',
    title: 'Contato para Produtores',
    subtitle: 'Propostas comerciais e parcerias estratégicas',
    url: 'mailto:contato@seusite.com?subject=Parceria%20%2F%20Produtor',
    variant: 'secondary',
    icon: 'mail',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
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
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/seu_perfil',
  },
  {
    id: 'email',
    label: 'E-mail',
    url: 'mailto:contato@seusite.com',
  },
];
