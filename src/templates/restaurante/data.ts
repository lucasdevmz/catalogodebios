export type RestauranteIconId =
  | 'utensils'
  | 'message'
  | 'mapPin'
  | 'clock'
  | 'sparkles'
  | 'instagram';

export interface RestauranteLinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  featured?: boolean;
  badge?: string;
  icon: RestauranteIconId;
}

export interface RestauranteSocialItem {
  id: 'instagram' | 'whatsapp';
  label: string;
  url: string;
}

export const RESTAURANTE_PROFILE = {
  name: 'Casa Brasa',
  tag: 'COZINHA AUTORAL & DELIVERY',
  bio: 'Grelhados na brasa, massas frescas e sobremesas feitas no dia. Peça para entrega ou reserve sua mesa.',
  hours: 'Ter–Dom: 12h00 às 22h30',
  location: 'Maputo • Polana',
  avatarUrl:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=300&auto=format&fit=crop&q=80',
};

export const RESTAURANTE_LINKS: RestauranteLinkItem[] = [
  {
    id: 'cardapio',
    title: 'Ver Cardápio Digital',
    subtitle: 'Pratos principais, entradas, bebidas e combos',
    url: 'https://seusite.com/restaurante/cardapio',
    featured: true,
    badge: 'MAIS CLICADO',
    icon: 'utensils',
  },
  {
    id: 'delivery',
    title: 'Pedir pelo WhatsApp (Delivery)',
    subtitle: 'Entrega rápida ou retirada no balcão',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20pedido%20para%20delivery.',
    icon: 'message',
  },
  {
    id: 'reservas',
    title: 'Reservar Mesa ou Eventos',
    subtitle: 'Jantares, aniversários e grupos',
    url: 'https://wa.me/258840000000?text=Ol%C3%A1!%20Quero%20reservar%20uma%20mesa.',
    icon: 'sparkles',
  },
  {
    id: 'mapa',
    title: 'Como Chegar (Google Maps)',
    subtitle: 'Estacionamento na porta e localização exata',
    url: 'https://maps.google.com',
    icon: 'mapPin',
  },
];

export const RESTAURANTE_SOCIALS: RestauranteSocialItem[] = [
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
];
