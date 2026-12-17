import { useRef, useState } from 'react';
import { CATEGORIES, FOUNDER, orangeUssd, type Ad } from '@/data';
import { useNoFeira } from '@/state';
import BottomNav from '@/components/BottomNav';
import AdDetail from '@/components/AdDetail';
import Chat from '@/components/Chat';
import HomeScreen from '@/screens/HomeScreen';
import SearchScreen from '@/screens/SearchScreen';
import StoresScreen from '@/screens/StoresScreen';
import MessagesScreen from '@/screens/MessagesScreen';
import AccountScreen from '@/screens/AccountScreen';
import AuthScreen from '@/screens/AuthScreen';
import CartScreen from '@/screens/CartScreen';
import PostScreen from '@/screens/PostScreen';
import MyAdsScreen from '@/screens/MyAdsScreen';
import ListScreen from '@/screens/ListScreen';
import OrdersScreen from '@/screens/OrdersScreen';
import OwnerPanelScreen from '@/screens/OwnerPanelScreen';
import AboutScreen from '@/screens/AboutScreen';
import NotificationsScreen from '@/screens/NotificationsScreen';
import SecurityScreen from '@/screens/SecurityScreen';
import SettingsScreen from '@/screens/SettingsScreen';
import PrivacyScreen from '@/screens/PrivacyScreen';
import SupportScreen from '@/screens/SupportScreen';
import TermsScreen from '@/screens/TermsScreen';
import SuccessScreen from '@/screens/SuccessScreen';
import { APP_LINK, APP_SHARE_TEXT } from '@/components/ShareButtons';

type Screen =
  | { name: 'home' }
  | { name: 'search'; query?: string }
  | { name: 'lojas' }
  | { name: 'mensagens' }
  | { name: 'conta' }
  | { name: 'carrinho' }
  | { name: 'favoritos' }
  | { name: 'auth'; mode: 'login' | 'signup' }
  | { name: 'anunciar'; editingAd?: Ad | null }
  | { name: 'detalhe'; ad: Ad }
  | { name: 'chat'; threadId: string }
  | { name: 'lista'; title: string; ads: Ad[] }
  | { name: 'meusads' }
  | { name: 'encomendas' }
  | { name: 'painel'; mode: 'store' | 'owner' }
  | { name: 'sobre' }
  | { name: 'notificacoes' }
  | { name: 'seguranca' }
  | { name: 'definicoes' }
  | { name: 'privacidade' }
  | { name: 'apoio' }
  | { name: 'termos'; mode: 'uso' | 'privacidade' }
  | { name: 'sucesso'; type: 'post' | 'checkout' };

