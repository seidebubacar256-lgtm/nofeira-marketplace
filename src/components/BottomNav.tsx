import { Heart, Home, MessageCircle, Plus, Store, User } from 'lucide-react';

interface Props {
  active: string;
  onNav: (tab: string) => void;
  cartCount: number;
  favCount: number;
}

export default function BottomNav({ active, onNav, cartCount, favCount }: Props) {
  const items = [
    { id: 'inicio', icon: Home, label: 'Início' },
    { id: 'lojas', icon: Store, label: 'Lojas' },
    { id: 'anunciar', icon: Plus, label: 'Anunciar' },
    { id: 'mensagens', icon: MessageCircle, label: 'Mensagens' },
    { id: 'conta', icon: User, label: 'Conta' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex max-w-lg items-end justify-around px-2 pt-1.5 pb-1">
        {items.map((it) => {
          const isActive = active === it.id;
          if (it.id === 'anunciar') {
            return (
              <button
                key={it.id}
                onClick={() => onNav(it.id)}
                className="-mt-5 flex h-12 w-12 flex-col items-center justify-center rounded-full bg-nfred text-white shadow-lg shadow-nfred/40 transition-transform active:scale-90"
                aria-label="Anunciar"
              >
                <Plus size={26} strokeWidth={3} />
              </button>
            );
          }
          const Icon = it.icon;
          return (
            <button
              key={it.id}
              onClick={() => onNav(it.id)}
              className={`relative flex w-16 flex-col items-center gap-0.5 rounded-lg py-1 text-[10px] font-bold transition-colors ${
                isActive ? 'text-nfgreen' : 'text-gray-400'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              {it.id === 'inicio' && favCount > 0 && (
                <span className="absolute right-2.5 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-nfred px-0.5 text-[9px] text-white">
                  <Heart size={8} fill="white" />
                </span>
              )}
              <span>{it.label}</span>
              {isActive && <span className="h-1 w-5 rounded-full bg-nfgreen" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
