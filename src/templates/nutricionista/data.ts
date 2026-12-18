export type NutricionistaIconId =
  | 'calendar'
  | 'clipboardList'
  | 'bookOpen'
  | 'video'
  | 'mapPin'
  | 'message';

export interface NutricionistaLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: NutricionistaIconId;
}

export interface NutricionistaSocialItem {
  id: 'instagram' | 'whatsapp' | 'youtube';
  label: string;
  url: string;
}

export const NUTRICIONISTA_PROFILE = {
  name: 'Dra. Helena Machel',
  tag: 'NUTRIÇÃO CLÍNICA & ESPORTIVA',
  bio: 'Reeducação alimentar sem restrições extremas, performance e saúde digestiva. Atendimento presencial e online.',
  modality: 'Presencial & Teleconsulta',
  location: 'Maputo • Sommerschield',
  avatarUrl:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80',
};

export const NUTRICIONISTA_LINKS: NutricionistaLinkItem[] = [
  {
    id: 'consulta',
    title: 'Agendar Consulta Nutricional',
    subtitle: 'Avaliação completa e plano alimentar individualizado',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20nutricional.',
    featured: true,
    badge: 'VAGAS DO MÊS',
    icon: 'calendar',
  },
  {
    id: 'anamnese',
    title: 'Preencher Pré-Consulta ou Anamnese',
    subtitle: 'Adiante seus objetivos e rotina antes do atendimento',
    url: 'https://seusite.com/nutricao/anamnese',
    icon: 'clipboardList',
  },
  {
    id: 'guia',
    title: 'Guia Gratuito: Marmitas & Rotina',
    subtitle: 'Organize suas refeições da semana em poucos passos',
    url: 'https://seusite.com/nutricao/guia-rotina',
    icon: 'bookOpen',
  },
  {
    id: 'duvidas',
    title: 'Como Funciona o Acompanhamento',
    subtitle: 'Retornos, suporte por mensagem e planos',
    url: 'https://seusite.com/nutricao/acompanhamento',
    icon: 'video',
  },
];

export const NUTRICIONISTA_SOCIALS: NutricionistaSocialItem[] = [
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
