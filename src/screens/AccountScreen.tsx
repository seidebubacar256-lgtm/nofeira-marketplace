import { useRef, useState } from 'react';
import {
  BadgeCheck, Camera, ChevronRight, Crown, Heart, LogOut, MessageCircle, Package, Plus,
  Settings, Shield, ShoppingBag, Store as StoreIcon, User, Wallet,
} from 'lucide-react';
import { FOUNDER, formatCFA } from '@/data';
import ShareButton, { APP_LINK, APP_SHARE_TEXT } from '@/components/ShareButtons';
import { Share2 } from 'lucide-react';
import type { NoFeiraState } from '@/state';

interface Props {
  state: NoFeiraState;
  onOpenCart: () => void;
  onOpenFavs: () => void;
  onOpenMessages: () => void;
  onOpenOrders: () => void;
  onOpenPublish: () => void;
  onOpenMyAds: () => void;
  onOpenStorePanel: () => void;
  onOpenOwnerPanel: () => void;
  onOpenSecurity: () => void;
  onOpenSettings: () => void;
  onLogin: () => void;
  onSignup: () => void;
  onOpenAd: (id: string) => void;
}

export default function AccountScreen({
  state, onOpenCart, onOpenFavs, onOpenMessages, onOpenOrders, onOpenPublish, onOpenMyAds,
  onOpenStorePanel, onOpenOwnerPanel, onOpenSecurity, onOpenSettings, onLogin, onSignup, onOpenAd,
}: Props) {
  const { account } = state;
  const [tab, setTab] = useState<'ads' | 'compras'>('ads');
  const fileRef = useRef<HTMLInputElement>(null);

  const isFounder = state.isOwner;
  const activeAds = state.myAds.filter((a) => !a.paused);
  const photoRef = fileRef;

  const pickPhoto = (f: File | undefined) => {
    if (!f || !account) return;
    const reader = new FileReader();
    reader.onload = () => state.updateAccount({ photo: reader.result as string });
    reader.readAsDataURL(f);
  };

  const statBoxes = [
    { label: 'Anúncios ativos', value: account ? activeAds.length : 0 },
    { label: 'Vendidos', value: account ? state.myAds.reduce((s, a) => s + (a.sales ?? 0), 0) : 0 },
    { label: 'Compras', value: state.orders.length },
  ];

  return (
    <div className="min-h-screen bg-gray-100 pb-24">
      <header className="bg-nfgreen px-4 pb-8 pt-6">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white text-nfgreen shadow-md">
              {account?.photo ? <img src={account.photo} alt="" className="h-full w-full object-cover" /> : <User size={30} />}
            </div>
            {account && (
              <button
                onClick={() => photoRef.current?.click()}
                className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-nfyellow text-nfblue-dark shadow"
                aria-label="Mudar foto"
              >
                <Camera size={14} />
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => pickPhoto(e.target.files?.[0])} />
          </div>
          <div className="flex-1">
            {account ? (
              <>
                <p className="flex items-center gap-1 text-lg font-black text-white">
                  {account.name}
                  {isFounder ? <Crown size={16} className="text-nfyellow" fill="currentColor" /> : <BadgeCheck size={15} className="text-nfyellow" />}
                </p>
                <p className="text-xs text-white/80">
                  {account.isStore ? account.storeName : `@${account.name.split(' ')[0].toLowerCase()}`} · {account.region} - {account.bairro}
                </p>
              </>
            ) : (
              <>
                <p className="text-lg font-black text-white">Bem-vindo ao NoFeira</p>
                <p className="text-xs text-white/80">Entra para vender e comprar com segurança</p>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-lg p-4">
        {!account ? (
          <div className="-mt-6 grid grid-cols-2 gap-3">
            <button onClick={onLogin} className="rounded-2xl bg-white py-4 text-sm font-extrabold text-nfgreen shadow-sm transition-transform active:scale-95">
              Entrar
            </button>
            <button onClick={onSignup} className="rounded-2xl bg-nfred py-4 text-sm font-extrabold text-white shadow-sm transition-transform active:scale-95">
              Criar Conta
            </button>
          </div>
        ) : (
          <div className="-mt-6 grid grid-cols-3 gap-2">
            {statBoxes.map((b) => (
              <div key={b.label} className="rounded-2xl bg-white p-3 text-center shadow-sm">
                <p className="text-xl font-black text-nfblue">{b.value}</p>
                <p className="text-[10px] font-semibold leading-tight text-gray-500">{b.label}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button onClick={onOpenFavs} className="flex items-center gap-2 rounded-2xl bg-white p-4 shadow-sm transition-transform active:scale-95">
            <Heart size={20} className="text-nfred" fill="currentColor" />
            <span className="text-sm font-bold">Favoritos</span>
            <span className="ml-auto text-sm font-black text-nfred">{state.favs.length}</span>
          </button>
          <button onClick={onOpenMessages} className="flex items-center gap-2 rounded-2xl bg-white p-4 shadow-sm transition-transform active:scale-95">
            <MessageCircle size={20} className="text-nfblue" />
            <span className="text-sm font-bold">Mensagens</span>
            <span className="ml-auto text-sm font-black text-nfblue">{state.notifCount}</span>
          </button>
        </div>

        <button
          onClick={onOpenPublish}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-nfred py-4 text-base font-extrabold text-white shadow-md shadow-nfred/30 transition-transform active:scale-95"
        >
          <Plus size={20} strokeWidth={3} /> Publicar Anúncio
        </button>

        {/* Partilhar o app — abre o menu do telemóvel de verdade */}
        <ShareButton
          text={APP_SHARE_TEXT}
          url={APP_LINK}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-nfblue py-4 text-base font-extrabold text-white shadow-md shadow-nfblue/30 transition-transform active:scale-95"
        >
          <Share2 size={20} /> Partilhar NoFeira
        </ShareButton>

        {/* Meus anúncios / Compras */}
        <div className="mt-4 rounded-2xl bg-white shadow-sm">
          <div className="flex border-b border-gray-100">
            {[
              { id: 'ads' as const, label: `Meus Anúncios (${account ? activeAds.length : 0})` },
              { id: 'compras' as const, label: `Compras (${state.orders.length})` },
            ].map((t2) => (
              <button key={t2.id} onClick={() => setTab(t2.id)}
                className={`flex-1 py-3 text-xs font-extrabold ${tab === t2.id ? 'border-b-2 border-nfgreen text-nfgreen' : 'text-gray-400'}`}>
                {t2.label}
              </button>
            ))}
          </div>
          <div className="p-4">
            {tab === 'ads' && (
              !account || activeAds.length === 0 ? (
                <div className="py-6 text-center">
                  <Package size={36} className="mx-auto text-gray-300" />
                  <p className="mt-3 text-sm font-semibold text-gray-400">Ainda não publicou anúncios ativos.</p>
                  <button onClick={onOpenPublish} className="mt-4 rounded-full bg-nfgreen px-6 py-2.5 text-xs font-extrabold text-white">
                    Publicar o primeiro
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {activeAds.slice(0, 3).map((ad) => (
                    <button key={ad.id} onClick={() => onOpenAd(ad.id)} className="flex w-full items-center gap-3 rounded-xl bg-gray-50 p-2.5 text-left">
                      <img src={ad.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{ad.name}</p>
                        <p className="text-sm font-black text-nfblue">{formatCFA(ad.price)}</p>
                      </div>
                      <ChevronRight size={15} className="text-gray-300" />
                    </button>
                  ))}
                  <button onClick={onOpenMyAds} className="w-full rounded-full border-2 border-nfgreen py-2.5 text-xs font-extrabold text-nfgreen">
                    Ver todos e editar
                  </button>
                </div>
              )
            )}
            {tab === 'compras' && (
              state.orders.length === 0 ? (
                <div className="py-6 text-center">
                  <ShoppingBag size={36} className="mx-auto text-gray-300" />
                  <p className="mt-3 text-sm font-semibold text-gray-400">Ainda não fez compras.</p>
                  <button onClick={onOpenCart} className="mt-4 rounded-full bg-nfblue px-6 py-2.5 text-xs font-extrabold text-white">
                    Ver carrinho
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {state.orders.map((o) => (
                    <button key={o.id} onClick={onOpenOrders} className="flex w-full items-center gap-3 rounded-xl bg-gray-50 p-2.5 text-left">
                      <Package size={20} className="text-nfgreen" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold">{o.id}</p>
                        <p className="text-xs text-gray-500">{o.items.length} artigo(s) · {formatCFA(o.total)}</p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-black text-white ${o.statusIndex >= 4 ? 'bg-nfgreen' : 'bg-nfyellow-dark'}`}>
                        {o.statusIndex >= 4 ? 'Entregue' : 'A caminho'}
                      </span>
                    </button>
                  ))}
                </div>
              )
            )}
          </div>
        </div>

        {/* Menu */}
        <div className="mt-4 divide-y divide-gray-100 rounded-2xl bg-white shadow-sm">
          {account?.isStore && (
            <button onClick={onOpenStorePanel} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
              <StoreIcon size={19} className="text-nfgreen" />
              <span className="flex-1 text-sm font-semibold">Painel da minha Loja</span>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          )}
          {isFounder && (
            <button onClick={onOpenOwnerPanel} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
              <Crown size={19} className="text-nfyellow-dark" fill="currentColor" />
              <span className="flex-1 text-sm font-semibold">Painel do Dono</span>
              <ChevronRight size={16} className="text-gray-300" />
            </button>
          )}
          <button onClick={onOpenMyAds} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <Package size={19} className="text-nfblue" />
            <span className="flex-1 text-sm font-semibold">Meus Anúncios (editar, pausar, apagar)</span>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
          <button onClick={onOpenOrders} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <Wallet size={19} className="text-nfblue" />
            <span className="flex-1 text-sm font-semibold">Seguir as minhas encomendas</span>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
          <button onClick={onOpenSettings} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <Settings size={19} className="text-gray-500" />
            <span className="flex-1 text-sm font-semibold">Definições</span>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
          <button onClick={onOpenSecurity} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
            <Shield size={19} className="text-nfred" />
            <span className="flex-1 text-sm font-semibold">Segurança e privacidade</span>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
        </div>

        {account && (
          <button onClick={state.logout} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-500 transition-transform active:scale-95">
            <LogOut size={16} /> Sair da conta
          </button>
        )}
      </div>
    </div>
  );
}
