import { useState } from 'react';
import { Link2, Share2, X } from 'lucide-react';

export const APP_LINK = 'https://nofeira-marketplace-xwy1.bolt.host';
export const APP_SHARE_TEXT = `Baixa o NoFeira! Compra e vende em Bissau, sem sair de casa! 5 primeiras vendas grátis! Link: ${APP_LINK}`;

export async function copyText(t: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = t;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

type Target = 'wa' | 'fb' | 'msj' | 'ig' | 'tt' | 'copy';

/** Botões reais de partilha: cada um abre o site/app de verdade. */
export function ShareLinks({ text, url, onDone }: { text: string; url: string; onDone?: () => void }) {
  const [msg, setMsg] = useState('');

  const go = async (t: Target) => {
    const enc = encodeURIComponent(text);
    const eu = encodeURIComponent(url);
    if (t === 'wa') {
      window.open(`https://wa.me/?text=${enc}`, '_blank');
      onDone?.();
    } else if (t === 'fb') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${eu}&quote=${enc}`, '_blank');
      onDone?.();
    } else if (t === 'msj') {
      await copyText(text);
      window.open('fb-messenger://share/?link=' + eu, '_self');
      setMsg('Link copiado — cola na conversa do Messenger.');
    } else if (t === 'ig') {
      await copyText(text);
      window.open('https://www.instagram.com/', '_blank');
      setMsg('Link copiado — cola na bio ou conversa do Instagram.');
    } else if (t === 'tt') {
      await copyText(text);
      window.open('https://www.tiktok.com/', '_blank');
      setMsg('Link copiado — cola no TikTok.');
    } else {
      const ok = await copyText(url);
      setMsg(ok ? 'Link copiado!' : `Segura o link: ${url}`);
      if (ok) onDone?.();
    }
  };

  const btns: { id: Target; label: string; bg: string; short: string }[] = [
    { id: 'wa', label: 'WhatsApp', bg: 'bg-green-500', short: 'WA' },
    { id: 'fb', label: 'Facebook', bg: 'bg-blue-600', short: 'FB' },
    { id: 'msj', label: 'Messenger', bg: 'bg-sky-500', short: 'MS' },
    { id: 'ig', label: 'Instagram', bg: 'bg-pink-500', short: 'IG' },
    { id: 'tt', label: 'TikTok', bg: 'bg-gray-900', short: 'TT' },
    { id: 'copy', label: 'Copiar Link', bg: 'bg-nfblue', short: '🔗' },
  ];

  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {btns.map((b) => (
          <button key={b.id} onClick={() => go(b.id)} className="flex flex-col items-center gap-1.5">
            <span className={`flex h-12 w-12 items-center justify-center rounded-full text-xs font-black text-white ${b.bg}`}>
              {b.short}
            </span>
            <span className="text-[10px] font-bold text-gray-600">{b.label}</span>
          </button>
        ))}
      </div>
      {msg && <p className="mt-3 text-center text-xs font-bold text-nfgreen">{msg}</p>}
    </div>
  );
}

/** Botão de partilha: usa o menu do telefone (navigator.share) e, se não houver, abre o painel. */
export default function ShareButton({
  text,
  url,
  className,
  children,
}: {
  text: string;
  url: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const share = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'NoFeira', text, url });
        return;
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
      }
    }
    setOpen(true);
  };

  return (
    <>
      <button onClick={share} className={className}>
        {children ?? (
          <>
            <Share2 size={18} /> Partilhar
          </>
        )}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={() => setOpen(false)}>
          <div
            className="w-full max-w-lg rounded-t-3xl bg-white p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="flex items-center gap-2 text-base font-black">
                <Share2 size={17} className="text-nfblue" /> Partilhar NoFeira
              </p>
              <button onClick={() => setOpen(false)} aria-label="Fechar" className="text-gray-400">
                <X size={20} />
              </button>
            </div>
            <ShareLinks text={text} url={url} onDone={() => setOpen(false)} />
            <p className="mt-4 flex items-center justify-center gap-1 text-center text-[10px] text-gray-400">
              <Link2 size={11} /> {url}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
