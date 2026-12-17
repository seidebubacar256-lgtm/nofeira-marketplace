import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '@/data';

export default function SupportScreen({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="flex items-center gap-2 text-lg font-black text-white">
          <HelpCircle size={18} /> Centro de Apoio
        </h1>
      </header>

      <div className="mx-auto max-w-lg space-y-4 p-4">
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {FAQ_ITEMS.map((f, i) => (
            <div key={f.q} className="border-b border-gray-100 last:border-0">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-2 px-4 py-3.5 text-left">
                <span className="flex-1 text-sm font-extrabold">{f.q}</span>
                <ChevronDown size={16} className={`shrink-0 text-gray-400 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && <p className="px-4 pb-4 text-sm leading-relaxed text-gray-600">{f.a}</p>}
            </div>
          ))}
        </div>

        <a
          href="https://wa.me/245955123456?text=Ol%C3%A1%20NoFeira%2C%20preciso%20de%20ajuda!"
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-green-500 py-4 text-base font-extrabold text-white shadow-md shadow-green-500/30 transition-transform active:scale-95"
        >
          <MessageCircle size={20} /> Falar com o NoFeira (WhatsApp)
        </a>
        <p className="text-center text-[11px] text-gray-400">Abre o WhatsApp de verdade com a mensagem pronta.</p>
      </div>
    </div>
  );
}
