import { useState } from 'react';
import { Eye, Shield, ShieldOff } from 'lucide-react';
import type { NoFeiraState } from '@/state';

export default function PrivacyScreen({ state, onBack }: { state: NoFeiraState; onBack: () => void }) {
  const s = state.settings;

  const rows: { key: 'hidePhone' | 'hideAddress' | 'hideBirthday'; label: string; desc: string }[] = [
    { key: 'hidePhone', label: 'Esconder o meu número de telefone', desc: 'Outros utilizadores não veem o teu número no perfil.' },
    { key: 'hideAddress', label: 'Esconder a minha morada completa', desc: 'Só aparece a região e o bairro, nunca a morada exata.' },
    { key: 'hideBirthday', label: 'Esconder a data de nascimento', desc: 'A tua idade fica privada, sempre.' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="flex items-center gap-2 text-lg font-black text-white">
          <Shield size={18} /> Privacidade
        </h1>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          {rows.map((r) => (
            <div key={r.key} className="flex items-center justify-between gap-3 border-b border-gray-100 py-3 last:border-0 last:pb-0 first:pt-0">
              <div className="min-w-0">
                <p className="text-sm font-bold">{r.label}</p>
                <p className="text-[11px] text-gray-500">{r.desc}</p>
              </div>
              <button
                onClick={() => state.updateSettings({ [r.key]: !s[r.key] })}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${s[r.key] ? 'bg-nfgreen' : 'bg-gray-300'}`}
                aria-label={r.label}
              >
                <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${s[r.key] ? 'left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-black"><Eye size={16} className="text-nfblue" /> Quem vê o meu número Orange Money</p>
          <div className="mt-3 space-y-2">
            {([
              { v: 'compradores' as const, label: 'Só quem comprou de mim', desc: 'Recomendado: o comprador precisa do número para pagar.' },
              { v: 'ninguem' as const, label: 'Ninguém', desc: 'O número fica só no teu perfil.' },
            ]).map((o) => (
              <button
                key={o.v}
                onClick={() => state.updateSettings({ numberVisibility: o.v })}
                className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left ${s.numberVisibility === o.v ? 'border-nfgreen bg-nfgreen-light' : 'border-gray-200'}`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${s.numberVisibility === o.v ? 'border-nfgreen bg-nfgreen' : 'border-gray-300'}`}>
                  {s.numberVisibility === o.v && <span className="h-2 w-2 rounded-full bg-white" />}
                </span>
                <div>
                  <p className="text-sm font-extrabold">{o.label}</p>
                  <p className="text-[11px] text-gray-500">{o.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-sm font-black"><ShieldOff size={16} className="text-nfred" /> Bloquear utilizador</p>
          <p className="mt-1 text-xs text-gray-500">Escreve o @nome de quem te incomoda. Essa pessoa deixa de te mandar mensagens.</p>
          <BlockForm />
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm font-black text-nfred">Apagar os meus dados</p>
          <p className="mt-1 text-xs text-gray-500">Apaga favoritos, carrinho e encomendas guardados neste telemóvel. A conta fica.</p>
          <button onClick={() => { state.wipeData(); alert('Dados apagados. A conta continua ativa.'); }} className="mt-3 w-full rounded-full border-2 border-nfred py-2.5 text-xs font-extrabold text-nfred">
            Apagar os meus dados
          </button>
        </div>
      </div>
    </div>
  );
}

function BlockForm() {
  const [name, setName] = useState('');
  const [done, setDone] = useState(false);
  return (
    <div className="mt-3 flex gap-2">
      <input
        value={name}
        onChange={(e) => { setName(e.target.value); setDone(false); }}
        placeholder="@nome do utilizador"
        className="flex-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-nfred"
      />
      <button
        onClick={() => { if (name.trim()) { setDone(true); setName(''); } }}
        className="rounded-xl bg-nfred px-4 text-xs font-black text-white"
      >
        Bloquear
      </button>
      {done && <span className="self-center text-xs font-bold text-nfgreen">Feito</span>}
    </div>
  );
}
