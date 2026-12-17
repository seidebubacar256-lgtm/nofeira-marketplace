import {
  Armchair,
  Baby,
  Blocks,
  Dumbbell,
  Home,
  Shirt,
  Smartphone,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export type Condition = 'Novo' | 'Usado';

export interface Ad {
  id: string;
  name: string;
  price: number;
  location: string;
  region: string;
  seller: string;
  sellerName?: string;
  condition: Condition;
  image: string;
  images?: string[];
  category: string;
  description?: string;
  date?: string;
  stock?: number;
  sizes?: string[];
  colors?: string[];
  delivery?: { free: boolean; cost: number };
  rating?: number;
  verified?: boolean;
  pending?: boolean;
  paused?: boolean;
  featured?: boolean;
  sales?: number;
  video?: string;
  bairro?: string;
  sellerUserId?: string;
  ownerGmail?: string;
  lat?: number;
  lng?: number;
}

export interface Store {
  id: string;
  name: string;
  seller: string;
  region: string;
  adsCount: number;
  color: string;
}

export interface Msg {
  from: 'me' | 'them';
  text?: string;
  photo?: string;
  audioSec?: number;
  at?: string;
}

export interface Thread {
  id: string;
  seller: string;
  messages: Msg[];
}

export interface CartItem {
  adId: string;
  qty: number;
  size?: string;
  color?: string;
  savedForLater?: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryCost: number;
  discount: number;
  payment: 'orange' | 'cash';
  statusIndex: number;
  createdAt: string;
  protected: boolean;
  returnReason?: string;
  rated?: boolean;
}

export const ORDER_STEPS = ['Pagou', 'Preparou', 'Saiu de Bandim', 'A caminho', 'Entregue'];

export interface Review {
  id: string;
  adId: string;
  stars: number;
  comment: string;
  photo?: string;
  author: string;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
}

export interface Notification {
  id: string;
  icon: 'sale' | 'msg' | 'security';
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export const CATEGORIES: Category[] = [
  { id: 'comida', name: 'Comida', icon: UtensilsCrossed, color: '#0e9f4f', bg: '#e7f8ee' },
  { id: 'pano', name: 'Pano', icon: Shirt, color: '#d99e00', bg: '#fff7dd' },
  { id: 'telemoveis', name: 'Telemóveis', icon: Smartphone, color: '#1668dc', bg: '#e8f1fd' },
  { id: 'casa', name: 'Casa', icon: Home, color: '#e02020', bg: '#fdecec' },
  { id: 'bebe', name: 'Bebé', icon: Baby, color: '#0e9f4f', bg: '#e7f8ee' },
  { id: 'criancas', name: 'Crianças', icon: Blocks, color: '#d99e00', bg: '#fff7dd' },
  { id: 'moveis', name: 'Móveis', icon: Armchair, color: '#1668dc', bg: '#e8f1fd' },
  { id: 'desporto', name: 'Desporto', icon: Dumbbell, color: '#e02020', bg: '#fdecec' },
];

export const REGIONS: { name: string; count: number }[] = [
  { name: 'Bissau', count: 58 },
  { name: 'Bandim', count: 34 },
  { name: 'Bafatá', count: 21 },
  { name: 'Gabú', count: 17 },
  { name: 'Cacheu', count: 12 },
  { name: 'Oio', count: 9 },
  { name: 'Biombo', count: 7 },
  { name: 'Bolama', count: 4 },
  { name: 'Quinara', count: 3 },
];

export const RULES = [
  'PROIBIDO vender armas, munições ou qualquer objeto perigoso.',
  'PROIBIDO vender drogas, bebidas caseiras sem registo ou tabaco ilegal.',
  'PROIBIDO vender artigos roubados ou de origem desconhecida.',
  'PROIBIDO burlas, anúncios falsos ou enganar compradores.',
  'PROIBIDO pornografia ou conteúdo adulto.',
  'PROIBIDO vender medicamentos falsos ou sem licença.',
  'PROIBIDO vender animais proibidos por lei.',
];

export const FOUNDER = {
  name: 'Bubacar Seide',
  handle: '@bubacar',
  region: 'Bissau',
  publishFee: 500,
  orange: '95 123 456',
  mtn: '66 123 456',
};

export const IMG = {
  fones: 'https://images.pexels.com/photos/15840650/pexels-photo-15840650.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  fones2: 'https://images.pexels.com/photos/3394648/pexels-photo-3394648.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  arroz: 'https://images.pexels.com/photos/36930125/pexels-photo-36930125.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  peixe: 'https://images.pexels.com/photos/14879230/pexels-photo-14879230.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pano: 'https://images.pexels.com/photos/29201679/pexels-photo-29201679.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  tecno: 'https://images.pexels.com/photos/18311092/pexels-photo-18311092.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sandalias: 'https://images.pexels.com/photos/8801123/pexels-photo-8801123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  cadeira: 'https://images.pexels.com/photos/11112742/pexels-photo-11112742.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bola: 'https://images.pexels.com/photos/11644798/pexels-photo-11644798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  micro: 'https://images.pexels.com/photos/16927363/pexels-photo-16927363.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  vestido: 'https://images.pexels.com/photos/5914118/pexels-photo-5914118.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sapatilhas: 'https://images.pexels.com/photos/19869760/pexels-photo-19869760.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  lenco: 'https://images.pexels.com/photos/38528495/pexels-photo-38528495.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  sapatos: 'https://images.pexels.com/photos/37305529/pexels-photo-37305529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const ADS: Ad[] = [
  {
    id: 'a1',
    name: 'Arroz adbente 25 kg, colheita nova',
    price: 15000,
    location: 'Bissau, Bandim • 6/12',
    region: 'Bandim',
    seller: '@dona_fatima',
    condition: 'Novo',
    category: 'comida',
    image: IMG.arroz,
    images: [IMG.arroz, IMG.peixe],
    description: 'Arroz de qualidade, saquos fechados de 25 kg. Entrego em Bissau cidade.',
    date: '6/12',
    stock: 19,
    delivery: { free: true, cost: 0 },
    rating: 4.8,
    verified: true,
  },
  {
    id: 'a2',
    name: 'Peixe seco grandes, do dia',
    price: 5000,
    location: 'Bissau, Bandim • 6/12',
    region: 'Bandim',
    seller: '@pescador_omar',
    condition: 'Novo',
    category: 'comida',
    image: IMG.peixe,
    description: 'Peixe seco bem passado, sem sal a mais. Preço por bandija.',
    date: '6/12',
    stock: 8,
    delivery: { free: false, cost: 2000 },
    rating: 4.5,
  },
  {
    id: 'a3',
    name: 'Auscultador bluetooth, bateria 8h',
    price: 3500,
    location: 'Bissau, Centro • 5/12',
    region: 'Bissau',
    seller: '@tecnica_gb',
    condition: 'Novo',
    category: 'telemoveis',
    image: IMG.fones,
    images: [IMG.fones, IMG.fones2],
    description: 'Som limpo, liga a qualquer telemóvel. Caixa com cabo de carregar.',
    date: '5/12',
    stock: 19,
    colors: ['Preto', 'Branco'],
    delivery: { free: true, cost: 0 },
    rating: 4.9,
    verified: true,
  },
  {
    id: 'a4',
    name: 'Pano africano, 6 jardas',
    price: 12000,
    location: 'Bafatá, Mercado • 4/12',
    region: 'Bafatá',
    seller: '@teixa_panos',
    condition: 'Novo',
    category: 'pano',
    image: IMG.pano,
    description: 'Tecido forte, não desbota. Vários desenhos disponíveis.',
    date: '4/12',
    stock: 12,
    delivery: { free: false, cost: 1500 },
    rating: 4.6,
  },
  {
    id: 'a5',
    name: 'Tecno Spark 10, 128 GB, selado',
    price: 65000,
    location: 'Bissau, Bandim • 3/12',
    region: 'Bandim',
    seller: '@loja_sulaiman',
    condition: 'Novo',
    category: 'telemoveis',
    image: IMG.tecno,
    description: 'Novo na caixa, com garantia de 3 meses da loja.',
    date: '3/12',
    stock: 5,
    colors: ['Preto', 'Azul'],
    delivery: { free: false, cost: 2500 },
    rating: 4.7,
    verified: true,
  },
  {
    id: 'a6',
    name: 'Sandálias de bebé, tamanho 20-24',
    price: 2500,
    location: 'Cacheu, Centro • 2/12',
    region: 'Cacheu',
    seller: '@bebe_mama',
    condition: 'Novo',
    category: 'bebe',
    image: IMG.sandalias,
    description: 'Macias e confortáveis, várias cores.',
    date: '2/12',
    stock: 15,
    delivery: { free: true, cost: 0 },
    rating: 4.4,
  },
  {
    id: 'a7',
    name: 'Cadeira de madeira antiga, resistente',
    price: 18000,
    location: 'Bissau, Bandim • 1/12',
    region: 'Bandim',
    seller: '@moveis_mario',
    condition: 'Usado',
    category: 'moveis',
    image: IMG.cadeira,
    description: 'Madeira maciça, sem beetles. Boa para sala ou varanda.',
    date: '1/12',
    stock: 3,
    delivery: { free: false, cost: 3000 },
    rating: 4.2,
  },
  {
    id: 'a8',
    name: 'Bola de futebol tamanho 5',
    price: 7500,
    location: 'Gabú, Bairro Novo • 30/11',
    region: 'Gabú',
    seller: '@desporto_gabu',
    condition: 'Novo',
    category: 'desporto',
    image: IMG.bola,
    description: 'Bola costurada à mão, aguenta os campos nossos.',
    date: '30/11',
    stock: 10,
    delivery: { free: true, cost: 0 },
    rating: 4.3,
  },
  {
    id: 'a9',
    name: 'Micro-ondas 20 L, semi-novo',
    price: 30000,
    location: 'Bissau, Centro • 29/11',
    region: 'Bissau',
    seller: '@casaeletro',
    condition: 'Usado',
    category: 'casa',
    image: IMG.micro,
    description: 'Funciona 100%, pouco uso. Testamos na tua frente.',
    date: '29/11',
    stock: 2,
    delivery: { free: false, cost: 3500 },
    rating: 4.0,
  },
  {
    id: 'a10',
    name: 'Vestido de criança, 2-4 anos',
    price: 3000,
    location: 'Bafatá, Mercado • 28/11',
    region: 'Bafatá',
    seller: '@crianca_moda',
    condition: 'Novo',
    category: 'criancas',
    image: IMG.vestido,
    description: 'Tecido leve para o calor, bonito para festa.',
    date: '28/11',
    stock: 20,
    sizes: ['P', 'M', 'G'],
    colors: ['Vermelho', 'Azul', 'Branco'],
    delivery: { free: true, cost: 0 },
    rating: 4.6,
  },
  {
    id: 'a11',
    name: 'Sapatilhas desportivas, tamanho 40',
    price: 8000,
    location: 'Cacheu, Centro • 27/11',
    region: 'Cacheu',
    seller: '@sapatilhas_bi',
    condition: 'Usado',
    category: 'desporto',
    image: IMG.sapatilhas,
    description: 'Originais, pouca utilização. Só vendo porque não servem.',
    date: '27/11',
    stock: 0,
    delivery: { free: true, cost: 0 },
    rating: 3.9,
  },
  {
    id: 'a12',
    name: 'Lenço e pano cabeça, conjunto',
    price: 4500,
    location: 'Bissau, Bandim • 26/11',
    region: 'Bandim',
    seller: '@teixa_panos',
    condition: 'Novo',
    category: 'pano',
    image: IMG.lenco,
    description: 'Conjunto completo para festa ou casamento.',
    date: '26/11',
    stock: 7,
    colors: ['Vermelho', 'Preto'],
    delivery: { free: true, cost: 0 },
    rating: 4.8,
  },
  {
    id: 'a13',
    name: 'Camisa de festa masculina, nova',
    price: 6000,
    location: 'Bissau, Centro • 7/12',
    region: 'Bissau',
    seller: '@moda_bissau',
    condition: 'Novo',
    category: 'pano',
    image: IMG.sapatos,
    description: 'Camisa elegante para festas e casamentos.',
    date: '7/12',
    stock: 11,
    sizes: ['P', 'M', 'G', 'XL'],
    colors: ['Branco', 'Preto', 'Azul'],
    delivery: { free: true, cost: 0 },
    rating: 4.5,
  },
  {
    id: 'a14',
    name: 'Colar dourado e brincos, conjunto',
    price: 9000,
    location: 'Bissau, Bandim • 7/12',
    region: 'Bandim',
    seller: '@beleza_gb',
    condition: 'Novo',
    category: 'pano',
    image: IMG.lenco,
    description: 'Conjunto de bijuteria dourada, não enferruja.',
    date: '7/12',
    stock: 6,
    delivery: { free: true, cost: 0 },
    rating: 4.7,
  },
  {
    id: 'a15',
    name: 'Carregador rápido USB-C, 25W',
    price: 4000,
    location: 'Bissau, Centro • 8/12',
    region: 'Bissau',
    seller: '@tecnica_gb',
    condition: 'Novo',
    category: 'telemoveis',
    image: IMG.fones2,
    description: 'Carrega qualquer telemóvel em menos de 1 hora.',
    date: '8/12',
    stock: 25,
    delivery: { free: true, cost: 0 },
    rating: 4.4,
  },
  {
    id: 'a16',
    name: 'TLM Telemóvel Samsung A15, usado limpo',
    price: 48000,
    location: 'Bissau, Bandim • 8/12',
    region: 'Bandim',
    seller: '@loja_sulaiman',
    condition: 'Usado',
    category: 'telemoveis',
    image: IMG.tecno,
    description: 'Bateria boa, sem riscos. Com capinha e película.',
    date: '8/12',
    stock: 4,
    delivery: { free: false, cost: 2000 },
    rating: 4.1,
  },
];

export const FEATURED_ID = 'a3';

export const STORES: Store[] = [
  { id: 's1', name: 'Loja Sulaiman Tech', seller: '@loja_sulaiman', region: 'Bissau', adsCount: 24, color: '#1668dc' },
  { id: 's2', name: 'Teixa Panos', seller: '@teixa_panos', region: 'Bafatá', adsCount: 12, color: '#d99e00' },
  { id: 's3', name: 'Dona Fátima Comida', seller: '@dona_fatima', region: 'Bandim', adsCount: 8, color: '#0e9f4f' },
  { id: 's4', name: 'Móveis Mário', seller: '@moveis_mario', region: 'Bandim', adsCount: 15, color: '#e02020' },
  { id: 's5', name: 'Bebé & Mãe', seller: '@bebe_mama', region: 'Cacheu', adsCount: 6, color: '#0e9f4f' },
  { id: 's6', name: 'Desporto Gabú', seller: '@desporto_gabu', region: 'Gabú', adsCount: 9, color: '#e02020' },
];

export const STEPS = [
  { n: 1, title: 'Tira boas fotos', text: 'Luz do dia e fundo limpo. Os compradores confiam mais.' },
  { n: 2, title: 'Põe o preço em CFA', text: 'Preço justo vende rápido. Diz também se aceitas negociar.' },
  { n: 3, title: 'Responde rápido pelo chat', text: 'Quem responde em minutos, vende primeiro.' },
  { n: 4, title: 'Fecha com Orange Money', text: 'Recebe o dinheiro no telemóvel antes de entregar.' },
];

export const INITIAL_THREADS: Thread[] = [
  {
    id: 't1',
    seller: '@loja_sulaiman',
    messages: [
      { from: 'them', text: 'Bom dia! O Tecno Spark 10 ainda está disponível.' },
      { from: 'me', text: 'Bom dia. Aceita 60.000?' },
      { from: 'them', text: 'Posso deixar por 62.000 com capinha de presente.' },
    ],
  },
  {
    id: 't2',
    seller: '@dona_fatima',
    messages: [{ from: 'them', text: 'O arroz está fresquinho, acabou de chegar da armazém.' }],
  },
  {
    id: 't3',
    seller: '@teixa_panos',
    messages: [{ from: 'them', text: 'Temos pano novo, queres ver fotos?' }],
  },
];

export const INITIAL_REVIEWS: Review[] = [
  { id: 'r1', adId: 'a1', stars: 5, comment: 'Arroz de qualidade, chegou rápido. Recomendo!', author: 'Nina' },
  { id: 'r2', adId: 'a1', stars: 4, comment: 'Bom produto, mas a entrega atrasou um dia.', author: 'Ivan' },
  { id: 'r3', adId: 'a3', stars: 5, comment: 'Som muito bom, vale cada franco.', author: 'Dudu', photo: IMG.fones2 },
  { id: 'r4', adId: 'a5', stars: 5, comment: 'Telemóvel original, vendedor sério.', author: 'Fatú' },
];

export const INITIAL_COUPONS: Coupon[] = [
  { code: 'VERAO10', type: 'percent', value: 10 },
  { code: 'NATAL500', type: 'fixed', value: 500 },
];

export function formatCFA(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' CFA';
}

export function couponDiscount(code: string, subtotal: number, coupons: Coupon[]): number {
  const c = coupons.find((x) => x.code.toUpperCase() === code.trim().toUpperCase());
  if (!c) return 0;
  return c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : Math.min(c.value, subtotal);
}

/* ===== VERSÃO FINAL: contas reais, GPS, Orange Money, línguas, termos ===== */

export const GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@(gmail\.com|googlemail\.com)$/;

export const REGIONS_FULL = ['Bissau', 'Bafatá', 'Gabú', 'Cacheu', 'Oio', 'Biombo', 'Quinara', 'Tombali', 'Bolama'];

export interface UserAccount {
  id: string;
  name: string;
  gmail: string;
  phone: string;
  passHash: string;
  isStore: boolean;
  storeName?: string;
  photo?: string;
  region: string;
  bairro: string;
  lat?: number;
  lng?: number;
  orangeNumber?: string;
  salesCount: number;
  paidUntil?: string;
  joinedAt: string;
  blocked: boolean;
}

export interface AppSettings {
  notifsOn: boolean;
  lang: 'pt' | 'crioulo';
  hidePhone: boolean;
  hideAddress: boolean;
  hideBirthday: boolean;
  numberVisibility: 'compradores' | 'ninguem';
}

export interface GeoPos {
  lat: number;
  lng: number;
}

export function hashPass(p: string): string {
  let h = 0;
  for (let i = 0; i < p.length; i++) {
    h = (h << 5) - h + p.charCodeAt(i);
    h |= 0;
  }
  return `h${Math.abs(h)}`;
}

export function distanceKm(a: GeoPos | null | undefined, b: GeoPos | null | undefined): number | null {
  if (!a || !b) return null;
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(s)) * 10) / 10;
}

