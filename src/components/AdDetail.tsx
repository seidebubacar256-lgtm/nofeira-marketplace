import { useMemo, useState } from 'react';
import {
  BadgeCheck, Flag as FlagIcon, Heart, MapPin, MessageCircle, Package, Pause, Phone,
  Share2, ShoppingBag, Star, Truck,
} from 'lucide-react';
import { formatCFA, type Ad, type Review } from '@/data';
import { ShareLinks } from '@/components/ShareButtons';

interface Props {
  ad: Ad;
  state: import('@/state').NoFeiraState;
  reviews: Review[];
  onBack: () => void;
  onChat: () => void;
  onBuyNow: () => void;
  onAddCart: (size?: string, color?: string) => void;
  onShare: (where: 'whatsapp' | 'facebook' | 'link') => void;
  onReport: () => void;
  onPayOrange: (number: string, amount: number) => void;
}

const COLOR_DOT: Record<string, string> = {
  Vermelho: '#e02020',
  Azul: '#1668dc',
  Preto: '#1f2937',
  Branco: '#f3f4f6',
};

export default function AdDetail({
  ad, state, reviews, onBack, onChat, onBuyNow, onAddCart, onShare, onReport, onPayOrange,
}: Props) {
  const images = useMemo(() => ad.images ?? [ad.image], [ad]);
  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState<string | undefined>(ad.sizes?.[0]);
  const [color, setColor] = useState<string | undefined>(ad.colors?.[0]);
  const [shareOpen, setShareOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const stock = ad.stock ?? 1;
  const outOfStock = stock === 0;
  const adReviews = reviews.filter((r) => r.adId === ad.id);

  // Número Orange Money da loja dona deste produto
  const sellerUser = state.users.find((u) => u.id === ad.sellerUserId);
  const sellerOrange = sellerUser?.orangeNumber;

  const payOrange = () => {
    if (!sellerOrange) {
      alert('Esta loja ainda não colocou o número Orange Money. Fala com o vendedor no chat.');
      return;
    }
    onPayOrange(sellerOrange, ad.price);
  };

  return (
    <div className="min-h-screen bg-white pb-48">
      <div className="relative aspect-square bg-gray-100">
        <img src={images[imgIdx]} alt={ad.name} className="h-full w-full object-cover" />
        {ad.video && imgIdx === images.length && (
          <video src={ad.video} controls className="absolute inset-0 h-full w-full object-cover" />
        )}
        <button onClick={onBack} className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md" aria-label="Voltar">‹</button>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            onClick={() => state.toggleFav(ad.id)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md"
            aria-label="Favorito"
          >
            <Heart size={17} className={state.favs.includes(ad.id) ? 'text-nfred' : 'text-gray-500'} fill={state.favs.includes(ad.id) ? 'currentColor' : 'none'} />
          </button>
          <button onClick={() => setShareOpen(!shareOpen)} className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md" aria-label="Partilhar">
            <Share2 size={16} className="text-gray-600" />
          </button>
        </div>
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button key={i} onClick={() => setImgIdx(i)} className={`h-1.5 rounded-full transition-all ${imgIdx === i ? 'w-5 bg-white' : 'w-1.5 bg-white/60'}`} aria-label={`Foto ${i + 1}`} />
            ))}
          </div>
        )}
        {ad.featured && (
          <span className="absolute left-3 top-14 flex items-center gap-1 rounded-full bg-nfyellow px-2.5 py-1 text-[11px] font-black text-nfblue-dark shadow">
            <Star size={11} fill="currentColor" /> DESTAQUE
          </span>
        )}
        {outOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rounded-full bg-nfred px-5 py-2 text-sm font-black text-white">Sem stock</span>
          </div>
        )}
      </div>

      {shareOpen && (
        <div className="border-b border-gray-100 bg-nfblue-light px-4 py-3">
          <p className="mb-2 text-center text-[11px] font-black text-gray-600">Partilhar este produto com o link de verdade:</p>
          <ShareLinks
            text={`Olha isto no NoFeira! ${ad.name} - ${ad.price} CFA em ${ad.bairro ?? ad.location}! Link: ${adLink}`}
            url={adLink}
          />
        </div>
      )}

      <div className="p-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-nfyellow-light px-2 py-0.5 text-xs font-bold text-nfyellow-dark">
            <Star size={11} fill="currentColor" /> {ad.condition}
          </span>
          {ad.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-nfblue-light px-2 py-0.5 text-xs font-bold text-nfblue">
              <BadgeCheck size={12} /> Verificado
            </span>
          )}
        </div>
        <h1 className="mt-2 text-lg font-extrabold leading-snug">{ad.name}</h1>
        <p className="mt-2 text-3xl font-black text-nfblue">{formatCFA(ad.price)}</p>
        <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={13} /> {ad.region} - {ad.bairro ?? ad.location}
        </p>
        <p className="mt-2 flex items-center gap-2 text-sm">
          <Package size={14} className="text-nfgreen" />
          <b className={outOfStock ? 'text-nfred' : 'text-nfgreen-dark'}>
            {outOfStock ? 'Sem stock' : `Em stock: ${stock}`}
          </b>
        </p>
        {ad.delivery && (
          <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
            <Truck size={14} className="text-nfblue" />
            {ad.delivery.free ? 'Entrega Grátis' : `Entrega ${formatCFA(ad.delivery.cost)}`}
          </p>
        )}

        {ad.sizes && ad.sizes.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-black uppercase tracking-wider text-gray-500">Tamanho</p>
            <div className="mt-2 flex gap-2">
              {ad.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`h-10 min-w-12 rounded-lg border-2 text-sm font-extrabold ${size === s ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {ad.colors && ad.colors.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-black uppercase tracking-wider text-gray-500">Cor: <span className="text-gray-800">{color}</span></p>
            <div className="mt-2 flex gap-2">
              {ad.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)}
                  className={`flex items-center gap-1.5 rounded-full border-2 py-1.5 pl-2 pr-3 text-xs font-bold ${color === c ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                  <span className="h-4 w-4 rounded-full border border-gray-300" style={{ backgroundColor: COLOR_DOT[c] ?? '#9ca3af' }} />
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center gap-3 rounded-xl bg-nfgreen-light p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-nfgreen text-sm font-black text-white">
            {ad.seller.charAt(1).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="flex items-center gap-1 text-sm font-bold text-nfgreen-dark">
              {ad.seller} {ad.verified && <BadgeCheck size={13} className="text-nfblue" />}
            </p>
            <p className="flex items-center gap-1 text-xs text-gray-600">
              <Star size={11} className="text-nfyellow" fill="currentColor" />
              {ad.rating ? `${ad.rating} · vendedor regular` : 'Vendedor novo'}
            </p>
          </div>
        </div>

        {ad.description && (
          <div className="mt-4">
            <h2 className="text-sm font-extrabold">Descrição</h2>
            <p className="mt-1 text-sm leading-relaxed text-gray-600">{ad.description}</p>
          </div>
        )}

        {adReviews.length > 0 && (
          <div className="mt-5">
            <h2 className="text-sm font-extrabold">Avaliações ({adReviews.length})</h2>
            <div className="mt-2 space-y-2">
              {adReviews.map((r) => (
                <div key={r.id} className="rounded-xl bg-gray-50 p-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} className={i < r.stars ? 'text-nfyellow' : 'text-gray-200'} fill="currentColor" />
                    ))}
                    <span className="ml-1 text-xs font-bold text-gray-600">{r.author}</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-600">{r.comment}</p>
                  {r.photo && <img src={r.photo} alt="" className="mt-2 h-16 w-16 rounded-lg object-cover" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {sellerOrange && (
          <div className="mt-4 rounded-xl bg-orange-50 p-3 text-center">
            <p className="text-[11px] font-bold text-gray-600">Paga com Orange Money para o número da loja:</p>
            <p className="mt-0.5 text-base font-black text-orange-600">{sellerOrange}</p>
          </div>
        )}

        <div className="mt-6 border-t border-gray-100 pt-3 text-center">
          <button onClick={() => setReportOpen(!reportOpen)} className="flex items-center gap-1 text-[11px] font-semibold text-gray-400">
            <FlagIcon size={11} /> Denunciar este anúncio
          </button>
          {reportOpen && (
            <div className="mt-2 rounded-xl bg-nfred-light p-3 text-left">
              <p className="text-xs font-bold text-nfred-dark">Porque queres denunciar?</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {['Artigo roubado', 'Burla / preço falso', 'Proibido pelas regras', 'Outro motivo'].map((m) => (
                  <button key={m} onClick={() => { setReportOpen(false); onReport(); }} className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-nfred-dark shadow-sm">
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Barra inferior fixa */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-lg space-y-2">
          <div className="flex gap-2">
            <button
              onClick={payOrange}
              disabled={outOfStock}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-orange-500 py-3 text-xs font-extrabold text-white disabled:opacity-40"
            >
              <Phone size={14} /> Pagar com Orange Money
            </button>
            <button onClick={onChat} className="flex items-center justify-center gap-1.5 rounded-full border-2 border-nfgreen px-4 py-3 text-xs font-extrabold text-nfgreen">
              <MessageCircle size={15} /> Chat
            </button>
          </div>
          <div className="flex gap-2">
            <button onClick={onBuyNow} disabled={outOfStock} className="flex-1 rounded-full bg-nfblue py-3 text-xs font-extrabold text-white disabled:opacity-40">
              Comprar
            </button>
            <button onClick={() => onAddCart(size, color)} disabled={outOfStock} className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-nfred py-3 text-xs font-extrabold text-white disabled:opacity-40">
              <ShoppingBag size={15} /> Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
