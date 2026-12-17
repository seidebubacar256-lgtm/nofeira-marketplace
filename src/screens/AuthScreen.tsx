import { useRef, useState } from 'react';
import { ArrowLeft, Camera, Eye, EyeOff, Lock, Mail, MapPin, Navigation, Phone, User, X } from 'lucide-react';
import { GMAIL_REGEX, REGIONS_FULL, TERMS_USE } from '@/data';

interface Props {
  mode: 'signup' | 'login';
  onBack: () => void;
  onSignup: (data: {
    name: string; gmail: string; phone: string; pass: string;
    isStore: boolean; storeName?: string; region: string; bairro: string;
    photo?: string; lat?: number; lng?: number;
  }) => string | null;
  onLogin: (gmail: string, pass: string) => string | null;
}

export default function AuthScreen({ mode, onBack, onSignup, onLogin }: Props) {
  const isSignup = mode === 'signup';
  const [name, setName] = useState('');
  const [gmail, setGmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isStore, setIsStore] = useState<boolean | null>(null);
  const [storeName, setStoreName] = useState('');
  const [region, setRegion] = useState('Bissau');
  const [bairro, setBairro] = useState('');
  const [photo, setPhoto] = useState<string | undefined>();
  const [gps, setGps] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsMsg, setGpsMsg] = useState('');
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const gmailValid = GMAIL_REGEX.test(gmail.trim());
  const gmailTouched = gmail.length > 0;
  const passValid = pass.length >= 6;
  const canSignup = isSignup
    ? name.trim().length >= 2 && gmailValid && phone.trim().length >= 7 && passValid && isStore !== null && bairro.trim().length >= 2 && agreed
    : gmailValid && passValid;
  const canSignupStore = canSignup && (isStore ? storeName.trim().length >= 2 : true);

  const useGps = () => {
    if (!navigator.geolocation) {
      setGpsMsg('O telemóvel não suporta GPS.');
      return;
    }
    setGpsMsg('A procurar...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGps({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsMsg('Localização encontrada!');
      },
      () => setGpsMsg('Não deu para pegar a localização. Escreve o teu bairro à mão.'),
      { timeout: 10000 }
    );
  };

  const pickPhoto = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(f);
  };

  const submit = () => {
    setError('');
    if (isSignup) {
      if (!gmailValid) { setError('Coloca um Gmail válido, ex: nome@gmail.com'); return; }
      const err = onSignup({ name, gmail, phone, pass, isStore: isStore ?? false, storeName: isStore ? storeName : undefined, region, bairro, photo, lat: gps?.lat, lng: gps?.lng });
      if (err) setError(err);
    } else {
      const err = onLogin(gmail, pass);
      if (err) setError(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      <header className="flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">{isSignup ? 'Criar Conta' : 'Entrar'}</h1>
        <span className="ml-auto flex items-center gap-1 text-[10px] font-bold text-white/80">
          <Lock size={11} /> Palavra-passe encriptada
        </span>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        {error && (
          <div className="flex items-start gap-2 rounded-xl bg-nfred p-3 text-sm font-bold text-white">
            <X size={16} className="mt-0.5 shrink-0" /> {error}
          </div>
        )}

        <div className="space-y-4 rounded-2xl bg-white p-4 shadow-sm">
          {isSignup && (
            <div>
              <label className="text-xs font-bold text-gray-500">Nome completo *</label>
              <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3">
                <User size={16} className="text-gray-400" />
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Bubacar Seide" className="w-full py-3 text-sm outline-none" />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-gray-500">Gmail (obrigatório) *</label>
            <div className={`mt-1 flex items-center gap-2 rounded-xl border-2 px-3 ${gmailTouched && !gmailValid ? 'border-nfred' : gmailValid ? 'border-nfgreen' : 'border-gray-200'}`}>
              <Mail size={16} className={gmailTouched && !gmailValid ? 'text-nfred' : 'text-gray-400'} />
              <input value={gmail} onChange={(e) => setGmail(e.target.value)} placeholder="nome@gmail.com" type="email" inputMode="email" className="w-full py-3 text-sm outline-none" />
            </div>
            {gmailTouched && !gmailValid && (
              <p className="mt-1 text-xs font-bold text-nfred">Coloca um Gmail válido, ex: nome@gmail.com</p>
            )}
          </div>

          {isSignup && (
            <>
              <div>
                <label className="text-xs font-bold text-gray-500">Número de telefone *</label>
                <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3">
                  <Phone size={16} className="text-gray-400" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, ''))} placeholder="9X XXX XXXX" inputMode="tel" className="w-full py-3 text-sm outline-none" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500">Palavra-passe (mínimo 6) *</label>
                <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3">
                  <Lock size={16} className="text-gray-400" />
                  <input value={pass} onChange={(e) => setPass(e.target.value)} type={showPass ? 'text' : 'password'} placeholder="Mínimo 6 caracteres" className="w-full py-3 text-sm outline-none" />
                  <button onClick={() => setShowPass(!showPass)} aria-label="Ver palavra-passe" className="text-gray-400">
                    {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {pass.length > 0 && !passValid && <p className="mt-1 text-xs font-bold text-nfred">Faltam {6 - pass.length} caracteres</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500">Foto de perfil</label>
                <button onClick={() => fileRef.current?.click()} className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-nfgreen bg-nfgreen-light py-3 text-sm font-extrabold text-nfgreen-dark">
                  <Camera size={17} /> Tirar Foto / Escolher da Galeria
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} />
                {photo && <img src={photo} alt="Pré-visualização" className="mt-2 h-20 w-20 rounded-full object-cover" />}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500">Tipo de conta *</label>
                <div className="mt-1 flex gap-2">
                  {[
                    { val: false, label: 'Pessoal' },
                    { val: true, label: 'Loja' },
                  ].map((o) => (
                    <button key={o.label} onClick={() => setIsStore(o.val)}
                      className={`flex-1 rounded-xl border-2 py-3 text-sm font-extrabold ${isStore === o.val ? 'border-nfgreen bg-nfgreen-light text-nfgreen-dark' : 'border-gray-200 text-gray-500'}`}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              {isStore && (
                <div>
                  <label className="text-xs font-bold text-gray-500">Nome da Loja *</label>
                  <input value={storeName} onChange={(e) => setStoreName(e.target.value)} placeholder="Ex: Loja Sulaiman Tech" className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-nfgreen" />
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-gray-500">Região *</label>
                <select value={region} onChange={(e) => setRegion(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-nfgreen">
                  {REGIONS_FULL.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500">Bairro / Localização *</label>
                <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3">
                  <MapPin size={16} className="text-gray-400" />
                  <input value={bairro} onChange={(e) => setBairro(e.target.value)} placeholder="Ex: Bandim, Bairro Militar, Antula" className="w-full py-3 text-sm outline-none" />
                </div>
                <button onClick={useGps} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-nfblue py-2.5 text-xs font-extrabold text-white">
                  <Navigation size={15} /> Usar minha localização GPS
                </button>
                {gpsMsg && <p className={`mt-1 text-[11px] font-bold ${gps ? 'text-nfgreen' : 'text-gray-500'}`}>{gpsMsg}</p>}
              </div>

              <label className="flex items-start gap-2.5">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-5 w-5 accent-nfgreen" />
                <span className="text-xs text-gray-600">
                  Concordo com os <b className="text-nfblue">Termos de Uso</b>: sem burla, sem produtos roubados, sem produtos proibidos.
                </span>
              </label>
            </>
          )}

          {!isSignup && (
            <div>
              <label className="text-xs font-bold text-gray-500">Palavra-passe *</label>
              <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3">
                <Lock size={16} className="text-gray-400" />
                <input value={pass} onChange={(e) => setPass(e.target.value)} type={showPass ? 'text' : 'password'} placeholder="A tua palavra-passe" className="w-full py-3 text-sm outline-none" />
                <button onClick={() => setShowPass(!showPass)} aria-label="Ver palavra-passe" className="text-gray-400">
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          disabled={isSignup ? !canSignupStore : !canSignup}
          onClick={submit}
          className="w-full rounded-full bg-nfred py-4 text-base font-extrabold text-white shadow-md shadow-nfred/30 disabled:opacity-40"
        >
          {isSignup ? 'Criar Conta' : 'Entrar'}
        </button>

        {isSignup && (
          <p className="text-center text-[11px] text-gray-400">
            Depois de criar, ficas logo logado e guardamos tudo no telemóvel. Se fechar o app e voltar, continuas logado.
          </p>
        )}
      </div>
      {/* Termos referenciados no texto: TERMS_USE está disponível no ecrã de Termos */}
      <span className="hidden">{TERMS_USE.length}</span>
    </div>
  );
}
