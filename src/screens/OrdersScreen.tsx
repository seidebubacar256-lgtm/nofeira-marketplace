import { useState } from 'react';
import {
  ArrowLeft, Camera, CheckCircle2, PackageCheck, RotateCcw, ShieldCheck, Star, Truck,
} from 'lucide-react';
import { ORDER_STEPS, formatCFA, type Order } from '@/data';
import type { NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  onBack: () => void;
  onAdvance: (orderId: string) => void;
  onReturn: (orderId: string, reason: string) => void;
  onRate: (orderId: string, stars: number, comment: string, photo?: string) => void;
}

export default function OrdersScreen({ state, onBack, onAdvance, onReturn, onRate }: Props) {
  const [returnFor, setReturnFor] = useState<string | null>(null);
  const [rateFor, setRateFor] = useState<string | null>(null);
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState('');
  const [photoAdded, setPhotoAdded] = useState(false);
  const [receivedAt, setReceivedAt] = useState<Record<string, boolean>>({});

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">As minhas encomendas</h1>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        {state.orders.length === 0 && (
          <div className="mt-16 text-center">
            <PackageCheck size={48} className="mx-auto text-gray-300" />
            <p className="mt-4 font-bold text-gray-500">Ainda não tem encomendas</p>
          </div>
        )}

        {state.orders.map((o: Order) => {
          const received = receivedAt[o.id];
          const returnWindowPassed = false; // demo: 7 dias não passaram
          return (
            <div key={o.id} className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-black">{o.id}</p>
                <span className="rounded-full bg-nfblue-light px-2.5 py-0.5 text-[10px] font-black text-nfblue">
                  {ORDER_STEPS[o.statusIndex]}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">{o.createdAt} · {o.items.length} artigo(s)</p>

              {/* Progresso */}
              <div className="mt-3 flex items-center">
                {ORDER_STEPS.map((label, i) => (
                  <div key={label} className="flex flex-1 items-center last:flex-none">
                    <div className="flex flex-col items-center">
                      <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-black ${
                        i <= o.statusIndex ? 'bg-nfgreen text-white' : 'bg-gray-200 text-gray-400'
                      }`}>
                        {i <= o.statusIndex ? '✓' : i + 1}
                      </span>
                      <span className="mt-0.5 max-w-[52px] text-center text-[8px] font-bold leading-tight text-gray-500">{label}</span>
                    </div>
                    {i < 4 && <div className={`mx-0.5 mb-3 h-0.5 flex-1 ${i < o.statusIndex ? 'bg-nfgreen' : 'bg-gray-200'}`} />}
                  </div>
                ))}
              </div>

              {/* Artigos */}
              <div className="mt-3 space-y-1.5">
                {o.items.map((it, idx) => {
                  const ad = state.ads.find((a) => a.id === it.adId);
                  if (!ad) return null;
                  return (
                    <div key={idx} className="flex items-center gap-2.5 rounded-xl bg-gray-50 p-2">
                      <img src={ad.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold">{ad.name}</p>
                        <p className="text-[10px] text-gray-500">
                          {it.qty}x {formatCFA(ad.price)}
                          {it.size && ` · Tam ${it.size}`}
                          {it.color && ` · ${it.color}`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 flex justify-between border-t border-gray-100 pt-2 text-sm">
                <span className="text-gray-500">
                  {o.deliveryCost === 0 ? 'Entrega Grátis' : `Entrega ${formatCFA(o.deliveryCost)}`}
                  {o.discount > 0 && ` · Desconto -${formatCFA(o.discount)}`}
                </span>
                <span className="font-black text-nfblue">{formatCFA(o.total)}</span>
              </div>

              {/* Proteção do dinheiro */}
              {o.protected && o.statusIndex >= 0 && !o.returnReason && (
                <div className="mt-3 flex items-start gap-2 rounded-xl bg-nfblue-light p-3">
                  <ShieldCheck size={17} className="mt-0.5 shrink-0 text-nfblue" />
                  <div className="flex-1">
                    <p className="text-xs font-extrabold text-nfblue-dark">Proteção do dinheiro</p>
                    <p className="text-[11px] leading-relaxed text-gray-600">
                      O dinheiro fica guardado no NoFeira até carregares em "Recebi". Se não receber em 7 dias, podes pedir reembolso.
                    </p>
                  </div>
                </div>
              )}

              {/* Ações por estado */}
              <div className="mt-3 space-y-2">
                {o.statusIndex < 4 && !received && (
                  <>
                    <button
                      onClick={() => onAdvance(o.id)}
                      className="w-full rounded-full bg-nfblue py-2.5 text-xs font-extrabold text-white"
                    >
                      (Simulação) Vendedor: avançar para "{ORDER_STEPS[Math.min(4, o.statusIndex + 1)]}"
                    </button>
                    {o.statusIndex === 4 && (
                      <button
                        onClick={() => { setReceivedAt((r) => ({ ...r, [o.id]: true })); }}
                        className="w-full rounded-full bg-nfgreen py-2.5 text-xs font-extrabold text-white"
                      >
                        Recebi — libertar dinheiro ao vendedor
                      </button>
                    )}
                  </>
                )}
                {o.statusIndex >= 1 && !o.returnReason && !received && (
                  <button
                    onClick={() => setReturnFor(returnFor === o.id ? null : o.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-nfred/40 py-2 text-xs font-extrabold text-nfred"
                  >
                    <RotateCcw size={13} /> Pedir Devolução / Reembolso
                  </button>
                )}
                {o.returnReason && (
                  <div className="rounded-xl bg-nfred-light p-3">
                    <p className="text-xs font-extrabold text-nfred-dark">Devolução pedida: {o.returnReason}</p>
                    <p className="text-[11px] text-gray-600">O dono do NoFeira vai resolver o caso e responder por mensagem.</p>
                  </div>
                )}
                {returnFor === o.id && !o.returnReason && (
                  <div className="rounded-xl border-2 border-nfred/30 p-3">
                    <p className="text-xs font-bold text-gray-700">Qual é o motivo?</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['Veio estragado', 'Veio errado', 'Não chegou'].map((m) => (
                        <button
                          key={m}
                          onClick={() => { onReturn(o.id, m); setReturnFor(null); }}
                          className="rounded-full bg-nfred-light px-3 py-1.5 text-[11px] font-bold text-nfred-dark"
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {o.statusIndex === 4 && !o.rated && (
                  <button
                    onClick={() => { setRateFor(rateFor === o.id ? null : o.id); setStars(5); setComment(''); setPhotoAdded(false); }}
                    className="w-full rounded-full border-2 border-nfyellow py-2 text-xs font-extrabold text-nfyellow-dark"
                  >
                    Avaliar com estrelas
                  </button>
                )}
                {o.rated && (
                  <p className="flex items-center justify-center gap-1 text-[11px] font-bold text-nfgreen">
                    <CheckCircle2 size={12} /> Avaliação enviada, obrigado!
                  </p>
                )}
                {rateFor === o.id && !o.rated && (
                  <div className="rounded-xl border-2 border-nfyellow bg-nfyellow-light p-3">
                    <p className="text-xs font-bold text-gray-700">Como foi a tua experiência?</p>
                    <div className="mt-1.5 flex gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button key={n} onClick={() => setStars(n)} aria-label={`${n} estrelas`}>
                          <Star size={26} className={n <= stars ? 'text-nfyellow' : 'text-gray-300'} fill="currentColor" />
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Escreve um comentário..."
                      rows={2}
                      className="mt-2 w-full rounded-lg border border-gray-200 px-2.5 py-2 text-xs outline-none focus:border-nfyellow"
                    />
                    <button
                      onClick={() => setPhotoAdded(!photoAdded)}
                      className={`mt-2 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${
                        photoAdded ? 'bg-nfgreen text-white' : 'bg-white text-gray-600'
                      }`}
                    >
                      <Camera size={12} /> {photoAdded ? 'Foto adicionada ✓' : 'Adicionar foto'}
                    </button>
                    <button
                      onClick={() => { onRate(o.id, stars, comment || 'Boa experiência!', photoAdded ? state.ads[0]?.image : undefined); setRateFor(null); }}
                      className="mt-2 w-full rounded-full bg-nfyellow py-2 text-xs font-black text-nfblue-dark"
                    >
                      Enviar avaliação
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
          <Truck size={22} className="mx-auto text-nfblue" />
          <p className="mt-2 text-xs text-gray-500">
            As encomendas saem sempre de <b className="text-gray-700">Bandim</b>. O vendedor atualiza o estado: Preparar → Saiu para entrega → Entregue.
          </p>
        </div>
      </div>
    </div>
  );
}