const REGION_CENTER: Record<string, GeoPos> = {
  Bissau: { lat: 11.86, lng: -15.6 },
  Bafatá: { lat: 12.33, lng: -14.93 },
  Gabú: { lat: 14.22, lng: -14.22 },
  Cacheu: { lat: 12.27, lng: -16.17 },
  Oio: { lat: 12.6, lng: -15.0 },
  Biombo: { lat: 11.9, lng: -15.73 },
  Quinara: { lat: 11.8, lng: -15.15 },
  Tombali: { lat: 11.4, lng: -15.3 },
  Bolama: { lat: 11.57, lng: -15.53 },
};

export function posOf(region: string, lat?: number, lng?: number): GeoPos {
  if (lat != null && lng != null) return { lat, lng };
  return REGION_CENTER[region] ?? REGION_CENTER['Bissau'];
}

export function orangeUssd(number: string, amount: number): string {
  const clean = number.replace(/\D/g, '');
  return `*144*1*1*${clean}*${amount}%23`;
}

export const LANG: Record<'pt' | 'crioulo', Record<string, string>> = {
  pt: {
    search: 'O que procuras?',
    home: 'Início',
    stores: 'Lojas',
    post: 'Anunciar',
    msgs: 'Mensagens',
    account: 'Conta',
    featured: 'EM DESTAQUE',
    cats: 'Principais categorias',
    recommended: 'Anúncios recomendados',
    news: 'NOVIDADES',
    nearMe: 'Perto de mim',
    byRegion: 'Por região',
    howWorks: 'Como funciona',
    postFree: 'Anunciar grátis',
    cart: 'Carrinho',
    favs: 'Favoritos',
    settings: 'Definições',
    about: 'Sobre Nós',
    more: 'Carregar mais',
    empty: 'Nenhum produto encontrado com esse nome. Tenta outra palavra',
    stock: 'Em stock',
    noStock: 'Sem stock',
    addCart: 'Adicionar ao Carrinho',
    buy: 'Comprar',
    chat: 'Conversar',
    total: 'Total',
    confirmOrder: 'Confirmar Encomenda',
  },
  crioulo: {
    search: 'Ki bu kumpra?',
    home: 'Kasa',
    stores: 'Lojas',
    post: 'Pon na benda',
    msgs: 'Mensagen',
    account: 'Konta',
    featured: 'NA KARA',
    cats: 'Kategoria prinsipal',
    recommended: 'Anunsu rekomendado',
    news: 'NOBEDADI',
    nearMe: 'Pertu di mi',
    byRegion: 'Pa region',
    howWorks: 'Kuma ki funsiona',
    postFree: 'Pon anunsu ixo xinti',
    cart: 'Kaxa',
    favs: 'Favoritu',
    settings: 'Konfigurason',
    about: 'Sobri nos',
    more: 'Trai mas',
    empty: 'Ninkum produtu enkontrado ku es nomi. Algodam otro palavra',
    stock: 'Ten na stoki',
    noStock: 'Ka ten na stoki',
    addCart: 'Meti na Kaxa',
    buy: 'Kumpra',
    chat: 'Kumersa',
    total: 'Total',
    confirmOrder: 'Kumpra firmadu',
  },
};

