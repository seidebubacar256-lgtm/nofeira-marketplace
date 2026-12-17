import { useState } from 'react';
import { ArrowLeft, Bell, CheckCheck, MessageCircle, Package, ShieldAlert } from 'lucide-react';

interface Notif {
  id: string;
  icon: 'sale' | 'msg' | 'security';
  title: string;
  body: string;
  time: string;
}

const INITIAL: Notif[] = [
  { id: 'n1', icon: 'sale', title: 'Vendeste Arroz! Prepara a entrega!', body: 'O comprador já pagou. O dinheiro está guardado no NoFeira até entregares.', time: 'há 5 min' },
  { id: 'n2', icon: 'msg', title: 'Tens mensagem nova', body: '@loja_sulaiman respondeu ao teu chat.', time: 'há 20 min' },
  { id: 'n3', icon: 'security', title: 'Dica de segurança', body: 'Nunca pagues fora do NoFeira. Usa sempre Orange Money com proteção.', time: 'ontem' },
];

export default function NotificationsScreen({ onBack }: { onBack: () => void }) {
  const [notifs, setNotifs] = useState(INITIAL);

  const icons = { sale: Package, msg: MessageCircle, security: ShieldAlert };
  const colors = { sale: 'bg-nfgreen-light text-nfgreen-dark', msg: 'bg-nfblue-light text-nfblue', security: 'bg-nfred-light text-nfred-dark' };

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="sticky top-0 z-30 flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="flex items-center gap-2 text-lg font-black text-white">
          <Bell size={18} /> Notificações
        </h1>
        <button
          onClick={() => setNotifs(notifs.map((n) => ({ ...n, read: true })))}
          className="ml-auto flex items-center gap-1 text-[11px] font-bold text-white/90"
        >
          <CheckCheck size={14} /> Marcar lidas
        </button>
      </header>

      <div className="mx-auto max-w-lg space-y-2 p-4">
        {notifs.map((n) => {
          const Icon = icons[n.icon];
          return (
            <div key={n.id} className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${colors[n.icon]}`}>
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold leading-snug">{n.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-500">{n.body}</p>
                <p className="mt-1 text-[10px] text-gray-400">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
