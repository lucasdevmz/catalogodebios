export interface SelecaoCatalogoItem {
  id: string;
  name: string;
  detail: string;
  price: number;
  priceLabel: string;
  group: 'Em Destaque' | 'Essenciais' | 'Presentes';
  imageUrl: string;
}

export interface SelecaoCatalogoSocial {
  id: 'instagram' | 'whatsapp' | 'tiktok';
  label: string;
  url: string;
}

export const SELECAO_CATALOGO_PROFILE = {
  name: 'Seleção & Lista',
  tag: 'CATÁLOGO COM LISTA PRONTA',
  bio: 'Marque um ou mais produtos e gere seu pedido organizado para enviar direto no WhatsApp.',
  phone: '258840000000',
  delivery: 'Entrega rápida em Maputo',
  location: 'Resposta em poucos minutos',
  avatarUrl:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&auto=format&fit=crop&q=80',
};

export const SELECAO_CATALOGO_GROUPS: Array<
  'Todos' | SelecaoCatalogoItem['group']
> = ['Todos', 'Em Destaque', 'Essenciais', 'Presentes'];

export const SELECAO_CATALOGO_ITEMS: SelecaoCatalogoItem[] = [
  {
    id: 'sel-1',
    name: 'Pack Lançamento Premium',
    detail: 'Edição especial da semana com embalagem pronta',
    price: 3200,
    priceLabel: '3.200 MT',
    group: 'Em Destaque',
    imageUrl:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'sel-2',
    name: 'Item Base Diário',
    detail: 'Ideal para complementar kits ou uso contínuo',
    price: 1150,
    priceLabel: '1.150 MT',
    group: 'Essenciais',
    imageUrl:
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'sel-3',
    name: 'Acessório Complementar',
    detail: 'Acabamento limpo e pronta entrega',
    price: 850,
    priceLabel: '850 MT',
    group: 'Essenciais',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'sel-4',
    name: 'Caixa Presente Pronta',
    detail: 'Montagem especial para datas e aniversários',
    price: 2400,
    priceLabel: '2.400 MT',
    group: 'Presentes',
    imageUrl:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=300&auto=format&fit=crop&q=80',
  },
];

export const SELECAO_CATALOGO_SOCIALS: SelecaoCatalogoSocial[] = [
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
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://tiktok.com/@seu_tiktok',
  },
];
