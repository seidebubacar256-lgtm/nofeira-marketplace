import { useState } from 'react';
import { ArrowLeft, BadgeCheck, Crown, Heart, ShieldCheck, Star } from 'lucide-react';
import Flag from '@/components/Flag';
import { FOUNDER } from '@/data';

const FOUNDER_IMG = 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&h=300&w=300';

export default function AboutScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      <header className="flex items-center gap-3 bg-nfgreen px-4 py-3.5 shadow-md">
        <button onClick={onBack} aria-label="Voltar" className="text-xl font-bold text-white">‹</button>
        <h1 className="text-lg font-black text-white">Sobre Nós</h1>
        <Flag className="ml-auto h-4 w-6 text-base" />
      </header>

      <div className="mx-auto max-w-lg p-4">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-lg font-black leading-relaxed text-orange-500">
            O NoFeira foi criado e fundado por Bubacar Seide, em Bissau, Guiné-Bissau, para ajudar todos
            os guineenses e vendedores do Mercado de Bandim a vender os seus produtos de forma fácil e
            sem complicação.
          </p>
        </div>

        <div className="mt-4 rounded-2xl bg-white p-5 text-center shadow-sm">
          <div className="relative mx-auto h-20 w-20">
            <img src={FOUNDER_IMG} alt="Bubacar Seide" className="h-20 w-20 rounded-full object-cover" />
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-nfyellow shadow">
              <Crown size={15} className="text-nfblue-dark" fill="currentColor" />
            </span>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-lg font-black">
            {FOUNDER.name}
            <BadgeCheck size={17} className="text-nfblue" />
          </p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-nfyellow px-3 py-1 text-[11px] font-black text-nfblue-dark">
            <Crown size={12} fill="currentColor" /> FUNDADOR — Dono do NoFeira
          </span>
          <p className="mt-2 text-xs text-gray-500">{FOUNDER.handle} · {FOUNDER.region}, Guiné-Bissau</p>
          <div className="mt-3 flex items-center justify-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} size={15} className="text-nfyellow" fill="currentColor" />
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <Heart size={20} className="mx-auto text-nfred" fill="currentColor" />
            <p className="mt-1.5 text-xs font-bold text-gray-600">Feito para vendedores do Mercado de Bandim</p>
          </div>
          <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
            <ShieldCheck size={20} className="mx-auto text-nfgreen" />
            <p className="mt-1.5 text-xs font-bold text-gray-600">Dinheiro protegido em cada compra</p>
          </div>
        </div>
      </div>
    </div>
  );
}
