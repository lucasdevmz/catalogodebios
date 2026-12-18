export type ServicosIconId =
  | 'wrench'
  | 'message'
  | 'mapPin'
  | 'shieldCheck'
  | 'clock'
  | 'clipboardCheck';

export interface ServicosLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: ServicosIconId;
}

export interface ServicosSocialItem {
  id: 'whatsapp' | 'instagram' | 'facebook';
  label: string;
  url: string;
}

export const SERVICOS_PROFILE = {
  name: 'Rápido Técnico',
  tag: 'MANUTENÇÃO, CLIMATIZAÇÃO & REPAROS',
  bio: 'Instalação e reparação de ar-condicionado, parte elétrica e canalização com diagnóstico claro e orçamento transparente.',
  availability: 'Atendimento em Maputo & Matola',
  hours: 'Seg–Sáb: 07h30 às 19h00',
  avatarUrl:
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&auto=format&fit=crop&q=80',
};

export const SERVICOS_LINKS: ServicosLinkItem[] = [
  {
    id: 'orcamento',
    title: 'Pedir Orçamento no WhatsApp',
    subtitle: 'Envie foto ou detalhe do problema para resposta rápida',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Preciso%20de%20um%20or%C3%A7amento%20de%20servi%C3%A7o%20t%C3%A9cnico.',
    featured: true,
    badge: 'RESPOSTA RÁPIDA',
    icon: 'message',
  },
  {
    id: 'catalogo',
    title: 'Serviços & Manutenção Preventiva',
    subtitle: 'Limpeza de AC, revisão elétrica, bombas e reparos',
    url: 'https://seusite.com/servicos/catalogo',
    icon: 'wrench',
  },
  {
    id: 'zonas',
    title: 'Zonas de Atendimento & Deslocação',
    subtitle: 'Confira os bairros atendidos e condições de visita',
    url: 'https://seusite.com/servicos/zonas',
    icon: 'mapPin',
  },
  {
    id: 'garantia',
    title: 'Garantia de Serviço & Contratos',
    subtitle: 'Padrão de execução e manutenção para empresas',
    url: 'https://seusite.com/servicos/garantia',
    icon: 'shieldCheck',
  },
];

export const SERVICOS_SOCIALS: ServicosSocialItem[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    url: 'https://wa.me/258840000000',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://instagram.com/seu_instagram',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://facebook.com/sua_pagina',
  },
];
