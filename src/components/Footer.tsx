import { Download, Flag as FlagIcon } from 'lucide-react';
import Flag from '@/components/Flag';

export default function Footer({ onInstall }: { onInstall: () => void }) {
  return (
    <footer className="mt-8 border-t border-gray-200 bg-white px-4 py-6">
      <div className="mx-auto max-w-lg text-center">
        <p className="flex items-center justify-center gap-1.5 text-sm font-extrabold text-gray-800">
          NoFeira — A feira digital da Guiné-Bissau <Flag className="h-3.5 w-5" />
        </p>
        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          Compre e venda em CFA, com pagamento Orange Money e entrega em Bissau.
        </p>
        <div className="mt-3 flex items-center justify-center gap-4 text-xs font-bold text-nfblue">
          <button className="hover:underline">Privacidade</button>
          <button className="hover:underline">Termos</button>
          <button className="hover:underline">Devoluções</button>
        </div>
        <button
          onClick={onInstall}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-nfyellow py-3 text-sm font-black text-nfblue-dark shadow transition-transform active:scale-95"
        >
          <Download size={16} /> BAIXAR APP — Instalar no Telemóvel
        </button>
        <p className="mt-4 flex items-center justify-center gap-1 text-[10px] text-gray-300">
          <FlagIcon size={10} /> Feito na Guiné-Bissau
        </p>
      </div>
    </footer>
  );
}
