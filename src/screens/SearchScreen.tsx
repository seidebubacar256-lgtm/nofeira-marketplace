import { useMemo, useState } from 'react';
import { ArrowLeft, Navigation, Search, X } from 'lucide-react';
import { CATEGORIES, REGIONS, distanceKm, formatCFA, posOf, type Ad } from '@/data';
import type { NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  initialQuery?: string;
  onBack: () => void;
  onOpenAd: (ad: Ad) => void;
}

export default function SearchScreen({ state, initialQuery = '', onBack, onOpenAd }: Props) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState('Todos');
  const [region, setRegion] = useState('Todos');
  const [sort, setSort] = useState<'recentes' | 'barato' | 'caro' | 'perto'>('recentes');
  const [gps, setGps] = useState<{ lat: number; lng: number } | null>(null);

  const query = q.trim().toLowerCase();

  const results = useMemo(() => {
    let r = state.visibleAds;
    if (query) {
      r = r.filter(
        (a) =>
          a.name.toLowerCase().includes(query) ||
          (a.description ?? '').toLowerCase().includes(query) ||
          a.category.toLowerCase().includes(query) ||
          a.region.toLowerCase().includes(query)
      );
    }
    if (cat !== 'Todos') r = r.filter((a) => a.category === cat);
    if (region !== 'Todos') r = r.filter((a) => a.region === region);
    if (sort === 'barato') r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === 'caro') r = [...r].sort((a, b) => b.price - a.price);
    else if (sort === 'perto' && gps)
      r = [...r].sort((a, b) => distanceKm(gps, posOf(a.region, a.lat, a.lng))! - distanceKm(gps, posOf(b.region, b.lat, b.lng))!);
    else r = [...r].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
    return r;
  }, [state.visibleAds, query, cat, region, sort, gps]);

  const useGps = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => { setGps({ lat: pos.coords.latitude, lng: pos.coords.longitude }); setSort('perto'); },
      () => alert('Não deu para pegar a localização.'),
      { timeout: 10000 }
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 bg-white px-4 py-3 shadow-sm">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <button onClick={onBack} aria-label="Voltar" className="text-gray-600">
            <ArrowLeft size={22} />
          </button>
          <div className="flex flex-1 items-center gap-2 rounded-full border-2 border-nfgreen bg-gray-50 px-3.5 py-2.5">
            <Search size={16} className="text-nfgreen" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="O que procuras? Ex: Arroz, Auscultador..."
              className="w-full bg-transparent text-sm outline-none"
              autoFocus
            />
            {q && (
              <button onClick={() => setQ('')} aria-label="Limpar">
                <X size={15} className="text-gray-400" />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-lg p-4">
        {/* Ordenar + filtros */}
        <div className="flex flex-wrap gap-1.5">
          {([
            ['recentes', 'Mais recentes'],
            ['barato', 'Mais barato'],
            ['caro', 'Mais caro'],
          ] as const).map(([v, l]) => (
            <button key={v} onClick={() => setSort(v)}
              className={`rounded-full px-3 py-2 text-[11px] font-bold ${sort === v && v !== 'perto' ? 'bg-nfyellow text-nfblue-dark' : 'bg-white text-gray-600 shadow-sm'}`}>
              {l}
            </button>
          ))}
          <button onClick={useGps}
            className={`flex items-center gap-1 rounded-full px-3 py-2 text-[11px] font-bold ${sort === 'perto' ? 'bg-nfyellow text-nfblue-dark' : 'bg-white text-gray-600 shadow-sm'}`}>
            <Navigation size={11} /> Mais perto
          </button>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button onClick={() => setCat('Todos')} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${cat === 'Todos' ? 'bg-nfgreen text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
            Todas categorias
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${cat === c.id ? 'bg-nfgreen text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button onClick={() => setRegion('Todos')} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${region === 'Todos' ? 'bg-nfblue text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
            Todas regiões
          </button>
          {REGIONS.map((r) => (
            <button key={r.name} onClick={() => setRegion(r.name)} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${region === r.name ? 'bg-nfblue text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
              {r.name}
            </button>
          ))}
        </div>

        {/* Resultados */}
        <p className="mb-3 mt-4 text-xs font-bold text-gray-500">{results.length} produto(s) encontrado(s)</p>
        {results.length === 0 ? (
          <div className="mt-16 text-center">
            <Search size={48} className="mx-auto text-gray-300" />
            <p className="mt-4 font-bold text-gray-500">Nenhum produto encontrado com esse nome. Tenta outra palavra</p>
          </div>
        ) : (
          <div className="space-y-2">
            {results.map((ad) => {
              const d = gps ? distanceKm(gps, posOf(ad.region, ad.lat, ad.lng)) : null;
              return (
                <button
                  key={ad.id}
                  onClick={() => onOpenAd(ad)}
                  className="flex w-full items-center gap-3 rounded-xl bg-white p-2.5 text-left shadow-sm transition-transform active:scale-[0.98]"
                >
                  <img src={ad.image} alt="" className="h-16 w-16 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{ad.name}</p>
                    <p className="text-base font-black text-nfblue">{formatCFA(ad.price)}</p>
                    <p className="truncate text-[11px] text-gray-500">
                      {ad.seller} · {ad.region} - {ad.bairro ?? ad.location}
                      {d != null && <b className="text-nfblue"> · {d} km de ti</b>}
                      {(ad.stock ?? 1) === 0 && <b className="text-nfred"> · Sem stock</b>}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
