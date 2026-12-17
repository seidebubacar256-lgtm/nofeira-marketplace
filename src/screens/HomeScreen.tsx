import { useState } from 'react';
import { Bell, Heart, MapPin, Navigation, Plus, Search, ShoppingCart, Star } from 'lucide-react';
import { CATEGORIES, FEATURED_ID, LANG, REGIONS, formatCFA, distanceKm, posOf, type Ad } from '@/data';
import { STEPS } from '@/data';
import AdCard from '@/components/AdCard';
import Flag from '@/components/Flag';
import Footer from '@/components/Footer';
import ShareButton, { APP_LINK, APP_SHARE_TEXT } from '@/components/ShareButtons';
import { Share2 } from 'lucide-react';
import type { NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  onOpenAd: (ad: Ad) => void;
  onSearch: (q: string) => void;
  onRegion: (r: string) => void;
  onCategory: (id: string) => void;
  onPost: () => void;
  onOpenCart: () => void;
  onOpenFavs: () => void;
  onOpenNotifs: () => void;
  onAbout: () => void;
}

export default function HomeScreen({
  state, onOpenAd, onSearch, onRegion, onCategory, onPost, onOpenCart, onOpenFavs, onOpenNotifs, onAbout,
}: Props) {
  const t = LANG[state.settings.lang];
  const featuredOld = state.visibleAds.find((a) => a.id === FEATURED_ID) ?? state.visibleAds[0];
  const [tab, setTab] = useState<'moda' | 'eletr'>('moda');
  const [newsCount, setNewsCount] = useState(4);
  const [regionFilter, setRegionFilter] = useState<string | null>(null);
  const [nearMe, setNearMe] = useState<{ lat: number; lng: number } | null>(null);
  const [nearMsg, setNearMsg] = useState('');

  const listFor = (ads: Ad[]) => {
    let r = regionFilter ? ads.filter((a) => a.region === regionFilter) : ads;
    if (nearMe) {
      r = [...r].sort(
        (a, b) =>
          distanceKm(nearMe, posOf(a.region, a.lat, a.lng))! - distanceKm(nearMe, posOf(b.region, b.lat, b.lng))!
      );
    }
    return r;
  };

  const useGpsNear = () => {
    if (!navigator.geolocation) { setNearMsg('O telemóvel não suporta GPS.'); return; }
    setNearMsg('A procurar...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setNearMe({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setNearMsg('A mostrar primeiro os mais perto de ti!');
      },
      () => setNearMsg('Não deu. Ativa o GPS e tenta outra vez.'),
      { timeout: 10000 }
    );
  };

  const newsAds = state.visibleAds.filter((a) =>
    tab === 'moda'
      ? ['pano', 'criancas', 'bebe'].includes(a.category)
      : ['telemoveis', 'casa', 'desporto'].includes(a.category)
  );

  const mainAds = listFor(state.visibleAds).slice(0, 10);
  const featured = state.featuredAds;

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-nfgreen px-4 pb-3 pt-4 shadow-md">
        <div className="mx-auto max-w-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-nfyellow">
                <span className="text-sm font-black text-nfgreen-dark">N</span>
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                No<span className="text-nfyellow">Feira</span>
              </span>
              <Flag className="h-4 w-6 text-base" />
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => { state.markNotifsRead(); onOpenNotifs(); }} className="relative text-white" aria-label="Notificações">
                <Bell size={22} />
                {state.notifCount > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-nfred px-1 text-[10px] font-black text-white">
                    {state.notifCount}
                  </span>
                )}
              </button>
              <button onClick={onOpenFavs} className="relative text-white" aria-label="Favoritos">
                <Heart size={22} />
                {state.favs.length > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-nfred px-1 text-[10px] font-black text-white">
                    {state.favs.length}
                  </span>
                )}
              </button>
              <button onClick={onOpenCart} className="relative text-white" aria-label="Carrinho">
                <ShoppingCart size={22} />
                {state.cart.filter((c) => !c.savedForLater).length > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-nfred px-1 text-[10px] font-black text-white">
                    {state.cart.filter((c) => !c.savedForLater).length}
                  </span>
                )}
              </button>
            </div>
          </div>
          <button onClick={() => onSearch('')} className="mt-3 flex w-full items-center gap-2 rounded-full bg-white px-4 py-3 text-left text-sm text-gray-400 shadow">
            <Search size={17} className="text-gray-400" />
            {t.search}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4">
        {/* Filtros: região + perto de mim */}
        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={useGpsNear}
            className={`flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-xs font-extrabold shadow-sm ${
              nearMe ? 'bg-nfblue text-white' : 'bg-white text-nfblue'
            }`}
          >
            <Navigation size={13} /> {t.nearMe}
          </button>
          <button
            onClick={() => setRegionFilter(null)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold shadow-sm ${!regionFilter ? 'bg-nfgreen text-white' : 'bg-white text-gray-600'}`}
          >
            {t.byRegion}: todos
          </button>
          {REGIONS.map((r) => (
            <button
              key={r.name}
              onClick={() => setRegionFilter(r.name)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold shadow-sm ${regionFilter === r.name ? 'bg-nfgreen text-white' : 'bg-white text-gray-600'}`}
            >
              <MapPin size={11} className="mr-0.5 inline text-nfred" /> {r.name} · {r.count}
            </button>
          ))}
        </div>
        {nearMsg && <p className="mt-1 text-[11px] font-bold text-nfblue">{nearMsg}</p>}

        {/* DESTAQUES do dono */}
        {featured.length > 0 && (
          <section className="mt-4">
            <h2 className="flex items-center gap-1.5 text-base font-black">
              <Star size={17} className="text-nfyellow" fill="currentColor" /> DESTAQUES
            </h2>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {featured.map((ad) => (
                <div key={ad.id} className="rounded-xl border-2 border-nfyellow shadow-md" style={{ boxShadow: '0 0 0 2px #ffc200' }}>
                  <AdCard
                    ad={ad}
                    onClick={() => onOpenAd(ad)}
                    isFav={state.favs.includes(ad.id)}
                    onFav={() => state.toggleFav(ad.id)}
                    inCart={false}
                    onAddCart={() => state.addToCart(ad.id)}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Banner destaque */}
        {featuredOld && (
          <button
            onClick={() => onOpenAd(featuredOld)}
            className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-nfblue to-nfblue-dark p-3 text-left shadow-md transition-transform active:scale-[0.98]"
          >
            <img src={featuredOld.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <span className="rounded bg-nfyellow px-1.5 py-0.5 text-[10px] font-black text-nfblue-dark">{t.featured}</span>
              <p className="mt-1 truncate text-sm font-bold text-white">{featuredOld.name}</p>
              <p className="text-base font-black text-white">
                {formatCFA(featuredOld.price)} <span className="text-xs font-semibold opacity-90">· Ver anúncio</span>
              </p>
            </div>
            <Flag className="h-5 w-8 text-lg" />
          </button>
        )}

        <button
          onClick={onPost}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-nfred py-4 text-base font-extrabold text-white shadow-md shadow-nfred/30 transition-transform active:scale-95"
        >
          <Plus size={20} strokeWidth={3} /> {t.postFree}
        </button>

        {/* Partilhar o app — abre o menu do telemóvel de verdade */}
        <ShareButton
          text={APP_SHARE_TEXT}
          url={APP_LINK}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-nfblue py-4 text-base font-extrabold text-white shadow-md shadow-nfblue/30 transition-transform active:scale-95"
        >
          <Share2 size={20} /> Partilhar NoFeira
        </ShareButton>

        {/* Categorias */}
        <section className="mt-6">
          <h2 className="text-base font-extrabold">{t.cats}</h2>
          <div className="mt-3 grid grid-cols-4 gap-y-4">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              return (
                <button key={c.id} onClick={() => onCategory(c.id)} className="flex flex-col items-center gap-1.5 transition-transform active:scale-90">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full shadow-sm" style={{ backgroundColor: c.bg }}>
                    <Icon size={24} style={{ color: c.color }} />
                  </span>
                  <span className="text-[11px] font-semibold text-gray-700">{c.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Recomendados */}
        <section className="mt-6">
          <h2 className="text-base font-extrabold">{t.recommended}</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {mainAds.map((ad) => (
              <AdCard
                key={ad.id}
                ad={ad}
                onClick={() => onOpenAd(ad)}
                isFav={state.favs.includes(ad.id)}
                onFav={() => state.toggleFav(ad.id)}
                inCart={false}
                onAddCart={() => state.addToCart(ad.id)}
              />
            ))}
          </div>
        </section>

        {/* Novidades */}
        <section className="mt-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold">
            {t.news}
            <span className="rounded-full bg-nfyellow px-2 py-0.5 text-[10px] font-black text-nfblue-dark">
              {tab === 'moda' ? 'Moda e beleza' : 'Eletrónicos e telemóveis'}
            </span>
          </h2>
          <div className="mt-2 flex gap-2">
            {(['moda', 'eletr'] as const).map((v) => (
              <button key={v} onClick={() => { setTab(v); setNewsCount(4); }}
                className={`rounded-full px-3 py-1.5 text-xs font-bold ${tab === v ? 'bg-nfgreen text-white' : 'bg-white text-gray-600 shadow-sm'}`}>
                {v === 'moda' ? 'Moda e beleza' : 'Eletrónicos'}
              </button>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {newsAds.slice(0, newsCount).map((ad) => (
              <AdCard
                key={ad.id}
                ad={ad}
                onClick={() => onOpenAd(ad)}
                isFav={state.favs.includes(ad.id)}
                onFav={() => state.toggleFav(ad.id)}
                inCart={false}
                onAddCart={() => state.addToCart(ad.id)}
              />
            ))}
          </div>
          {newsCount < newsAds.length && (
            <button onClick={() => setNewsCount((n) => n + 4)} className="mt-3 w-full rounded-full border-2 border-nfgreen py-3 text-sm font-extrabold text-nfgreen">
              {t.more}
            </button>
          )}
        </section>

        {/* Como funciona */}
        <section className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
          <h2 className="text-sm font-black uppercase tracking-wider text-gray-500">{t.howWorks}</h2>
          <div className="mt-4 space-y-4">
            {STEPS.map((s) => (
              <div key={s.n} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-nfyellow text-sm font-black text-nfblue-dark">{s.n}</span>
                <div>
                  <p className="text-sm font-extrabold">{s.title}</p>
                  <p className="text-xs leading-relaxed text-gray-500">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <button onClick={onPost} className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-full bg-nfred py-4 text-base font-extrabold text-white shadow-md shadow-nfred/30 transition-transform active:scale-95">
          <Plus size={20} strokeWidth={3} /> {t.postFree}
        </button>
      </main>

      <div className="px-4">
        <button onClick={onAbout} className="mx-auto mt-3 block text-xs font-bold text-nfblue underline">
          {t.about} — quem criou o NoFeira
        </button>
      </div>
      <Footer onInstall={() => alert('Para instalar: abre o menu do navegador e escolhe "Adicionar ao ecrã principal".')} />
    </div>
  );
}
