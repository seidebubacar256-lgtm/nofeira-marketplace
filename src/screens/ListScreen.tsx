import { useMemo, useState } from 'react';
import { ArrowLeft, SlidersHorizontal, X } from 'lucide-react';
import { REGIONS, formatCFA, type Ad, type Condition } from '@/data';

interface Props {
  title: string;
  ads: Ad[];
  onBack: () => void;
  onOpenAd: (ad: Ad) => void;
}

export default function ListScreen({ title, ads, onBack, onOpenAd }: Props) {
  const [filters, setFilters] = useState<Condition | 'Todos'>('Todos');
  const [region, setRegion] = useState('Todos');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState<'recentes' | 'preco_asc' | 'preco_desc' | 'rating'>('recentes');
  const [panelOpen, setPanelOpen] = useState(false);

  const filtered = useMemo(() => {
    let r = ads.filter((a) => {
      if (filters !== 'Todos' && a.condition !== filters) return false;
      if (region !== 'Todos' && a.region !== region) return false;
      const p = a.price;
      if (minPrice && p < (parseInt(minPrice, 10) || 0)) return false;
      if (maxPrice && p > (parseInt(maxPrice, 10) || Infinity)) return false;
      return true;
    });
    if (sort === 'preco_asc') r = [...r].sort((a, b) => a.price - b.price);
    else if (sort === 'preco_desc') r = [...r].sort((a, b) => b.price - a.price);
    else if (sort === 'rating') r = [...r].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    else r = [...r].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
    return r;
  }, [ads, filters, region, minPrice, maxPrice, sort]);

  const clear = () => {
    setFilters('Todos');
    setRegion('Todos');
    setMinPrice('');
    setMaxPrice('');
    setSort('recentes');
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 bg-nfgreen px-4 py-3.5 shadow-md">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-black capitalize text-white">{title}</h1>
            <p className="text-[11px] text-white/80">{filtered.length} anúncio(s)</p>
          </div>
          <button
            onClick={() => setPanelOpen(!panelOpen)}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-black ${
              panelOpen ? 'bg-nfyellow text-nfblue-dark' : 'bg-white/20 text-white'
            }`}
          >
            <SlidersHorizontal size={13} /> Filtros
          </button>
        </div>
      </header>

      {panelOpen && (
        <div className="sticky top-[56px] z-20 border-b border-gray-200 bg-white p-4 shadow-sm">
          <div className="mx-auto max-w-lg space-y-3">
            <div>
              <p className="text-[11px] font-bold text-gray-500">Estado</p>
              <div className="mt-1 flex gap-1.5">
                {(['Todos', 'Novo', 'Usado'] as const).map((c) => (
                  <button key={c} onClick={() => setFilters(c)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                      filters === c ? 'bg-nfgreen text-white' : 'bg-gray-100 text-gray-600'
                    }`}>{c}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-500">Região</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {['Todos', ...REGIONS.map((r) => r.name)].map((r) => (
                  <button key={r} onClick={() => setRegion(r)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                      region === r ? 'bg-nfblue text-white' : 'bg-gray-100 text-gray-600'
                    }`}>{r}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-500">Preço (CFA)</p>
              <div className="mt-1 flex items-center gap-2">
                <input value={minPrice} onChange={(e) => setMinPrice(e.target.value.replace(/\D/g, ''))}
                  placeholder="Mín" inputMode="numeric"
                  className="w-24 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs outline-none focus:border-nfgreen" />
                <span className="text-xs text-gray-400">—</span>
                <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ''))}
                  placeholder="Máx" inputMode="numeric"
                  className="w-24 rounded-lg border border-gray-200 px-2.5 py-1.5 text-xs outline-none focus:border-nfgreen" />
              </div>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-500">Ordenar</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {([
                  ['recentes', 'Mais recentes'],
                  ['preco_asc', 'Preço: menor'],
                  ['preco_desc', 'Preço: maior'],
                  ['rating', 'Melhor avaliados'],
                ] as const).map(([v, l]) => (
                  <button key={v} onClick={() => setSort(v)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                      sort === v ? 'bg-nfyellow text-nfblue-dark' : 'bg-gray-100 text-gray-600'
                    }`}>{l}</button>
                ))}
              </div>
            </div>
            <button onClick={clear} className="flex items-center gap-1 text-xs font-bold text-nfred">
              <X size={13} /> Limpar filtros
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-lg p-4">
        {filtered.length === 0 ? (
          <div className="mt-20 text-center">
            <p className="font-bold text-gray-500">Nada encontrado</p>
            <p className="mt-1 text-sm text-gray-400">Tira alguns filtros ou volta em breve.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((ad) => (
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
                    {ad.location} · {ad.seller}
                    {(ad.stock ?? 1) === 0 && <b className="ml-1 text-nfred">· Sem stock</b>}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
