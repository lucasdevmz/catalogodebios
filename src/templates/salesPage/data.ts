import barbearia from '../../assets/barbearia.jpg';
import catalogoVeriacoes from '../../assets/catalogo-variacao.jpg';
import catalogo from '../../assets/catalogo.jpg';

export interface BenefitItem {
  id: string;
  icon: 'zap' | 'smartphone' | 'trendingUp' | 'shieldCheck';
  title: string;
  description: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface PricingFeature {
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ScreenItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  alt: string;
}

export interface SalesPageData {
  // ... campos existentes
  screens: {
    title: string;
    subtitle: string;
    items: ScreenItem[];
  };
}

export interface SalesPageData {
  brandName: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  hero: {
    badge: string;
    title: string;
    highlight: string;
    subtitle: string;
    ctaText: string;
    secondaryCtaText: string;
    socialProof: string;
  };
  benefits: BenefitItem[];
  steps: StepItem[];
  offer: {
    badge: string;
    title: string;
    originalPrice: string;
    currentPrice: string;
    paymentNote: string;
    features: PricingFeature[];
    ctaText: string;
    guarantee: string;
  };
  faqs: FaqItem[];
  footerNote: string;
}

export interface ClarityComparison {
  isTitle: string;
  isItems: string[];
  isNotTitle: string;
  isNotItems: string[];
}

export interface SalesPageData {
  // ... campos existentes
  clarity: ClarityComparison;
}

export const salesPageData: SalesPageData = {
  brandName: 'Lucas Alface',
  whatsappNumber: '258875397902',
  whatsappDefaultMessage:
    'Olá! Vi a página de vendas e quero solicitar a minha página personalizada.',
  hero: {
    badge: 'Vagas abertas para esta semana',
    title: 'Transforme visitantes do Instagram em',
    highlight: 'clientes todos os dias',
    subtitle:
      'Páginas rápidas, modernas e pensadas para celular que passam autoridade imediata e levam o cliente direto para o seu WhatsApp ou checkout.',
    ctaText: 'Quero a minha página agora',
    secondaryCtaText: 'Ver o que está incluído',
    socialProof: 'Entrega em até 72h • Design 100% responsivo',
  },
  screens: {
    title: 'Veja como fica no celular',
    subtitle:
      'Layouts pensados para abrir rápido, facilitar o clique e valorizar a sua marca no Instagram.',
    items: [
      {
        id: 's1',
        title: 'Modelo Dark Premium',
        subtitle: 'Ideal para serviços, estética e consultorias',
        imageUrl: barbearia ,
        alt: 'Prévia do modelo Dark Premium em tela de celular',
      },
      {
        id: 's2',
        title: 'Catálogo Interativo',
        subtitle: 'Perfeito para lojas e pedidos no WhatsApp',
        imageUrl: catalogo,
        alt: 'Prévia do catálogo interativo em tela de celular',
      },
       {
        id: 's3',
        title: 'Link na Bio Clean',
        subtitle: 'Foco total em autoridade e conversão rápida',
        imageUrl: catalogoVeriacoes,
        alt: 'Prévia do modelo Link na Bio Clean em tela de celular',
      },
    ],
  },
  benefits: [
    {
      id: 'b1',
      icon: 'zap',
      title: 'Carregamento Ultrarrápido',
      description:
        'Código limpo e otimizado para abrir instantaneamente no 4G, evitando que o cliente feche a página antes de ver sua oferta.',
    },
    {
      id: 'b2',
      icon: 'smartphone',
      title: 'Foco Total em Mobile',
      description:
        'Mais de 90% do tráfego vem do celular. Cada botão, texto e seção é desenhado para facilitar o clique com o polegar.',
    },
    {
      id: 'b3',
      icon: 'trendingUp',
      title: 'Estrutura de Conversão',
      description:
        'Copywriting estratégico, hierarquia visual clara e chamadas para ação posicionadas nos momentos exatos da leitura.',
    },
    {
      id: 'b4',
      icon: 'shieldCheck',
      title: 'Autoridade Imediata',
      description:
        'Deixe de depender de links genéricos e entregue uma experiência visual profissional que valoriza o preço do seu serviço.',
    },
  ],
  steps: [
    {
      number: '01',
      title: 'Briefing Rápido',
      description:
        'Você envia as informações do seu negócio, cores, logo e oferta principal direto pelo WhatsApp.',
    },
    {
      number: '02',
      title: 'Design & Desenvolvimento',
      description:
        'Construímos a sua página personalizada em React/TypeScript com foco em velocidade e estética profissional.',
    },
    {
      number: '03',
      title: 'Revisão & Publicação',
      description:
        'Você aprova o resultado final, fazemos os ajustes finos e colocamos o seu link no ar pronto para vender.',
    },
  ],
  offer: {
    badge: 'Oferta Especial',
    title: 'Pacote Página Profissional',
    originalPrice: '4.500 MT',
    currentPrice: '2.900 MT',
    paymentNote: 'Pagamento único • Sem mensalidades',
    features: [
      { text: 'Design exclusivo alinhado à sua marca' },
      { text: 'Botão de WhatsApp com mensagem pré-configurada' },
      { text: 'Seção de benefícios, processo e FAQ interativo' },
      { text: 'Otimização total para celular e desktop' },
      { text: '1 rodada completa de ajustes incluída' },
      { text: 'Suporte técnico na publicação do link' },
    ],
    ctaText: 'Garantir minha vaga no WhatsApp',
    guarantee: 'Suporte direto comigo durante todo o processo.',
  },
  faqs: [
    {
      question: 'Em quanto tempo a minha página fica pronta?',
      answer:
        'O prazo médio de entrega é de 2 a 3 dias úteis após o envio de todas as informações e imagens necessárias.',
    },
    {
      question: 'Funciona bem para quem vem do Instagram ou tráfego pago?',
      answer:
        'Sim! A estrutura é pensada especificamente para receber visitantes de anúncios e do link na bio, com carregamento rápido e foco em cliques.',
    },
    {
      question: 'Preciso pagar mensalidade?',
      answer:
        'Não. O desenvolvimento da página é um pagamento único. Você só investe se quiser contratar um domínio próprio no futuro.',
    },
    {
      question: 'Como funciona o pagamento?',
      answer:
        'Iniciamos o projeto com 50% de entrada para garantir a sua vaga na agenda e os outros 50% apenas após a aprovação final.',
    },
  ],
  clarity: {
    isTitle: 'O que este serviço É',
    isItems: [
      'Uma página profissional, rápida e pensada para celular',
      'Um link direto para levar visitantes ao seu WhatsApp ou oferta',
      'Design personalizado com as cores e identidade da sua marca',
      'Entrega pronta para publicar e começar a divulgar no Instagram',
    ],
    isNotTitle: 'O que este serviço NÃO é',
    isNotItems: [
      'Não é um sistema com login, contas de usuário ou múltiplos níveis de acesso',
      'Não tem painel administrativo (CMS) para editar textos ou preços sozinho via interface',
      'Não é um sistema complexo com painel administrativo ou login',
      'Não é uma loja virtual com gateway de pagamento automático',
      'Não inclui gestão de tráfego pago ou criação de posts para redes sociais',
      'Não tem mensalidade obrigatória de manutenção',
    ],
  },
  footerNote: '© 2026 Lucas Alface. Todos os direitos reservados.',
};
