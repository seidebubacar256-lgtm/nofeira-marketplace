import { useRef, useState } from 'react';
import { Camera, CheckCircle2, Globe, Bell, Trash2, User } from 'lucide-react';
import { REGIONS_FULL, type GeoPos } from '@/data';
import type { NoFeiraState } from '@/state';

export default function SettingsScreen({ state, onBack }: { state: NoFeiraState; onBack: () => void }) {
  const { account } = state;
  const [name, setName] = useState(account?.name ?? '');
  const [phone, setPhone] = useState(account?.phone ?? '');
  const [pass, setPass] = useState('');
  const [region, setRegion] = useState(account?.region ?? 'Bissau');
  const [bairro, setBairro] = useState(account?.bairro ?? '');
  const [gps, setGps] = useState<GeoPos | null>(account?.lat != null ? { lat: account.lat!, lng: account.lng! } : null);
  const [gpsMsg, setGpsMsg] = useState('');
  const [saved, setSaved] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!account) {
    return (
      <div className="min-h-screen bg-gray-100 pb-24">
        <header className="flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
          <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
          <h1 className="text-lg font-black text-white">Definições</h1>
        </header>
        <div className="mx-auto max-w-lg p-6 text-center">
          <User size={44} className="mx-auto text-gray-300" />
          <p className="mt-3 font-bold text-gray-500">Entra na conta para mudar as definições.</p>
        </div>
      </div>
    );
  }

  const pickPhoto = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => state.updateAccount({ photo: reader.result as string });
    reader.readAsDataURL(f);
  };

  const useGps = () => {
    if (!navigator.geolocation) { setGpsMsg('O telemóvel não suporta GPS.'); return; }
    setGpsMsg('A procurar...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setGps(p);
        setGpsMsg('Localização guardada!');
      },
      () => setGpsMsg('Não deu. Ativa o GPS e tenta outra vez.'),
      { timeout: 10000 }
    );
  };

  const saveAll = () => {
    const patch: Parameters<typeof state.updateAccount>[0] = { name: name.trim() || account.name, phone: phone.trim() || account.phone, region, bairro: bairro.trim() || account.bairro };
    if (gps) { patch.lat = gps.lat; patch.lng = gps.lng; }
    state.updateAccount(patch);
    if (pass) {
      if (pass.length < 6) { alert('A palavra-passe precisa de 6 caracteres ou mais'); return; }
      state.updateAccount({ passHash: state.signupHashFor(pass) });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">Definições</h1>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        {/* Foto real da câmara/galeria */}
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gray-100 text-gray-400">
              {account.photo ? <img src={account.photo} alt="" className="h-full w-full object-cover" /> : <User size={28} />}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-nfyellow text-nfblue-dark shadow"
              aria-label="Mudar foto"
            >
              <Camera size={14} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} />
          </div>
          <div>
            <p className="text-sm font-black">{account.name}</p>
            <p className="text-xs text-gray-500">{account.gmail}</p>
            <p className="mt-0.5 text-[10px] font-bold text-nfblue">O teu Gmail só tu vês — nunca é mostrado a outros.</p>
          </div>
        </div>

        {/* Dados pessoais */}
        <div className="space-y-3 rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm font-black">Mudar os meus dados</p>
          <div>
            <label className="text-xs font-bold text-gray-500">Nome</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfgreen" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500">Telefone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d +]/g, ''))} inputMode="tel" className="mt-1 w-full rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfgreen" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500">Nova palavra-passe (deixa vazio para manter)</label>
            <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="Mínimo 6 caracteres" className="mt-1 w-full rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfgreen" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500">Região</label>
            <select value={region} onChange={(e) => setRegion(e.target.value)} className="mt-1 w-full rounded-xl border-2 border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-nfgreen">
              {REGIONS_FULL.map((r) => <option key={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500">Bairro</label>
            <input value={bairro} onChange={(e) => setBairro(e.target.value)} placeholder="Ex: Bandim" className="mt-1 w-full rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfgreen" />
          </div>
          <button onClick={useGps} className="w-full rounded-full border-2 border-nfblue py-2.5 text-xs font-extrabold text-nfblue">
            Usar minha localização GPS
          </button>
          {gpsMsg && <p className="text-center text-[11px] font-bold text-nfblue">{gpsMsg}</p>}
          {saved && <p className="flex items-center justify-center gap-1 text-xs font-bold text-nfgreen"><CheckCircle2 size={13} /> Guardado!</p>}
          <button onClick={saveAll} className="w-full rounded-full bg-nfgreen py-3 text-sm font-extrabold text-white">
            Guardar alterações
          </button>
        </div>

        {/* Língua */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-black"><Globe size={16} className="text-nfblue" /> Língua do app</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(['pt', 'crioulo'] as const).map((l) => (
              <button
                key={l}
                onClick={() => state.updateSettings({ lang: l })}
                className={`rounded-xl border-2 py-3 text-sm font-extrabold ${state.settings.lang === l ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}
              >
                {l === 'pt' ? 'Português' : 'Crioulo'}
              </button>
            ))}
          </div>
        </div>

        {/* Notificações ON/OFF */}
        <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-black"><Bell size={16} className="text-nfyellow-dark" /> Notificações</p>
          <button
            onClick={() => state.updateSettings({ notifsOn: !state.settings.notifsOn })}
            className={`relative h-7 w-12 rounded-full transition-colors ${state.settings.notifsOn ? 'bg-nfgreen' : 'bg-gray-300'}`}
            aria-label="Ligar ou desligar notificações"
          >
            <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${state.settings.notifsOn ? 'left-[22px]' : 'left-0.5'}`} />
          </button>
        </div>

        {/* Apagar conta */}
        <div className="rounded-2xl border border-nfred-light bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-black text-nfred"><Trash2 size={16} /> Apagar a minha conta</p>
          <p className="mt-1 text-xs text-gray-500">Apaga a conta, os anúncios e os favoritos. É para sempre.</p>
          {!confirmDel ? (
            <button onClick={() => setConfirmDel(true)} className="mt-3 w-full rounded-full border-2 border-nfred py-2.5 text-xs font-extrabold text-nfred">
              Apagar conta
            </button>
          ) : (
            <div className="mt-3 flex gap-2">
              <button onClick={() => setConfirmDel(false)} className="flex-1 rounded-full border border-gray-300 py-2.5 text-xs font-bold text-gray-600">Não</button>
              <button
                onClick={() => { state.deleteAccount(); onBack(); }}
                className="flex-1 rounded-full bg-nfred py-2.5 text-xs font-black text-white"
              >
                Sim, apagar tudo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
