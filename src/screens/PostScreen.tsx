import { useRef, useState } from 'react';
import {
  AlertTriangle, ArrowLeft, Camera, CheckCircle2, ImagePlus, MapPin, Megaphone,
  Navigation, ShieldAlert, Video as VideoIcon, X, XCircle,
} from 'lucide-react';
import { CATEGORIES, FOUNDER, REGIONS, REGIONS_FULL, RULES, formatCFA, type Ad, type Condition } from '@/data';

interface Props {
  state: import('@/state').NoFeiraState;
  editingAd?: Ad | null;
  onBack: () => void;
  onNeedLogin: () => void;
  onPublished: (data: Partial<Ad> & { name: string; price: number }, paid: boolean) => void;
  onOpenOrangePay: (number: string, amount: number, onPaid?: () => void) => void;
}

const SIZE_OPTIONS = ['P', 'M', 'G', 'XL'];
const COLOR_OPTIONS = ['Vermelho', 'Azul', 'Preto', 'Branco'];

export default function PostScreen({ state, editingAd, onBack, onNeedLogin, onPublished, onOpenOrangePay }: Props) {
  const account = state.account;
  const isEdit = !!editingAd;
  const [step, setStep] = useState<1 | 2>(1);
  const [agreed, setAgreed] = useState(isEdit);

  const [photos, setPhotos] = useState<string[]>(editingAd?.images ?? (editingAd ? [editingAd.image] : []));
  const [video, setVideo] = useState<string | undefined>(editingAd?.video);
  const [title, setTitle] = useState(editingAd?.name ?? '');
  const [price, setPrice] = useState(editingAd ? String(editingAd.price) : '');
  const [category, setCategory] = useState(editingAd?.category ?? 'comida');
  const [condition, setCondition] = useState<Condition>(editingAd?.condition ?? 'Novo');
  const [description, setDescription] = useState(editingAd?.description ?? '');
  const [region, setRegion] = useState(editingAd?.region ?? account?.region ?? 'Bissau');
  const [bairro, setBairro] = useState(editingAd?.bairro ?? account?.bairro ?? '');
  const [stock, setStock] = useState(String(editingAd?.stock ?? 19));
  const [sizes, setSizes] = useState<string[]>(editingAd?.sizes ?? []);
  const [colors, setColors] = useState<string[]>(editingAd?.colors ?? []);
  const [deliveryFree, setDeliveryFree] = useState(editingAd?.delivery?.free ?? true);
  const [deliveryCost, setDeliveryCost] = useState(String(editingAd?.delivery?.cost ?? 2000));
  const [showBlocked, setShowBlocked] = useState(false);
  const photoRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);

  const priceNum = parseInt(price.replace(/\D/g, ''), 10) || 0;
  const noOrange = !!account?.isStore && !account?.orangeNumber?.trim();
  const blocked = state.myStoreBlocked;
  const canSubmit = title.trim().length >= 4 && priceNum > 0 && photos.length > 0 && !noOrange && !blocked;

  const readMedia = (f: File, cb: (url: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => cb(reader.result as string);
    reader.readAsDataURL(f);
  };

  const pickPhoto = (f: File | undefined) => {
    if (!f) return;
    readMedia(f, (url) => setPhotos((p) => (p.length >= 5 ? p : [...p, url])));
  };

  const pickVideo = (f: File | undefined) => {
    if (!f) return;
    readMedia(f, (url) => setVideo(url));
  };

  const orangeAsk = () => {
    if (noOrange) {
      alert('Coloca o teu número Orange Money para receberes vendas (no Painel da Loja).');
      return;
    }
    if (blocked) {
      setShowBlocked(true);
      return;
    }
    setStep(2);
  };

  const submit = () => {
    if (!account) { onNeedLogin(); return; }
    if (isEdit && editingAd) {
      onPublished({
        ...editingAd,
        name: title.trim(), price: priceNum, category, condition, description: description.trim(),
        region, bairro, images: photos, image: photos[0], video,
        stock: parseInt(stock, 10) || 0, sizes, colors,
        delivery: { free: deliveryFree, cost: deliveryFree ? 0 : parseInt(deliveryCost.replace(/\D/g, ''), 10) || 0 },
      }, false);
      return;
    }
    onPublished({
      name: title.trim(), price: priceNum, category, condition, description: description.trim(),
      region, bairro, images: photos, image: photos[0], video,
      stock: parseInt(stock, 10) || 0, sizes, colors,
      delivery: { free: deliveryFree, cost: deliveryFree ? 0 : parseInt(deliveryCost.replace(/\D/g, ''), 10) || 0 },
    }, false);
  };

  const toggle = (list: string[], set: (v: string[]) => void, item: string) => {
    set(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={step === 1 ? onBack : () => setStep(1)} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">{isEdit ? 'Editar anúncio' : step === 1 ? 'Regras' : 'Criar anúncio'}</h1>
        {!isEdit && (
          <span className="ml-auto rounded-full bg-nfyellow px-2.5 py-0.5 text-[11px] font-black text-nfblue-dark">
            {step === 1 ? '1/2' : '2/2'}
          </span>
        )}
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        {/* Bloqueio de loja: 5 vendas grátis acabaram */}
        {showBlocked && blocked && (
          <div className="rounded-2xl border-2 border-nfyellow bg-nfyellow-light p-4 text-center">
            <XCircle size={32} className="mx-auto text-nfyellow-dark" />
            <p className="mt-2 text-sm font-black text-gray-800">Pagaste as 5 vendas grátis. Paga 500 CFA para continuar a vender este mês.</p>
            <button
              onClick={() => onOpenOrangePay(state.ownerOrange, FOUNDER.publishFee, () => state.paySubscription())}
              className="mt-3 w-full rounded-full bg-orange-500 py-3 text-sm font-extrabold text-white"
            >
              Pagar 500 CFA — Orange Money
            </button>
            <p className="mt-1.5 text-[10px] text-gray-500">Número do dono: {state.ownerOrange} · após pagar clica "Já Paguei" no Painel da Loja</p>
            <button onClick={() => setShowBlocked(false)} className="mt-2 text-xs font-bold text-gray-500 underline">Fechar</button>
          </div>
        )}

        {step === 1 && !isEdit && (
          <>
            <div className="rounded-2xl border-2 border-nfred/30 bg-nfred-light p-4">
              <p className="flex items-center gap-2 text-sm font-black text-nfred-dark">
                <ShieldAlert size={18} /> Regras do NoFeira
              </p>
              <ul className="mt-3 space-y-2">
                {RULES.map((r, i) => (
                  <li key={i} className="flex gap-2 text-xs leading-relaxed text-gray-700">
                    <AlertTriangle size={13} className="mt-0.5 shrink-0 text-nfred" /> {r}
                  </li>
                ))}
              </ul>
            </div>
            <label className="flex items-center gap-2.5 rounded-2xl bg-white p-4 shadow-sm">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="h-5 w-5 accent-nfgreen" />
              <span className="text-sm font-extrabold">Eu concordo com as regras</span>
            </label>
            <button disabled={!agreed} onClick={() => setStep(2)} className="w-full rounded-full bg-nfgreen py-4 text-base font-extrabold text-white shadow disabled:opacity-40">
              Continuar para o anúncio
            </button>
          </>
        )}

        {(step === 2 || isEdit) && (
          <>
            {noOrange && (
              <div className="rounded-2xl bg-nfred p-3 text-sm font-bold text-white">
                Coloca o teu número Orange Money para receberes vendas (Painel da Loja).
              </div>
            )}

            {/* Fotos e vídeo de verdade */}
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs font-bold text-gray-500">Fotos (máx 5) e vídeo (máx 1) *</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {photos.map((p, i) => (
                  <div key={i} className="relative">
                    <img src={p} alt={`Foto ${i + 1}`} className="h-20 w-20 rounded-xl object-cover" />
                    <button onClick={() => setPhotos(photos.filter((_, j) => j !== i))} className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-nfred text-white" aria-label="Apagar foto">
                      <X size={13} />
                    </button>
                  </div>
                ))}
                {photos.length < 5 && (
                  <button onClick={() => photoRef.current?.click()} className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-nfgreen bg-nfgreen-light text-nfgreen-dark">
                    <ImagePlus size={20} />
                    <span className="text-[9px] font-black">+ Foto</span>
                  </button>
                )}
                {video ? (
                  <div className="relative">
                    <video src={video} className="h-20 w-20 rounded-xl object-cover" muted />
                    <button onClick={() => setVideo(undefined)} className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-nfred text-white" aria-label="Apagar vídeo">
                      <X size={13} />
                    </button>
                  </div>
                ) : (
                  <button onClick={() => videoRef.current?.click()} className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-nfblue bg-nfblue-light text-nfblue">
                    <VideoIcon size={20} />
                    <span className="text-[9px] font-black">+ Vídeo</span>
                  </button>
                )}
              </div>
              <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} />
              <input ref={videoRef} type="file" accept="video/*" className="hidden" onChange={(e) => pickVideo(e.target.files?.[0])} />
              {photos.length === 0 && <p className="mt-2 text-xs font-bold text-nfred">Adiciona pelo menos 1 foto</p>}
            </div>

            <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
              <div>
                <label className="text-xs font-bold text-gray-500">Título *</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex: Arroz adbente 25 kg" className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-nfgreen" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Preço (CFA) *</label>
                <input value={price} onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))} placeholder="15000" inputMode="numeric" className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm font-black text-nfblue outline-none focus:border-nfgreen" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Categoria *</label>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button key={c.id} onClick={() => setCategory(c.id)}
                      className={`rounded-full px-3 py-2 text-[11px] font-bold ${category === c.id ? 'bg-nfgreen text-white' : 'bg-gray-100 text-gray-600'}`}>
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Estado</label>
                <div className="mt-1 flex gap-2">
                  {(['Novo', 'Usado'] as Condition[]).map((c) => (
                    <button key={c} onClick={() => setCondition(c)}
                      className={`flex-1 rounded-xl border-2 py-2.5 text-xs font-extrabold ${condition === c ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Descrição</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Diz o estado, a garantia..." className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfgreen" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Localização do produto (já vem da tua conta)</label>
                <div className="mt-1 flex gap-2">
                  <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-1/2 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-nfgreen">
                    {REGIONS_FULL.map((r) => <option key={r}>{r}</option>)}
                  </select>
                  <div className="flex w-1/2 items-center gap-1.5 rounded-xl border border-gray-200 px-3">
                    <MapPin size={14} className="shrink-0 text-gray-400" />
                    <input value={bairro} onChange={(e) => setBairro(e.target.value)} placeholder="Bairro" className="w-full py-3 text-sm outline-none" />
                  </div>
                </div>
                {account?.lat != null && (
                  <button
                    onClick={() => { setRegion(account.region); setBairro(account.bairro); }}
                    className="mt-1.5 flex items-center gap-1 text-[11px] font-bold text-nfblue"
                  >
                    <Navigation size={11} /> Usar a minha localização GPS ({account.bairro})
                  </button>
                )}
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Em stock (ex: 19)</label>
                <input value={stock} onChange={(e) => setStock(e.target.value.replace(/\D/g, ''))} placeholder="19" inputMode="numeric" className="mt-1 w-32 rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-nfgreen" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Tamanhos (opcional)</label>
                <div className="mt-1 flex gap-2">
                  {SIZE_OPTIONS.map((s) => (
                    <button key={s} onClick={() => toggle(sizes, setSizes, s)}
                      className={`h-9 min-w-10 rounded-lg border-2 text-xs font-extrabold ${sizes.includes(s) ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Cores (opcional)</label>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {COLOR_OPTIONS.map((c) => (
                    <button key={c} onClick={() => toggle(colors, setColors, c)}
                      className={`rounded-full border-2 px-3 py-1.5 text-[11px] font-bold ${colors.includes(c) ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500">Entrega</label>
                <div className="mt-1 flex gap-2">
                  <button onClick={() => setDeliveryFree(true)} className={`flex-1 rounded-xl border-2 py-2.5 text-xs font-extrabold ${deliveryFree ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                    Entrega Grátis
                  </button>
                  <button onClick={() => setDeliveryFree(false)} className={`flex-1 rounded-xl border-2 py-2.5 text-xs font-extrabold ${!deliveryFree ? 'border-nfblue bg-nfblue-light text-nfblue-dark' : 'border-gray-200 text-gray-500'}`}>
                    Entrega Paga
                  </button>
                </div>
                {!deliveryFree && (
                  <input value={deliveryCost} onChange={(e) => setDeliveryCost(e.target.value.replace(/\D/g, ''))} placeholder="2000" inputMode="numeric" className="mt-2 w-32 rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfblue" />
                )}
              </div>
            </div>

            <button
              disabled={!canSubmit}
              onClick={orangeAsk}
              className="w-full rounded-full bg-nfred py-4 text-base font-extrabold text-white shadow-md shadow-nfred/30 disabled:opacity-40"
            >
              {isEdit ? 'Guardar alterações' : 'Publicar agora (grátis)'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
