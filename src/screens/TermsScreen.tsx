import { FileText } from 'lucide-react';
import { TERMS_PRIVACY, TERMS_USE } from '@/data';

export default function TermsScreen({ mode, onBack }: { mode: 'uso' | 'privacidade'; onBack: () => void }) {
  const items = mode === 'uso' ? TERMS_USE : TERMS_PRIVACY;
  const title = mode === 'uso' ? 'Termos de Uso' : 'Política de Privacidade';

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="flex items-center gap-2 text-lg font-black text-white">
          <FileText size={18} /> {title}
        </h1>
      </header>

      <div className="mx-auto max-w-lg space-y-3 p-4">
        {items.map((it) => (
          <div key={it.t} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-black text-nfblue">{it.t}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{it.d}</p>
          </div>
        ))}
        <p className="pt-2 text-center text-[11px] text-gray-400">
          NoFeira — A feira digital da Guiné-Bissau. Última atualização: hoje.
        </p>
      </div>
    </div>
  );
}
