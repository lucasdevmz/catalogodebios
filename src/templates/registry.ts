import type { ComponentType } from 'react';
import { BarbeariaBio } from './barbearia/BarbeariaBio';
import { RestauranteBio } from './restaurante/RestauranteBio';
import { NutricionistaBio } from './nutricionista/NutricionistaBio';
import { EcommerceBio } from './ecommerce/EcommerceBio';
import { SomBio } from './som/SomBio';
import { ImobiliariaBio } from './imobiliaria/ImobiliariaBio';
import { AdvocaciaBio } from './advocacia/AdvocaciaBio';
import { PersonalBio } from './personal/PersonalBio';
import { FotografiaBio } from './fotografia/FotografiaBio';
import { ConfeitariaBio } from './confeitaria/ConfeitariaBio';
import { ServicosBio } from './servicos/ServicosBio';
import { OdontologiaBio } from './odontologia/OdontologiaBio';
import { BelezaBio } from './beleza/BelezaBio';
import { ViagensBio } from './viagens/ViagensBio';
import {BusinessBio} from './bussiness/BusinessBio';
import { ProdutorBio } from './produtores/ProdutorBio';
import { CatalogoBio} from './catalogo/CatalogoBio';
import { AutomotivoBio } from './automotivo/AutomotivoBio';
import { CatalogoDiretoBio } from './catalogo-direto/CatalogoDiretoBio';
import CatalogoSelecaoBio from './catalogo-selecao/CatalogoSelecaoBio';
import CatalogoVariacoesBio from './catalogo-variacoes/CatalogoVariacoesBio';
import { SalesPage } from './salesPage/SalesPage';

export interface BioTemplateMeta {
  slug: string;
  name: string;
  niche: string;
  styleTag: string;
  description: string;
  Component: ComponentType;
}

