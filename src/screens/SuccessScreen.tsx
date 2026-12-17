import { useState } from 'react';
import { CheckCircle2, PartyPopper } from 'lucide-react';

export default function SuccessScreen({ type, onHome }: { type: 'post' | 'checkout'; onHome: () => void }) {
  const [checked, setChecked] = useState(false);

  const isPost = type === 'post';
  const title = isPost ? 'Anúncio publicado!' : 'Pedido feito!';
  const text = isPost
    ? 'O teu anúncio está a ser verificado e vai aparecer na feeder em minutos. Os compradores já podem ver as tuas fotos.'
    : 'O vendedor vai confirmar o pedido pelo chat. Vais receber as instruções de pagamento por Orange Money no telemóvel.';

  const confirm = () => {
    setChecked(true);
    setTimeout(onHome, 700);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6 text-center">
      {checked ? (
        <CheckCircle2 size={72} className="text-nfgreen" />
      ) : (
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-nfyellow-light">
          <PartyPopper size={48} className="text-nfyellow-dark" />
        </div>
      )}
      <h1 className="mt-6 text-2xl font-black text-gray-800">{title}</h1>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-500">{text}</p>
      <button
        onClick={confirm}
        className="mt-8 w-full max-w-xs rounded-full bg-nfred py-3.5 text-sm font-extrabold text-white shadow-md shadow-nfred/30 transition-transform active:scale-95"
      >
        {checked ? 'A voltar...' : 'Perfeito, voltar ao início'}
      </button>
    </div>
  );
}