export const FAQ_ITEMS: { q: string; a: string }[] = [
  { q: 'Como vender?', a: 'Clica em "+ Anunciar", tira boas fotos, põe o preço em CFA e publica. As primeiras 5 vendas são grátis!' },
  { q: 'Como comprar?', a: 'Escolhe o produto, clica em "Pagar com Orange Money" ou combina a entrega no chat.' },
  { q: 'Como receber dinheiro?', a: 'O dinheiro vai para o teu número Orange Money que colocaste no perfil da loja. O NoFeira guarda até confirmares que recebeste.' },
  { q: 'Como pagar os 500 CFA?', a: 'Depois das 5 vendas grátis, clica em "Pagar 500 CFA" no Painel da Loja. O Orange Money abre com o número do dono e o valor preenchidos. Vales o mês todo.' },
  { q: 'Como colocar a minha localização?', a: 'Na criação de conta ou em Definições, usa "Usar minha localização GPS" ou escreve o teu bairro, ex: Bandim.' },
  { q: 'É seguro comprar aqui?', a: 'Sim! O dinheiro fica guardado no NoFeira até confirmares que recebeste o produto. Se der problema, pede devolução em 7 dias.' },
];

export const TERMS_USE: { t: string; d: string }[] = [
  { t: '1. O que é o NoFeira', d: 'NoFeira é a feira digital da Guiné-Bissau. Qualquer pessoa pode comprar e vender em CFA, com pagamento Orange Money e entrega combinada no chat.' },
  { t: '2. Conta', d: 'Precisas de um Gmail verdadeiro e um número de telefone. Uma pessoa só pode ter uma conta. Se burlares, a conta é bloqueada para sempre.' },
  { t: '3. Vendas grátis e assinatura', d: 'Cada loja tem 5 vendas grátis. Depois disso, paga 500 CFA por mês para continuar a vender. Pagou 1 vez, vende o mês todo.' },
  { t: '4. Pagamento e proteção', d: 'O dinheiro fica guardado no NoFeira até o comprador carregar em "Recebi". Se não receber em 7 dias, pode pedir reembolso.' },
  { t: '5. Devoluções', d: 'O comprador pode pedir devolução em 7 dias se o produto veio estragado, veio errado ou não chegou. O dono do NoFeira resolve o caso.' },
  { t: '6. Proibido', d: 'Armas, drogas, artigos roubados, burlas, pornografia, medicamentos falsos e animais proibidos. Se publicar, o anúncio é apagado e a conta bloqueada.' },
  { t: '7. Respeito', d: 'Trata todos com respeito. Ofensas, ameaças ou spam levam ao bloqueio da conta.' },
];

export const TERMS_PRIVACY: { t: string; d: string }[] = [
  { t: '1. O que guardamos', d: 'Guardamos o teu nome, Gmail, telefone, região, bairro, foto e os teus anúncios. Tudo fica no teu telemóvel e na nossa base de dados segura.' },
  { t: '2. O que nunca mostramos', d: 'O teu Gmail só tu vês. A morada completa e a data de nascimento ficam escondidas de outros utilizadores, sempre.' },
  { t: '3. Quem vê o teu número', d: 'Podes escolher: só quem comprou de ti, ou ninguém. Muda em Privacidade quando quiseres.' },
  { t: '4. Apagar dados', d: 'Podes apagar os teus dados ou a conta inteira em Privacidade. É para sempre, sem voltar atrás.' },
  { t: '5. Segurança', d: 'A palavra-passe é encriptada. Nunca pedimos a tua palavra-passe por chat ou telefone.' },
];