export const BIO_TEMPLATES: BioTemplateMeta[] = [
  {
    slug: 'barbearia',
    name: 'Navalha & Estilo',
    niche: 'Barbearia',
    styleTag: 'Dark & Dourado',
    description: 'Foco em agendamento rápido, tabela de serviços e localização.',
    Component: BarbeariaBio,
  },
  {
    slug: 'restaurante',
    name: 'Casa Brasa',
    niche: 'Restaurante & Delivery',
    styleTag: 'Terracota & Quente',
    description: 'Destaque para cardápio digital, pedidos no WhatsApp e reservas.',
    Component: RestauranteBio,
  },
  {
    slug: 'nutricionista',
    name: 'Dra. Helena Machel',
    niche: 'Nutricionista',
    styleTag: 'Clean & Verde Sálvia',
    description: 'Agendamento de consultas, pré-consulta e materiais educativos.',
    Component: NutricionistaBio,
  },
  {
    slug: 'ecommerce',
    name: 'Norte Store',
    niche: 'E-commerce / Loja',
    styleTag: 'Editorial Clean',
    description: 'Vitrine para nova coleção, promoções, rastreio e trocas.',
    Component: EcommerceBio,
  },
  {
    slug: 'som',
    name: 'Pulse Sound & Beats',
    niche: 'Som, DJ & Eventos',
    styleTag: 'Dark & Roxo Elétrico',
    description: 'Booking/orçamento, último set, pacotes de som e presskit.',
    Component: SomBio,
  },
  {
    slug: 'imobiliaria',
    name: 'Horizonte Imóveis',
    niche: 'Imobiliária',
    styleTag: 'Grafite & Esmeralda',
    description: 'Catálogo de imóveis, contato com corretor e captação de proprietários.',
    Component: ImobiliariaBio,
  },
  {
    slug: 'advocacia',
    name: 'Cumbana & Associados',
    niche: 'Advocacia',
    styleTag: 'Azul Marinho & Ouro',
    description: 'Agendamento jurídico, áreas de atuação e triagem inicial.',
    Component: AdvocaciaBio,
  },
  {
    slug: 'personal',
    name: 'Coach Tiago Mendes',
    niche: 'Personal Trainer',
    styleTag: 'Carbono & Lime',
    description: 'Aplicação para consultoria, planos de treino e resultados.',
    Component: PersonalBio,
  },
  {
    slug: 'fotografia',
    name: 'Lente & Frame',
    niche: 'Fotografia & Vídeo',
    styleTag: 'Galeria Dark & Ciano',
    description: 'Orçamento, portfólio de fotos, showreel e pacotes.',
    Component: FotografiaBio,
  },
  {
    slug: 'confeitaria',
    name: 'Doce Atelier',
    niche: 'Confeitaria & Eventos',
    styleTag: 'Rosé & Creme',
    description: 'Orçamento de encomendas, catálogo de bolos e kits festa.',
    Component: ConfeitariaBio,
  },
  {
    slug: 'servicos',
    name: 'Rápido Técnico',
    niche: 'Serviços Técnicos',
    styleTag: 'Ardósia & Azul',
    description: 'Orçamento rápido, serviços, zonas atendidas e garantia.',
    Component: ServicosBio,
  },
  {
    slug: 'odontologia',
    name: 'Clínica Sorriso Vivo',
    niche: 'Odontologia',
    styleTag: 'Clean & Turquesa',
    description: 'Avaliação odontológica, tratamentos, convênios e mapa.',
    Component: OdontologiaBio,
  },
  {
    slug: 'beleza',
    name: 'Bella Studio',
    niche: 'Lash, Nails & Beauty',
    styleTag: 'Champagne & Rosé',
    description: 'Agendamento, catálogo de estilos, cuidados e regras de sinal.',
    Component: BelezaBio,
  },
  {
    slug: 'viagens',
    name: 'Rota Sol & Mar',
    niche: 'Viagens & Turismo',
    styleTag: 'Oceano & Turquesa',
    description: 'Cotação personalizada, pacotes, transfers e condições.',
    Component: ViagensBio,
  },
{
    slug: 'estetica',
    name: 'Estética & Bem-Estar',
    niche: 'Estética & Bem-Estar',
    styleTag: 'Estética & bem-estar',
    description:
      'Página focada em agendamento de procedimentos, catálogo de estética e bem-estar, cuidados pós-atendimento e contato rápido no WhatsApp.',
    Component: BusinessBio,
  },
  {
    slug: 'produtores-e-afiliados',
    name: 'Produtores & Afiliados',
    niche: 'Negócios digitais & infoprodutos',
    styleTag: 'Marketing digital',
    description:
      'Página de conversão com oferta principal em destaque, cursos ou produtos recomendados, conteúdos gratuitos e canais oficiais.',
    Component: ProdutorBio,
  },
  {
    slug: 'catalogo',
    name: 'Vitrine & Catálogo',
    niche: 'Produtos & Vendas',
    styleTag: 'Dark & Âmbar',
    description:
      'Catálogo interativo com filtro por categoria, pedido direto no WhatsApp com mensagem pronta e link para catálogo completo.',
    Component: CatalogoBio,
  },
  {
    slug: 'automotivo',
    name: 'Garagem & Torque',
    niche: 'Auto Center & Estética Automotiva',
    styleTag: 'Dark & Vermelho',
    description:
      'Agendamento de revisão e orçamento, serviços mecânicos, estética automotiva, frotas e mapa da oficina.',
    Component: AutomotivoBio,
  },
  {
    slug: 'catalogo-direto',
    name: 'Loja Direta',
    niche: 'Catálogo na Bio',
    styleTag: 'Dark & Rosa',
    description:
      'Catálogo com foto, preço, busca e filtro por categoria direto no link da bio, com botão de pedido pronto no WhatsApp.',
    Component: CatalogoDiretoBio,
  },
  {
    slug: 'catalogo-selecao',
    name: 'Seleção & Lista',
    niche: 'Catálogo com Seleção Múltipla',
    styleTag: 'Dark & Esmeralda',
    description:
      'Permite marcar vários itens por grupo, calcular estimativa e enviar a lista completa no WhatsApp em um clique.',
    Component: CatalogoSelecaoBio,
  },
  {
    slug: 'catalogo-variacoes',
    name: 'Grade & Opções',
    niche: 'Catálogo com Variação Rápida',
    styleTag: 'Dark & Roxo',
    description:
      'Grade visual em 2 colunas onde o cliente escolhe tamanho, cor ou opção e envia o pedido detalhado no WhatsApp.',
    Component: CatalogoVariacoesBio,
  },
  {
    slug: 'paginda-de-vendas',
    name: 'Página de vendas',
    niche: 'Produtos & Vendas',
    styleTag: 'Dark',
    description: 'Página de venda de produtos online',
    Component: SalesPage
  }
];
