export type AdvocaciaIconId =
  | 'scale'
  | 'calendar'
  | 'briefcase'
  | 'fileText'
  | 'message'
  | 'mapPin';

export interface AdvocaciaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: AdvocaciaIconId;
}

export interface AdvocaciaSocialItem {
  id: 'linkedin' | 'whatsapp' | 'instagram';
  label: string;
  url: string;
}

export const ADVOCACIA_PROFILE = {
  name: 'Cumbana & Associados',
  tag: 'ADVOCACIA & CONSULTORIA JURÍDICA',
  bio: 'Atendimento ético e estratégico em direito civil, empresarial, laboral e imobiliário. Consulta presencial e online.',
  modality: 'Presencial & Online',
  location: 'Maputo • Baixa / Sommerschield',
  avatarUrl:
    'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=300&auto=format&fit=crop&q=80',
};

export const ADVOCACIA_LINKS: AdvocaciaLinkItem[] = [
  {
    id: 'consulta',
    title: 'Agendar Consulta Jurídica',
    subtitle: 'Reserve horário para análise de caso ou parecer',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20jur%C3%ADdica.',
    featured: true,
    badge: 'ATENDIMENTO',
    icon: 'calendar',
  },
  {
    id: 'areas',
    title: 'Áreas de Atuação',
    subtitle: 'Empresarial, laboral, contratos, família e imobiliário',
    url: 'https://seusite.com/advocacia/areas',
    icon: 'scale',
  },
  {
    id: 'corporativo',
    title: 'Assessoria para Empresas',
    subtitle: 'Contratos, conformidade e consultoria contínua',
    url: 'https://seusite.com/advocacia/empresas',
    icon: 'briefcase',
  },
  {
    id: 'triagem',
    title: 'Enviar Resumo Inicial do Caso',
    subtitle: 'Envie informações preliminares para orientação',
    url: 'https://seusite.com/advocacia/triagem',
    icon: 'fileText',
  },
  {
    id: 'localizacao',
    title: 'Endereço do Escritório',
    subtitle: 'Veja como chegar e horários de expediente',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
];

export const ADVOCACIA_SOCIALS: AdvocaciaSocialItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/company/seu_escritorio',
  },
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
];