export default function App() {
  const state = useNoFeira();
  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  const navTab = ['home', 'lojas', 'anunciar', 'mensagens', 'conta'].includes(screen.name)
    ? screen.name === 'anunciar'
      ? 'anunciar'
      : screen.name === 'home'
        ? 'inicio'
        : screen.name
    : null;

  const openAd = (ad: Ad) => setScreen({ name: 'detalhe', ad });

  const openAdById = (id: string) => {
    const ad = state.ads.find((a) => a.id === id);
    if (ad) setScreen({ name: 'detalhe', ad });
  };

  const goChat = (seller: string) => {
    const id = state.startThread(seller);
    setScreen({ name: 'chat', threadId: id });
  };

  /* Pagamento Orange Money de verdade: abre com número + valor preenchidos */
  const paidRef = useRef<(() => void) | null>(null);
  const openOrangePay = (number: string, amount: number, onPaid?: () => void) => {
    if (!number?.trim()) {
      alert('Sem número Orange Money. Coloca o teu número primeiro.');
      return;
    }
    paidRef.current = onPaid ?? null;
    window.open(`tel:${orangeUssd(number, amount)}`, '_self');
    setTimeout(() => {
      paidRef.current?.();
      paidRef.current = null;
    }, 2500);
  };

  let content: React.ReactNode = null;

  switch (screen.name) {
    case 'home':
      content = (
        <HomeScreen
          state={state}
          onOpenAd={openAd}
          onSearch={(q) => setScreen({ name: 'search', query: q })}
          onRegion={(r) =>
            setScreen({ name: 'lista', title: `Região ${r}`, ads: state.visibleAds.filter((a) => a.region === r) })
          }
          onCategory={(id) => {
            const cat = CATEGORIES.find((c) => c.id === id);
            setScreen({ name: 'lista', title: cat?.name ?? id, ads: state.visibleAds.filter((a) => a.category === id) });
          }}
          onPost={() => setScreen({ name: 'anunciar' })}
          onOpenCart={() => setScreen({ name: 'carrinho' })}
          onOpenFavs={() => setScreen({ name: 'favoritos' })}
          onOpenNotifs={() => { state.markNotifsRead(); setScreen({ name: 'notificacoes' }); }}
          onAbout={() => setScreen({ name: 'sobre' })}
        />
      );
      break;
    case 'search':
      content = (
        <SearchScreen
          state={state}
          initialQuery={screen.query}
          onBack={() => setScreen({ name: 'home' })}
          onOpenAd={openAd}
        />
      );
      break;
    case 'lojas':
      content = <StoresScreen onBack={() => setScreen({ name: 'home' })} onOpenAd={openAd} />;
      break;
    case 'mensagens':
      content = (
        <MessagesScreen
          threads={state.threads}
          onBack={() => setScreen({ name: 'home' })}
          onOpen={(id) => setScreen({ name: 'chat', threadId: id })}
        />
      );
      break;
    case 'conta':
      content = (
        <AccountScreen
          state={state}
          onOpenCart={() => setScreen({ name: 'carrinho' })}
          onOpenFavs={() => setScreen({ name: 'favoritos' })}
          onOpenMessages={() => setScreen({ name: 'mensagens' })}
          onOpenOrders={() => setScreen({ name: 'encomendas' })}
          onOpenPublish={() => setScreen({ name: 'anunciar' })}
          onOpenMyAds={() => setScreen({ name: 'meusads' })}
          onOpenStorePanel={() => setScreen({ name: 'painel', mode: 'store' })}
          onOpenOwnerPanel={() => setScreen({ name: 'painel', mode: 'owner' })}
          onOpenSecurity={() => setScreen({ name: 'seguranca' })}
          onOpenSettings={() => setScreen({ name: 'definicoes' })}
          onLogin={() => setScreen({ name: 'auth', mode: 'login' })}
          onSignup={() => setScreen({ name: 'auth', mode: 'signup' })}
          onOpenAd={openAdById}
        />
      );
      break;
    case 'auth':
      content = (
        <AuthScreen
          mode={screen.mode}
          onBack={() => setScreen({ name: 'conta' })}
          onSignup={(data) => {
            const err = state.signup(data);
            if (!err) setScreen({ name: 'conta' });
            return err;
          }}
          onLogin={(gmail, pass) => {
            const err = state.login(gmail, pass);
            if (!err) setScreen({ name: 'conta' });
            return err;
          }}
        />
      );
      break;
    case 'carrinho':
      content = (
        <CartScreen
          state={state}
          isLoggedIn={!!state.account}
          onBack={() => setScreen({ name: 'home' })}
          onOpenFavs={() => setScreen({ name: 'favoritos' })}
          onNeedLogin={() => setScreen({ name: 'auth', mode: 'login' })}
          onDone={() => setScreen({ name: 'sucesso', type: 'checkout' })}
        />
      );
      break;
    case 'favoritos':
      content = (
        <ListScreen
          title="Favoritos"
          ads={state.ads.filter((a) => state.favs.includes(a.id))}
          onBack={() => setScreen({ name: 'home' })}
          onOpenAd={openAd}
        />
      );
      break;
    case 'anunciar':
      content = (
        <PostScreen
          state={state}
          editingAd={screen.editingAd ?? null}
          onBack={() => setScreen({ name: 'home' })}
          onNeedLogin={() => setScreen({ name: 'auth', mode: 'signup' })}
          onPublished={(data, paid) => {
            if (screen.editingAd) {
              state.updateAd(screen.editingAd.id, data);
              setScreen({ name: 'meusads' });
            } else {
              const err = state.publishAd(data);
              if (err) { alert(err); return; }
              if (paid) {
                // o comprovativo fica à espera de aprovação no Painel do Dono
                setScreen({ name: 'sucesso', type: 'post' });
              } else {
                setScreen({ name: 'sucesso', type: 'post' });
              }
            }
          }}
          onOpenOrangePay={openOrangePay}
        />
      );
      break;
    case 'meusads':
      content = (
        <MyAdsScreen
          state={state}
          onBack={() => setScreen({ name: 'conta' })}
          onEdit={(ad) => setScreen({ name: 'anunciar', editingAd: ad })}
        />
      );
      break;
    case 'detalhe': {
      const ad = screen.ad;
      content = (
        <AdDetail
          ad={ad}
          state={state}
          reviews={state.reviews}
          onBack={() => setScreen({ name: 'home' })}
          onChat={() => goChat(ad.seller)}
          onBuyNow={() => {
            state.addToCart(ad.id);
            setScreen({ name: 'carrinho' });
          }}
          onAddCart={(size, color) => state.addToCart(ad.id, size, color)}
          onShare={(where) => {
            const text = `Olha isto no NoFeira! ${ad.name} - ${ad.price} CFA em ${ad.bairro ?? ad.location}! Link: ${APP_LINK}`;
            if (where === 'whatsapp') window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
            else if (where === 'facebook') window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(APP_LINK)}&quote=${encodeURIComponent(text)}`, '_blank');
            else navigator.clipboard?.writeText(text).then(() => alert('Link copiado!'));
          }}
          onReport={() => alert('Denúncia enviada. O dono do NoFeira vai analisar o anúncio. Obrigado por manteres a feira limpa!')}
          onPayOrange={openOrangePay}
        />
      );
      break;
    }
    case 'chat': {
      const thread = state.threads.find((t) => t.id === screen.threadId);
      content = thread ? (
        <Chat
          thread={thread}
          onBack={() => setScreen({ name: 'mensagens' })}
          onSend={(msg) => state.sendMessage(thread.id, msg)}
        />
      ) : null;
      break;
    }
    case 'lista':
      content = (
        <ListScreen
          title={screen.title}
          ads={screen.ads}
          onBack={() => setScreen({ name: 'home' })}
          onOpenAd={openAd}
        />
      );
      break;
    case 'encomendas':
      content = (
        <OrdersScreen
          state={state}
          onBack={() => setScreen({ name: 'conta' })}
          onAdvance={state.advanceOrder}
          onReturn={state.requestReturn}
          onRate={(orderId, stars, comment, photo) => {
            state.rateOrder(orderId);
            const order = state.orders.find((o) => o.id === orderId);
            const first = order?.items[0];
            if (first) {
              state.addReview({ id: `r${Date.now()}`, adId: first.adId, stars, comment, photo, author: state.account?.name ?? 'Utilizador' });
            }
          }}
        />
      );
      break;
    case 'painel':
      content = (
        <OwnerPanelScreen
          state={state}
          mode={screen.mode}
          onBack={() => setScreen({ name: 'conta' })}
          onOpenOrangePay={openOrangePay}
        />
      );
      break;
    case 'sobre':
      content = <AboutScreen onBack={() => setScreen({ name: 'home' })} />;
      break;
    case 'notificacoes':
      content = <NotificationsScreen onBack={() => setScreen({ name: 'home' })} />;
      break;
    case 'seguranca':
      content = (
        <SecurityScreen
          onBack={() => setScreen({ name: 'conta' })}
          onDeleteAccount={() => { state.deleteAccount(); setScreen({ name: 'home' }); }}
          onDeleteData={() => { state.wipeData(); setScreen({ name: 'home' }); }}
          onBlock={() => alert('Utilizador bloqueado. Já não te pode mandar mensagens.')}
          onReport={() => alert('Denúncia enviada ao dono do NoFeira. Obrigado!')}
        />
      );
      break;
    case 'definicoes':
      content = <SettingsScreen state={state} onBack={() => setScreen({ name: 'conta' })} />;
      break;
    case 'privacidade':
      content = <PrivacyScreen state={state} onBack={() => setScreen({ name: 'conta' })} />;
      break;
    case 'apoio':
      content = <SupportScreen onBack={() => setScreen({ name: 'home' })} />;
      break;
    case 'termos':
      content = <TermsScreen mode={screen.mode} onBack={() => setScreen({ name: 'conta' })} />;
      break;
    case 'sucesso':
      content = <SuccessScreen type={screen.type} onHome={() => setScreen({ name: 'home' })} />;
      break;
  }

  const showNav =
    navTab !== null &&
    screen.name !== 'chat' &&
    screen.name !== 'auth' &&
    screen.name !== 'detalhe' &&
    screen.name !== 'sucesso';

  return (
    <div className="mx-auto min-h-screen max-w-lg bg-gray-100">
      {content}
      {showNav && (
        <BottomNav
          active={navTab!}
          onNav={(tab) => {
            if (tab === 'anunciar') setScreen({ name: 'anunciar' });
            else if (tab === 'inicio') setScreen({ name: 'home' });
            else setScreen({ name: tab } as Screen);
          }}
          cartCount={state.cart.filter((c) => !c.savedForLater).length}
          favCount={state.favs.length}
        />
      )}
    </div>
  );
}
