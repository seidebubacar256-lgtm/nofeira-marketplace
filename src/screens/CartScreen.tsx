import { useMemo, useState } from 'react';
import {
  ArrowLeft, Bookmark, CheckCircle2, CreditCard, Minus, Plus, ShieldCheck, Ticket, Trash2, Truck,
} from 'lucide-react';
import { couponDiscount, formatCFA } from '@/data';
import type { CartEntry, NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  isLoggedIn: boolean;
  onBack: () => void;
  onOpenFavs: () => void;
  onNeedLogin: () => void;
  onDone: () => void;
}

const STEP_LABELS = ['Carrinho', 'Entrega', 'Pagamento', 'Confirmação'];

export default function CartScreen({ state, isLoggedIn, onBack, onOpenFavs, onNeedLogin, onDone }: Props) {
  const entries = state.cartEntries;
  const [step, setStep] = useState(1);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState('');
  const [couponMsg, setCouponMsg] = useState('');
  const [delivery, setDelivery] = useState<{ free: boolean; cost: number }>({ free: true, cost: 0 });
  const [payment, setPayment] = useState<'orange' | 'cash'>('orange');

  const active = entries.filter((x) => !x.savedForLater);
  const saved = entries.filter((x) => x.savedForLater);

  const bySeller = useMemo(() => {
    const map = new Map<string, CartEntry[]>();
    active.forEach((x) => {
      const list = map.get(x.ad.seller) ?? [];
      list.push(x);
      map.set(x.ad.seller, list);
    });
    return [...map.entries()];
  }, [active]);

  const subtotal = state.subtotal;
  const deliveryCost = delivery.free ? 0 : delivery.cost;
  const discountVal = couponApplied ? couponDiscount(couponApplied, subtotal, state.coupons) : 0;
  const total = Math.max(0, subtotal + deliveryCost - discountVal);

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    const found = state.coupons.find((c) => c.code === code);
    if (!found) {
      setCouponApplied('');
      setCouponMsg('Cupão inválido. Este código não existe.');
      return;
    }
    setCouponApplied(code);
    setCouponMsg(`Cupão ${code} aplicado! Poupas ${found.type === 'percent' ? found.value + '%' : formatCFA(found.value)}`);
  };

  const confirm = () => {
    const order = state.placeOrder(payment, deliveryCost, couponApplied);
    if (order) onDone();
  };

  const noStock = active.filter((x) => (x.ad.stock ?? 1) === 0);

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 bg-nfgreen px-4 py-3.5 shadow-md">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <button onClick={step === 1 ? onBack : () => setStep(step - 1)} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
          <h1 className="text-lg font-black text-white">Carrinho</h1>
        </div>
      </header>

      {/* Passos */}
      <div className="sticky top-[52px] z-20 border-b border-gray-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center">
          {STEP_LABELS.map((label, i) => {
            const n = i + 1;
            const done = step > n;
            const current = step === n;
            return (
              <div key={label} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-black ${
                      done ? 'bg-nfgreen text-white' : current ? 'bg-nfyellow text-nfblue-dark' : 'bg-gray-200 text-gray-400'
                    }`}
                  >
                    {done ? '✓' : n}
                  </span>
                  <span className={`mt-1 whitespace-nowrap text-[9px] font-bold ${current ? 'text-gray-800' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </div>
                {n < 4 && <div className={`mx-1 mb-4 h-0.5 flex-1 ${step > n ? 'bg-nfgreen' : 'bg-gray-200'}`} />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        {step === 1 && (
          <>
            {active.length === 0 && saved.length === 0 && (
              <div className="mt-16 text-center">
                <p className="text-base font-bold text-gray-500">O teu carrinho está vazio</p>
                <p className="mt-1 text-sm text-gray-400">Vê os anúncios e encontra coisas boas.</p>
                <button onClick={onBack} className="mt-6 rounded-full bg-nfgreen px-8 py-3 text-sm font-extrabold text-white">
                  Voltar ao início
                </button>
              </div>
            )}

            {bySeller.map(([seller, items]) => (
              <div key={seller} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <p className="border-b border-gray-100 bg-gray-50 px-4 py-2.5 text-xs font-black text-gray-600">
                  Loja: {seller}
                </p>
                {items.map((x) => {
                  const out = (x.ad.stock ?? 1) === 0;
                  return (
                    <div key={`${x.adId}-${x.size}-${x.color}`} className="flex gap-3 border-b border-gray-50 p-3">
                      <img src={x.ad.image} alt="" className="h-20 w-20 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{x.ad.name}</p>
                        {(x.size || x.color) && (
                          <p className="text-[11px] text-gray-500">
                            {[x.size && `Tam: ${x.size}`, x.color && `Cor: ${x.color}`].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        <p className={`text-[11px] font-bold ${out ? 'text-nfred' : 'text-nfgreen'}`}>
                          {out ? 'Sem stock' : `Em stock: ${x.ad.stock}`}
                        </p>
                        <p className="text-base font-black text-nfblue">{formatCFA(x.ad.price)}</p>
                        <div className="mt-1 flex items-center gap-2">
                          <button onClick={() => state.setQty(x.adId, x.size, x.color, -1)} className="flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 text-gray-600" aria-label="Menos">
                            <Minus size={12} />
                          </button>
                          <span className="w-5 text-center text-sm font-bold">{x.qty}</span>
                          <button onClick={() => state.setQty(x.adId, x.size, x.color, 1)} disabled={out} className="flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 text-gray-600 disabled:opacity-30" aria-label="Mais">
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button onClick={() => state.toggleSaveForLater(x.adId, x.size, x.color)} className="text-gray-300" aria-label="Guardar para depois">
                          <Bookmark size={16} />
                        </button>
                        <button onClick={() => state.removeItem(x.adId, x.size, x.color)} className="text-gray-300" aria-label="Remover">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}

            {saved.length > 0 && (
              <div className="rounded-2xl bg-white p-4 shadow-sm">
                <p className="text-xs font-black uppercase tracking-wider text-gray-500">Guardados para depois</p>
                {saved.map((x) => (
                  <div key={`${x.adId}-${x.size}-${x.color}`} className="mt-2 flex items-center gap-3">
                    <img src={x.ad.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{x.ad.name}</p>
                      <p className="text-sm font-black text-nfblue">{formatCFA(x.ad.price)}</p>
                    </div>
                    <button onClick={() => state.toggleSaveForLater(x.adId, x.size, x.color)} className="rounded-full bg-nfyellow px-3 py-1.5 text-[11px] font-black text-nfblue-dark">
                      Mover ao carrinho
                    </button>
                  </div>
                ))}
              </div>
            )}

            {active.length > 0 && (
              <button
                onClick={() => setStep(2)}
                disabled={noStock.length > 0}
                className="w-full rounded-full bg-nfred py-3.5 text-sm font-extrabold text-white shadow-md shadow-nfred/30 disabled:opacity-40"
              >
                Continuar para entrega
              </button>
            )}
            {noStock.length > 0 && (
              <p className="text-center text-xs font-bold text-nfred">
                Remove artigos sem stock para continuar.
              </p>
            )}
          </>
        )}

        {step === 2 && (
          <>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <Truck size={17} className="text-nfblue" /> Como queres receber?
              </p>
              <div className="mt-3 space-y-2">
                {[
                  { free: true, cost: 0, label: 'Entrega Grátis', desc: 'Combinar no chat com o vendedor' },
                  { free: false, cost: 2000, label: 'Entrega Paga — 2.000 CFA', desc: 'Entregador do NoFeira em Bissau' },
                ].map((d) => (
                  <button
                    key={d.label}
                    onClick={() => setDelivery({ free: d.free, cost: d.cost })}
                    className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left ${
                      delivery.free === d.free ? 'border-nfgreen bg-nfgreen-light' : 'border-gray-200'
                    }`}
                  >
                    <CheckCircle2 size={20} className={delivery.free === d.free ? 'text-nfgreen' : 'text-gray-300'} />
                    <div>
                      <p className="text-sm font-extrabold">{d.label}</p>
                      <p className="text-xs text-gray-500">{d.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => setStep(3)} className="w-full rounded-full bg-nfred py-3.5 text-sm font-extrabold text-white shadow-md shadow-nfred/30">
              Continuar para pagamento
            </button>
          </>
        )}

        {step === 3 && (
          <>
            {/* Cupão — usa os cupões reais guardados (VERAO10, NATAL500, BISSAU20, criados pelo dono) */}
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <Ticket size={17} className="text-nfyellow-dark" /> Cupão de desconto
              </p>
              <div className="mt-2 flex gap-2">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  placeholder="Ex: VERAO10"
                  className="flex-1 rounded-xl border border-gray-200 px-3 py-2.5 text-sm font-bold outline-none focus:border-nfyellow"
                />
                <button onClick={applyCoupon} className="rounded-xl bg-nfyellow px-4 text-xs font-black text-nfblue-dark">
                  Aplicar
                </button>
              </div>
              {couponMsg && (
                <p className={`mt-2 text-xs font-bold ${couponApplied ? 'text-nfgreen' : 'text-nfred'}`}>{couponMsg}</p>
              )}
              <p className="mt-1 text-[10px] text-gray-400">Ativos agora: {state.coupons.map((c) => c.code).join(', ')}</p>
            </div>

            {/* Pagamento */}
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <CreditCard size={17} className="text-nfgreen" /> Como queres pagar?
              </p>
              <div className="mt-3 space-y-2">
                <button
                  onClick={() => setPayment('orange')}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left ${
                    payment === 'orange' ? 'border-nfgreen bg-nfgreen-light' : 'border-gray-200'
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-xs font-black text-white">OM</span>
                  <div>
                    <p className="text-sm font-extrabold">Orange Money</p>
                    <p className="text-xs text-gray-500">Paga pelo telemóvel — abre com o número da loja e o valor preenchidos</p>
                  </div>
                </button>
                <button
                  onClick={() => setPayment('cash')}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left ${
                    payment === 'cash' ? 'border-nfgreen bg-nfgreen-light' : 'border-gray-200'
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-700 text-xs font-black text-white">C$</span>
                  <div>
                    <p className="text-sm font-extrabold">Dinheiro na entrega</p>
                    <p className="text-xs text-gray-500">Pagas em mãos quando receber o artigo</p>
                  </div>
                </button>
              </div>
              {payment === 'orange' && !isLoggedIn && (
                <div className="mt-3 rounded-xl bg-nfyellow-light p-3">
                  <p className="text-xs font-bold text-gray-700">Entra na tua conta para pagar com Orange Money</p>
                  <button onClick={onNeedLogin} className="mt-2 rounded-full bg-nfblue px-5 py-2 text-xs font-extrabold text-white">
                    Entrar
                  </button>
                </div>
              )}
            </div>

            {/* Resumo */}
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span><span className="font-bold">{formatCFA(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>{delivery.free ? 'Entrega Grátis' : 'Entrega'}</span>
                  <span className="font-bold text-nfgreen">
                    {delivery.free ? 'Grátis' : formatCFA(deliveryCost)}
                  </span>
                </div>
                {discountVal > 0 && (
                  <div className="flex justify-between text-nfred">
                    <span>Desconto ({couponApplied})</span>
                    <span className="font-bold">- {formatCFA(discountVal)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-black">
                  <span>Total</span><span className="text-nfblue">{formatCFA(total)}</span>
                </div>
              </div>
              <button
                onClick={confirm}
                disabled={!isLoggedIn}
                className="mt-4 w-full rounded-full bg-nfred py-3.5 text-sm font-extrabold text-white shadow-md shadow-nfred/30 disabled:opacity-40"
              >
                Confirmar Encomenda
              </button>
              {!isLoggedIn && <p className="mt-2 text-center text-xs font-bold text-nfred">Entra na conta para confirmar a encomenda.</p>}
              <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-gray-400">
                <ShieldCheck size={12} className="text-nfgreen" /> Proteção do dinheiro NoFeira ativada
              </p>
            </div>
          </>
        )}

        {step === 4 && (
          <div className="mt-16 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-nfgreen-light">
              <CheckCircle2 size={44} className="text-nfgreen" />
            </div>
            <p className="mt-4 text-lg font-black">Compra feita! Encomenda confirmada!</p>
            <p className="mx-auto mt-2 max-w-xs text-sm text-gray-500">
              O stock do artigo já baixou e o vendedor recebeu aviso da tua encomenda.
            </p>
            <button onClick={onDone} className="mt-6 rounded-full bg-nfgreen px-8 py-3 text-sm font-extrabold text-white">
              Voltar ao início
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
