import { useState } from 'react';
import {
  ArrowLeft, BadgeCheck, CheckCircle2, Crown, Gift, MessageCircle, Phone, Plus,
  Star, TrendingUp, Wallet, XCircle,
} from 'lucide-react';
import { FOUNDER, REGIONS_FULL, formatCFA, type Coupon } from '@/data';
import type { NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  mode: 'store' | 'owner';
  onBack: () => void;
  onOpenOrangePay: (number: string, amount: number, onPaid?: () => void) => void;
}

export default function OwnerPanelScreen({ state, mode, onBack, onOpenOrangePay }: Props) {
  const isOwner = mode === 'owner';
  const account = state.account;

  const [orange, setOrange] = useState(account?.orangeNumber ?? '');
  const [orangeSaved, setOrangeSaved] = useState(false);
  const [ownerNum, setOwnerNum] = useState(state.ownerOrange);
  const [ownerSaved, setOwnerSaved] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newType, setNewType] = useState<'percent' | 'fixed'>('percent');
  const [newValue, setNewValue] = useState('');
  const [couponMsg, setCouponMsg] = useState('');

  const salesLeft = Math.max(0, 5 - (account?.salesCount ?? 0));
  const subValid = account?.paidUntil ? new Date(account.paidUntil) > new Date() : false;

  const myEarnings = state.orders.reduce((s, o) => {
    const myIds = state.myAds.map((a) => a.id);
    const mine = o.items.filter((it) => myIds.includes(it.adId));
    return s + mine.reduce((s2, it) => {
      const ad = state.ads.find((a) => a.id === it.adId);
      return s2 + (ad ? ad.price * it.qty : 0);
    }, 0);
  }, 0);

  const saveOwnerNumber = () => {
    if (!ownerNum.trim()) {
      setOwnerSaved(false);
      return;
    }
    state.setOwnerNumber(ownerNum.trim());
    setOwnerSaved(true);
  };

  const addCoupon = () => {
    const value = parseInt(newValue.replace(/\D/g, ''), 10);
    if (newCode.trim().length < 3 || !value) {
      setCouponMsg('Escreve um código e um valor.');
      return;
    }
    if (state.coupons.some((c) => c.code === newCode.trim().toUpperCase())) {
      setCouponMsg('Esse cupão já existe.');
      return;
    }
    state.addCoupon({ code: newCode.trim().toUpperCase(), type: newType, value });
    setNewCode('');
    setNewValue('');
    setCouponMsg('Cupão criado e já funciona na compra!');
  };

  const pendingAds = state.ads.filter((a) => a.pending);
  const topAd = state.myAds[0] ?? state.ads[0];

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="flex items-center gap-2 text-lg font-black text-white">
          {isOwner ? 'Painel do Dono' : 'Painel da Loja'}
          {isOwner && <Crown size={17} className="text-nfyellow" fill="currentColor" />}
        </h1>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        {/* Números do painel */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Vendas hoje', value: String(state.orders.length), icon: TrendingUp },
            { label: 'Ganhos do mês', value: formatCFA(myEarnings), icon: Wallet },
            { label: 'Msg por responder', value: '2', icon: MessageCircle },
          ].map((b) => (
            <div key={b.label} className="rounded-2xl bg-white p-3 text-center shadow-sm">
              <b.icon size={18} className="mx-auto text-nfgreen" />
              <p className="mt-1 truncate text-sm font-black text-nfblue">{b.value}</p>
              <p className="text-[9px] font-semibold leading-tight text-gray-500">{b.label}</p>
            </div>
          ))}
        </div>

        {/* ASSINATURA: 5 grátis + 500 CFA/mês */}
        {!isOwner && account?.isStore && (
          <div className={`rounded-2xl p-4 shadow-sm ${subValid ? 'bg-nfgreen-light' : salesLeft > 0 ? 'bg-white' : 'bg-nfred-light'}`}>
            <p className="text-sm font-black">
              {subValid ? 'Assinatura ativa' : 'Vendas grátis'}
            </p>
            {subValid ? (
              <p className="mt-1 text-xs text-gray-700">
                Assinatura válida até: <b>{new Date(account.paidUntil!).toLocaleDateString('pt-PT')}</b> — vendes o mês todo sem pagar mais.
              </p>
            ) : (
              <>
                <p className="mt-1 text-2xl font-black text-nfblue">{salesLeft} / 5</p>
                <p className="text-xs font-bold text-gray-600">Vendas grátis restantes</p>
                {salesLeft === 0 && (
                  <p className="mt-2 text-xs font-black text-nfred">
                    As 5 vendas grátis acabaram. Paga 500 CFA para vender este mês.
                  </p>
                )}
              </>
            )}
            {!subValid && (
              <button
                onClick={() => onOpenOrangePay(state.ownerOrange, FOUNDER.publishFee, () => state.paySubscription())}
                className="mt-3 w-full rounded-full bg-orange-500 py-3 text-sm font-extrabold text-white"
              >
                Pagar 500 CFA — vender o mês todo
              </button>
            )}
            <p className="mt-1.5 text-[10px] text-gray-500">Regra: 5 vendas grátis, depois 500 CFA por 30 dias. Pagou 1 vez = vende o mês todo.</p>
          </div>
        )}

        {/* NÚMERO ORANGE DA LOJA (para receber vendas) */}
        {!isOwner && account?.isStore && (
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="flex items-center gap-2 text-sm font-black">
              <Phone size={15} className="text-orange-500" /> Meu Número Orange Money para receber vendas
            </p>
            <div className="mt-2 flex gap-2">
              <input
                value={orange}
                onChange={(e) => { setOrange(e.target.value.replace(/[^\d ]/g, '')); setOrangeSaved(false); }}
                placeholder="9XX XXX XXX"
                inputMode="tel"
                className="flex-1 rounded-xl border-2 border-gray-200 px-3 py-3 text-sm font-black outline-none focus:border-orange-500"
              />
              <button
                onClick={() => { if (orange.trim()) { state.updateAccount({ orangeNumber: orange.trim() }); setOrangeSaved(true); } }}
                className="rounded-xl bg-orange-500 px-4 text-xs font-black text-white"
              >
                Guardar
              </button>
            </div>
            {orangeSaved && <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-nfgreen"><CheckCircle2 size={13} /> Guardado! Já podes receber vendas.</p>}
            {!orange.trim() && <p className="mt-1.5 text-[11px] font-bold text-nfred">Sem número não podes publicar nem receber vendas.</p>}
          </div>
        )}

        {/* NÚMERO ORANGE DO DONO (para receber os 500 CFA) */}
        {isOwner && (
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="flex items-center gap-2 text-sm font-black">
              <Phone size={15} className="text-orange-500" /> Meu Número Orange Money para receber os 500 CFA
            </p>
            <div className="mt-2 flex gap-2">
              <input
                value={ownerNum}
                onChange={(e) => { setOwnerNum(e.target.value.replace(/[^\d ]/g, '')); setOwnerSaved(false); }}
                placeholder="9XX XXX XXX"
                inputMode="tel"
                className="flex-1 rounded-xl border-2 border-gray-200 px-3 py-3 text-sm font-black outline-none focus:border-orange-500"
              />
              <button onClick={saveOwnerNumber} className="rounded-xl bg-orange-500 px-4 text-xs font-black text-white">
                Guardar
              </button>
            </div>
            {!ownerNum.trim() && <p className="mt-1.5 text-[11px] font-bold text-nfred">Coloca o teu número Orange Money para receberes os 500 CFA.</p>}
            {ownerSaved && ownerNum.trim() && <p className="mt-1.5 flex items-center gap-1 text-xs font-bold text-nfgreen"><CheckCircle2 size={13} /> Guardado! As lojas pagam para este número.</p>}
            <p className="mt-1.5 text-[10px] text-gray-400">Só tu, dono do NoFeira, vês e mudas este número.</p>
          </div>
        )}

        {/* Produto que vende mais */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-xs font-black uppercase tracking-wider text-gray-500">Produto que vende mais</p>
          <div className="mt-2 flex items-center gap-3">
            <img src={topAd.image} alt="" className="h-14 w-14 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold">{topAd.name}</p>
              <p className="flex items-center gap-1 text-xs text-gray-500">
                <Star size={11} className="text-nfyellow" fill="currentColor" />
                {topAd.rating ?? 0} · Em stock: {topAd.stock ?? 0} · Vendidos: {topAd.sales ?? 0}
              </p>
            </div>
            <BadgeCheck size={18} className="text-nfblue" />
          </div>
        </div>

        {/* Cupões */}
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-black">
            <Gift size={16} className="text-nfyellow-dark" /> Cupões de desconto
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {state.coupons.map((c: Coupon) => (
              <span key={c.code} className="flex items-center gap-1 rounded-full bg-nfyellow-light px-3 py-1.5 text-[11px] font-black text-nfyellow-dark">
                {c.code} = {c.type === 'percent' ? `${c.value}%` : `${c.value} CFA`}
                <button onClick={() => state.removeCoupon(c.code)} className="text-nfred" aria-label={`Apagar cupão ${c.code}`}>×</button>
              </span>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <input value={newCode} onChange={(e) => setNewCode(e.target.value.toUpperCase())} placeholder="CÓDIGO"
              className="w-24 rounded-xl border border-gray-200 px-3 py-2 text-xs font-black outline-none focus:border-nfyellow" />
            <select value={newType} onChange={(e) => setNewType(e.target.value as 'percent' | 'fixed')} className="rounded-xl border border-gray-200 px-2 text-xs outline-none">
              <option value="percent">%</option>
              <option value="fixed">CFA</option>
            </select>
            <input value={newValue} onChange={(e) => setNewValue(e.target.value.replace(/\D/g, ''))} placeholder="Valor" inputMode="numeric"
              className="w-20 rounded-xl border border-gray-200 px-3 py-2 text-xs outline-none focus:border-nfyellow" />
            <button onClick={addCoupon} className="flex items-center justify-center rounded-xl bg-nfyellow px-3 text-nfblue-dark">
              <Plus size={16} strokeWidth={3} />
            </button>
          </div>
          {couponMsg && <p className="mt-1.5 text-[11px] font-bold text-nfgreen">{couponMsg}</p>}
          <p className="mt-1.5 text-[10px] text-gray-400">Ex: VERAO10 = 10%, NATAL500 = 500 CFA, BISSAU20 = 20%.</p>
        </div>

        {/* Anúncios à espera de confirmação (dono) */}
        {isOwner && (
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-black">Comprovativos à espera de confirmação</p>
            {pendingAds.length === 0 ? (
              <p className="mt-2 text-xs text-gray-400">Nenhum por agora.</p>
            ) : (
              <div className="mt-2 space-y-2">
                {pendingAds.map((a) => (
                  <div key={a.id} className="flex items-center gap-2.5 rounded-xl bg-nfyellow-light p-2.5">
                    <img src={a.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold">{a.name}</p>
                      <p className="text-[10px] text-gray-500">{a.seller} · comprovativo recebido</p>
                    </div>
                    <button onClick={() => state.updateAd(a.id, { pending: false, verified: true })} className="rounded-full bg-nfgreen px-3 py-1.5 text-[10px] font-black text-white">
                      Aprovar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
