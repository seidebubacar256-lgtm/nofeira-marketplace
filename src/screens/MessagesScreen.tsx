import { ArrowLeft, MessageCircle } from 'lucide-react';
import { ADS, type Thread } from '@/data';

interface Props {
  threads: Thread[];
  onBack: () => void;
  onOpen: (id: string) => void;
}

export default function MessagesScreen({ threads, onBack, onOpen }: Props) {
  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 bg-nfgreen px-4 py-3.5 shadow-md">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
          <h1 className="text-lg font-black text-white">Mensagens</h1>
        </div>
      </header>

      <div className="mx-auto max-w-lg p-4">
        {threads.length === 0 ? (
          <div className="mt-20 text-center">
            <MessageCircle size={48} className="mx-auto text-gray-300" />
            <p className="mt-4 font-bold text-gray-500">Ainda sem mensagens</p>
            <p className="mt-1 text-sm text-gray-400">Quando contactares um vendedor, o chat aparece aqui.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {threads.map((t) => {
              const last = t.messages[t.messages.length - 1];
              const ad = ADS.find((a) => a.seller === t.seller);
              return (
                <button
                  key={t.id}
                  onClick={() => onOpen(t.id)}
                  className="flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left shadow-sm transition-transform active:scale-[0.98]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-nfgreen-light text-sm font-black text-nfgreen-dark">
                    {t.seller.charAt(1).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold">{t.seller}</p>
                    <p className="truncate text-xs text-gray-500">{last.text}</p>
                    {ad && <p className="mt-0.5 truncate text-[10px] font-semibold text-nfblue">Sobre: {ad.name}</p>}
                  </div>
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-nfred px-1 text-[10px] font-black text-white">
                    {t.messages.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
