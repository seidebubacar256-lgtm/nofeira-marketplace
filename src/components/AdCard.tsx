import { useState } from 'react';
import { Heart, MapPin, Star } from 'lucide-react';
import { formatCFA, type Ad } from '@/data';

interface Props {
  ad: Ad;
  onClick: () => void;
  isFav: boolean;
  onFav: () => void;
  inCart: boolean;
  onAddCart: () => void;
}

export default function AdCard({ ad, onClick, isFav, onFav, inCart, onAddCart }: Props) {
  const [imgOk, setImgOk] = useState(true);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-transform active:scale-[0.98]">
      <button onClick={onClick} className="block w-full text-left">
        <div className="relative aspect-square bg-gray-100">
          {imgOk && (
            <img
              src={ad.image}
              alt={ad.name}
              className="h-full w-full object-cover"
              onError={() => setImgOk(false)}
              loading="lazy"
            />
          )}
          {!imgOk && (
            <div className="flex h-full w-full items-center justify-center text-3xl font-black text-gray-300">
              NoFeira
            </div>
          )}
          <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-nfgreen px-2 py-0.5 text-[10px] font-bold text-white shadow">
            <Star size={9} fill="white" /> {ad.condition}
          </span>
        </div>
        <div className="p-2">
          <p className="line-clamp-2 min-h-[2.4rem] text-xs font-semibold leading-snug text-gray-800">
            {ad.name}
          </p>
          <p className="mt-1 text-lg font-black leading-tight text-nfblue">
            {formatCFA(ad.price)}
          </p>
          <p className="mt-0.5 flex items-center gap-0.5 text-[11px] text-gray-500">
            <MapPin size={10} className="shrink-0" />
            <span className="truncate">{ad.location}</span>
          </p>
          <p className="mt-0.5 truncate text-[11px] font-semibold text-nfgreen">{ad.seller}</p>
        </div>
      </button>
      <div className="flex items-center justify-between px-2 pb-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFav();
          }}
          aria-label="Favorito"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 transition-colors active:scale-90"
        >
          <Heart
            size={15}
            className={isFav ? 'text-nfred' : 'text-gray-400'}
            fill={isFav ? 'currentColor' : 'none'}
          />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddCart();
          }}
          className={`rounded-full px-3 py-1.5 text-[11px] font-bold text-white transition-colors active:scale-95 ${
            inCart ? 'bg-nfgreen' : 'bg-nfblue'
          }`}
        >
          {inCart ? 'No carrinho ✓' : '+ Carrinho'}
        </button>
      </div>
    </div>
  );
}
