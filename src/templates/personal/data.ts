export type PersonalIconId =
  | 'dumbbell'
  | 'trophy'
  | 'clipboardList'
  | 'message'
  | 'flame'
  | 'calendar';

export interface PersonalLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: PersonalIconId;
}

export interface PersonalSocialItem {
  id: 'instagram' | 'whatsapp' | 'youtube';
  label: string;
  url: string;
}

export const PERSONAL_PROFILE = {
  name: 'Coach Tiago Mendes',
  tag: 'PERSONAL TRAINER & CONSULTORIA',
  bio: 'Emagrecimento, hipertrofia e performance com treinos sob medida para a sua rotina. Presencial e online.',
  modality: 'Presencial & Online',
  location: 'Maputo • Atendimento em ginásio e app',
  avatarUrl:
    'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=300&auto=format&fit=crop&q=80',
};

export const PERSONAL_LINKS: PersonalLinkItem[] = [
  {
    id: 'consultoria',
    title: 'Aplicar para Consultoria Online',
    subtitle: 'Treino personalizado + acompanhamento semanal',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20a%20consultoria%20de%20treino.',
    featured: true,
    badge: 'VAGAS ABERTAS',
    icon: 'flame',
  },
  {
    id: 'planos',
    title: 'Ver Planos e Treinos Presenciais',
    subtitle: 'Sessões individuais, duplas e acompanhamento mensal',
    url: 'https://seusite.com/personal/planos',
    icon: 'dumbbell',
  },
  {
    id: 'resultados',
    title: 'Resultados de Alunos',
    subtitle: 'Transformações reais e depoimentos',
    url: 'https://seusite.com/personal/resultados',
    icon: 'trophy',
  },
  {
    id: 'avaliacao',
    title: 'Agendar Avaliação Física',
    subtitle: 'Defina suas metas antes de começar',
    url: 'https://seusite.com/personal/avaliacao',
    icon: 'calendar',
  },
  {
    id: 'anamnese',
    title: 'Formulário Inicial de Treino',
    subtitle: 'Conte sua rotina, objetivos e limitações',
    url: 'https://seusite.com/personal/anamnese',
    icon: 'clipboardList',
  },
];

export const PERSONAL_SOCIALS: PersonalSocialItem[] = [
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
