import { useState } from 'react';
import { ArrowLeft, Plus, Search, Star, Store as StoreIcon } from 'lucide-react';
import { ADS, STORES, type Ad } from '@/data';

interface Props {
  onBack: () => void;
  onOpenAd: (ad: Ad) => void;
}

export default function StoresScreen({ onBack, onOpenAd }: Props) {
  const [sel, setSel] = useState<string | null>(null);
  const store = STORES.find((s) => s.id === sel);

  if (store) {
    const ads = ADS.filter((a) => a.seller === store.seller);
    return (
      <div className="min-h-screen bg-gray-100 pb-24">
        <header className="sticky top-0 z-30 flex items-center gap-3 bg-white px-4 py-3 shadow-sm">
          <button onClick={() => setSel(null)} aria-label="Voltar" className="text-gray-600">
            <ArrowLeft size={22} />
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ backgroundColor: store.color }}>
            <StoreIcon size={20} />
          </div>
          <div>
            <p className="text-sm font-extrabold">{store.name}</p>
            <p className="text-xs text-gray-500">{store.region} · {store.adsCount} anúncios</p>
          </div>
        </header>
        <div className="mx-auto max-w-lg p-4">
          <p className="mb-3 text-xs font-bold text-gray-500">Anúncios da loja</p>
          {ads.length === 0 && <p className="text-sm text-gray-400">Sem anúncios por agora.</p>}
          <div className="space-y-2">
            {ads.map((ad) => (
              <button
                key={ad.id}
                onClick={() => onOpenAd(ad)}
                className="flex w-full items-center gap-3 rounded-xl bg-white p-2.5 text-left shadow-sm transition-transform active:scale-[0.98]"
              >
                <img src={ad.image} alt="" className="h-16 w-16 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{ad.name}</p>
                  <p className="text-base font-black text-nfblue">{ad.price.toLocaleString('pt-PT').replace(/,/g, '.')} CFA</p>
                  <p className="text-[11px] text-gray-500">{ad.location}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 bg-nfgreen px-4 pb-4 pt-5 shadow-md">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <h1 className="text-xl font-black text-white">Lojas</h1>
          <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5">
            <Search size={15} className="text-gray-400" />
            <span className="text-xs text-gray-400">Procurar loja</span>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-lg space-y-3 p-4">
        {STORES.map((s) => (
          <button
            key={s.id}
            onClick={() => setSel(s.id)}
            className="flex w-full items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-sm transition-transform active:scale-[0.98]"
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: s.color }}
            >
              <StoreIcon size={22} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 text-sm font-extrabold">
                {s.name} <Star size={12} className="text-nfyellow" fill="currentColor" />
              </p>
              <p className="text-xs text-gray-500">{s.seller} · {s.region}</p>
              <p className="text-[11px] font-semibold text-nfgreen">{s.adsCount} anúncios ativos</p>
            </div>
            <span className="text-gray-300">›</span>
          </button>
        ))}
        <button className="flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-nfgreen bg-nfgreen-light p-4 text-sm font-extrabold text-nfgreen-dark transition-transform active:scale-95">
          <Plus size={18} strokeWidth={3} /> Abre a tua loja grátis
        </button>
      </div>
    </div>
  );
}
