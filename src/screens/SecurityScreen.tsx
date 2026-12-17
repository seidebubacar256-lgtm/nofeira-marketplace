import { useState } from 'react';
import {
  ArrowLeft, Ban, Flag as FlagIcon, Lock, ShieldCheck, Trash2, UserX,
} from 'lucide-react';

interface Props {
  onBack: () => void;
  onDeleteAccount: () => void;
  onDeleteData: () => void;
  onBlock: () => void;
  onReport: () => void;
}

export default function SecurityScreen({ onBack, onDeleteAccount, onDeleteData, onBlock, onReport }: Props) {
  const [confirm, setConfirm] = useState<'conta' | 'dados' | null>(null);

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">Segurança e dados</h1>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        <div className="flex items-start gap-3 rounded-2xl bg-nfgreen-light p-4">
          <Lock size={22} className="shrink-0 text-nfgreen" />
          <div>
            <p className="text-sm font-extrabold text-nfgreen-dark">Palavra-passe encriptada</p>
            <p className="mt-0.5 text-xs leading-relaxed text-gray-600">
              A tua palavra-passe é guardada encriptada. Nem a equipa do NoFeira a consegue ver.
              A morada e a data de nascimento ficam sempre escondidas de outros utilizadores.
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-100 rounded-2xl bg-white shadow-sm">
          <button onClick={onReport} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <FlagIcon size={19} className="text-nfyellow-dark" />
            <span className="flex-1 text-sm font-semibold">Denunciar utilizador ou anúncio</span>
          </button>
          <button onClick={onBlock} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <Ban size={19} className="text-nfblue" />
            <span className="flex-1 text-sm font-semibold">Bloquear utilizador</span>
          </button>
          <button onClick={() => setConfirm(confirm === 'dados' ? null : 'dados')} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <UserX size={19} className="text-gray-500" />
            <span className="flex-1 text-sm font-semibold">Apagar os meus dados</span>
          </button>
          <button onClick={() => setConfirm(confirm === 'conta' ? null : 'conta')} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <Trash2 size={19} className="text-nfred" />
            <span className="flex-1 text-sm font-semibold text-nfred">Apagar Conta</span>
          </button>
        </div>

        {confirm === 'dados' && (
          <div className="rounded-2xl border-2 border-nfyellow bg-nfyellow-light p-4">
            <p className="text-sm font-extrabold">Apagar os meus dados?</p>
            <p className="mt-1 text-xs text-gray-600">Limpa favoritos, carrinho e encomendas deste telemóvel. A conta continua.</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setConfirm(null)} className="flex-1 rounded-full border border-gray-300 py-2 text-xs font-bold text-gray-600">Cancelar</button>
              <button onClick={() => { onDeleteData(); setConfirm(null); }} className="flex-1 rounded-full bg-nfyellow py-2 text-xs font-black text-nfblue-dark">Sim, apagar</button>
            </div>
          </div>
        )}

        {confirm === 'conta' && (
          <div className="rounded-2xl border-2 border-nfred bg-nfred-light p-4">
            <p className="text-sm font-extrabold text-nfred-dark">Apagar a conta para sempre?</p>
            <p className="mt-1 text-xs text-gray-600">Perde os anúncios, mensagens e histórico. Não dá para voltar atrás.</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setConfirm(null)} className="flex-1 rounded-full border border-gray-300 bg-white py-2 text-xs font-bold text-gray-600">Cancelar</button>
              <button onClick={() => { onDeleteAccount(); setConfirm(null); }} className="flex-1 rounded-full bg-nfred py-2 text-xs font-black text-white">Apagar conta</button>
            </div>
          </div>
        )}

        <p className="flex items-center justify-center gap-1.5 pt-2 text-center text-[11px] text-gray-400">
          <ShieldCheck size={13} className="text-nfgreen" />
          NoFeira protege os teus dados conforme a lei da Guiné-Bissau
        </p>
      </div>
    </div>
  );
}
