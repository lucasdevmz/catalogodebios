export type ImobiliariaIconId =
  | 'home'
  | 'message'
  | 'building2'
  | 'fileCheck'
  | 'mapPin'
  | 'keyRound';

export interface ImobiliariaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: ImobiliariaIconId;
}

export interface ImobiliariaSocialItem {
  id: 'instagram' | 'whatsapp' | 'linkedin';
  label: string;
  url: string;
}

export const IMOBILIARIA_PROFILE = {
  name: ' Horizonte Imóveis',
  tag: 'COMPRA, VENDA & ARRENDAMENTO',
  bio: 'Apartamentos, moradias, terrenos e espaços comerciais com documentação verificada e atendimento consultivo.',
  focus: 'Venda & Arrendamento',
  location: 'Maputo • Polana, Triunfo & Matola',
  avatarUrl:
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&auto=format&fit=crop&q=80',
};

export const IMOBILIARIA_LINKS: ImobiliariaLinkItem[] = [
  {
    id: 'catalogo',
    title: 'Ver Imóveis Disponíveis',
    subtitle: 'Casas, apartamentos e oportunidades em destaque',
    url: 'https://seusite.com/imoveis/catalogo',
    featured: true,
    badge: 'ATUALIZADO',
    icon: 'home',
  },
  {
    id: 'corretor',
    title: 'Falar com um Corretor (WhatsApp)',
    subtitle: 'Tire dúvidas, agende visita ou peça opções sob medida',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Vim%20pelo%20Instagram%20e%20procuro%20um%20im%C3%B3vel.',
    icon: 'message',
  },
  {
    id: 'avaliar',
    title: 'Quero Vender ou Arrendar meu Imóvel',
    subtitle: 'Solicite avaliação e divulgação qualificada',
    url: 'https://seusite.com/imoveis/anunciar',
    icon: 'keyRound',
  },
  {
    id: 'lancamentos',
    title: 'Condomínios & Lançamentos',
    subtitle: 'Plantas, condições de pagamento e entregas',
    url: 'https://seusite.com/imoveis/lancamentos',
    icon: 'building2',
  },
  {
    id: 'documentacao',
    title: 'Guia de Compra & Documentação',
    subtitle: 'O que conferir antes de fechar negócio com segurança',
    url: 'https://seusite.com/imoveis/guia-compra',
    icon: 'fileCheck',
  },
];

export const IMOBILIARIA_SOCIALS: ImobiliariaSocialItem[] = [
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
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/company/sua_imobiliaria',
  },
];
