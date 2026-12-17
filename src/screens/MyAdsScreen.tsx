import { useState } from 'react';
import { ArrowLeft, Crown, Pause, Play, Star, Trash2, Pencil } from 'lucide-react';
import { formatCFA, type Ad } from '@/data';
import type { NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  onBack: () => void;
  onEdit: (ad: Ad) => void;
}

export default function MyAdsScreen({ state, onBack, onEdit }: Props) {
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const isOwner = state.isOwner;
  const [featMsg, setFeatMsg] = useState('');

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">Meus Anúncios ({state.myAds.filter((a) => !a.paused).length} ativos)</h1>
      </header>

      <div className="mx-auto max-w-lg space-y-3 p-4">
        {state.myAds.length === 0 && (
          <div className="mt-16 text-center">
            <p className="font-bold text-gray-500">Ainda não publicou anúncios ativos.</p>
            <p className="mt-1 text-sm text-gray-400">Clica em "+ Anunciar" para publicar o primeiro.</p>
          </div>
        )}

        {state.myAds.map((ad) => (
          <div key={ad.id} className={`overflow-hidden rounded-2xl bg-white shadow-sm ${ad.paused ? 'opacity-60' : ''} ${ad.featured ? 'border-2 border-nfyellow' : ''}`}>
            <div className="flex gap-3 p-3">
              <img src={ad.image} alt="" className="h-20 w-20 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{ad.name}</p>
                <p className="text-base font-black text-nfblue">{formatCFA(ad.price)}</p>
                <p className="text-[11px] text-gray-500">
                  {ad.region} - {ad.bairro} · Em stock: {ad.stock ?? 0} · Vendidos: {ad.sales ?? 0}
                </p>
                {ad.featured && <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-nfyellow px-2 py-0.5 text-[9px] font-black text-nfblue-dark"><Star size={9} fill="currentColor" /> EM DESTAQUE</span>}
                {ad.paused && <span className="mt-0.5 rounded-full bg-gray-200 px-2 py-0.5 text-[9px] font-black text-gray-500">PAUSADO</span>}
              </div>
            </div>
            <div className="flex border-t border-gray-100">
              <button onClick={() => onEdit(ad)} className="flex flex-1 items-center justify-center gap-1 py-2.5 text-[11px] font-extrabold text-nfblue">
                <Pencil size={13} /> Editar
              </button>
              <button
                onClick={() => state.updateAd(ad.id, { paused: !ad.paused })}
                className="flex flex-1 items-center justify-center gap-1 py-2.5 text-[11px] font-extrabold text-nfyellow-dark"
              >
                {ad.paused ? <Play size={13} /> : <Pause size={13} />} {ad.paused ? 'Ativar' : 'Pausar'}
              </button>
              {isOwner && (
                <button
                  onClick={() => {
                    const err = state.toggleFeatured(ad.id);
                    if (err) setFeatMsg(err);
                    else setFeatMsg('');
                  }}
                  className="flex flex-1 items-center justify-center gap-1 py-2.5 text-[11px] font-extrabold text-nfyellow-dark"
                >
                  <Star size={13} fill="currentColor" /> {ad.featured ? 'Tirar do Destaque' : 'Destaque'}
                </button>
              )}
              <button onClick={() => setConfirmDel(ad.id)} className="flex flex-1 items-center justify-center gap-1 py-2.5 text-[11px] font-extrabold text-nfred">
                <Trash2 size={13} /> Apagar
              </button>
            </div>
            {confirmDel === ad.id && (
              <div className="border-t border-gray-100 bg-nfred-light p-3 text-center">
                <p className="text-xs font-extrabold text-nfred-dark">Tens certeza?</p>
                <div className="mt-2 flex gap-2">
                  <button onClick={() => setConfirmDel(null)} className="flex-1 rounded-full border border-gray-300 bg-white py-2 text-xs font-bold text-gray-600">Não</button>
                  <button onClick={() => { state.deleteAd(ad.id); setConfirmDel(null); }} className="flex-1 rounded-full bg-nfred py-2 text-xs font-black text-white">Sim, apagar</button>
                </div>
              </div>
            )}
          </div>
        ))}

        {featMsg && (
          <div className="rounded-xl bg-nfred p-3 text-center text-xs font-bold text-white">{featMsg}</div>
        )}

        {isOwner && (
          <p className="flex items-center justify-center gap-1 text-center text-[11px] text-gray-400">
            <Crown size={12} className="text-nfyellow" fill="currentColor" /> Como dono, só tu vês o botão Destaque.
          </p>
        )}
      </div>
    </div>
  );
}
