import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ADS,
  FOUNDER,
  GMAIL_REGEX,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_THREADS,
  hashPass,
  posOf,
  type Ad,
  type AppSettings,
  type CartItem,
  type Coupon,
  type GeoPos,
  type Notification,
  type Order,
  type Review,
  type Thread,
  type UserAccount,
} from '@/data';

const KEYS = {
  users: 'nofeira_users',
  session: 'nofeira_session',
  ads: 'nofeira_ads',
  threads: 'nofeira_threads',
  reviews: 'nofeira_reviews',
  coupons: 'nofeira_coupons',
  orders: 'nofeira_orders',
  favs: 'nofeira_favs',
  cart: 'nofeira_cart',
  settings: 'nofeira_settings',
  ownerOrange: 'nofeira_owner_orange',
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* armazenamento cheio: ignora silenciosamente */
  }
}

const DEFAULT_SETTINGS: AppSettings = {
  notifsOn: true,
  lang: 'pt',
  hidePhone: false,
  hideAddress: true,
  hideBirthday: true,
  numberVisibility: 'compradores',
};

const DEFAULT_ADS: Ad[] = ADS.map((a) => ({ ...a, paused: false, featured: false, sales: 0, ownerGmail: 'nofeira.oficial@gmail.com' }));

export interface CartEntry extends CartItem {
  ad: Ad;
}

export function useNoFeira() {
  const [users, setUsers] = useState<UserAccount[]>(() => load(KEYS.users, []));
  const [sessionId, setSessionId] = useState<string | null>(() => load<string | null>(KEYS.session, null));
  const [ads, setAds] = useState<Ad[]>(() => load(KEYS.ads, DEFAULT_ADS));
  const [threads, setThreads] = useState<Thread[]>(() => load(KEYS.threads, INITIAL_THREADS));
  const [reviews, setReviews] = useState<Review[]>(() => load(KEYS.reviews, INITIAL_REVIEWS));
  const [coupons, setCoupons] = useState<Coupon[]>(() => load(KEYS.coupons, INITIAL_COUPONS));
  const [orders, setOrders] = useState<Order[]>(() => load(KEYS.orders, []));
  const [favs, setFavs] = useState<string[]>(() => load(KEYS.favs, []));
  const [cart, setCart] = useState<CartItem[]>(() => load(KEYS.cart, []));
  const [settings, setSettings] = useState<AppSettings>(() => load(KEYS.settings, DEFAULT_SETTINGS));
  const [ownerOrange, setOwnerOrange] = useState<string>(() => load<string>(KEYS.ownerOrange, FOUNDER.orange));
  const [notifs, setNotifs] = useState<Notification[]>([]);
  const [notifCount, setNotifCount] = useState(0);

  // Guardar tudo para sempre: cada mudança vai para o localStorage
  useEffect(() => save(KEYS.users, users), [users]);
  useEffect(() => save(KEYS.session, sessionId), [sessionId]);
  useEffect(() => save(KEYS.ads, ads), [ads]);
  useEffect(() => save(KEYS.threads, threads), [threads]);
  useEffect(() => save(KEYS.reviews, reviews), [reviews]);
  useEffect(() => save(KEYS.coupons, coupons), [coupons]);
  useEffect(() => save(KEYS.orders, orders), [orders]);
  useEffect(() => save(KEYS.favs, favs), [favs]);
  useEffect(() => save(KEYS.cart, cart), [cart]);
  useEffect(() => save(KEYS.settings, settings), [settings]);
  useEffect(() => save(KEYS.ownerOrange, ownerOrange), [ownerOrange]);

  const account = useMemo(() => users.find((u) => u.id === sessionId) ?? null, [users, sessionId]);
  const isOwner = account?.gmail === 'nofeira.oficial@gmail.com' || account?.name === FOUNDER.name;

  const pushNotif = useCallback((title: string, body: string, icon: Notification['icon'] = 'msg') => {
    setNotifs((n) => [{ id: `n${Date.now()}`, icon, title, body, time: 'agora', read: false }, ...n]);
    setNotifCount((c) => c + 1);
  }, []);

  /* ===== CONTAS ===== */
  const signup = useCallback(
    (data: { name: string; gmail: string; phone: string; pass: string; isStore: boolean; storeName?: string; region: string; bairro: string; photo?: string; lat?: number; lng?: number }): string | null => {
      const gmail = data.gmail.trim().toLowerCase();
      if (!GMAIL_REGEX.test(gmail)) return 'Coloca um Gmail válido, ex: nome@gmail.com';
      if (users.some((u) => u.gmail === gmail)) return 'Este Gmail já está a ser usado';
      if (data.pass.length < 6) return 'A palavra-passe precisa de 6 caracteres ou mais';
      if (!data.name.trim() || !data.phone.trim() || !data.region || !data.bairro.trim()) return 'Preenche todos os campos';
      const user: UserAccount = {
        id: `u${Date.now()}`,
        name: data.name.trim(),
        gmail,
        phone: data.phone.trim(),
        passHash: hashPass(data.pass),
        isStore: data.isStore,
        storeName: data.isStore ? data.storeName?.trim() || 'Minha Loja' : undefined,
        photo: data.photo,
        region: data.region,
        bairro: data.bairro.trim(),
        lat: data.lat,
        lng: data.lng,
        salesCount: 0,
        joinedAt: new Date().toISOString(),
        blocked: false,
      };
      setUsers((u) => [...u, user]);
      setSessionId(user.id);
      return null;
    },
    [users]
  );

  const login = useCallback(
    (gmail: string, pass: string): string | null => {
      const g = gmail.trim().toLowerCase();
      const user = users.find((u) => u.gmail === g);
      if (!user || user.passHash !== hashPass(pass)) return 'Gmail ou palavra-passe errada';
      if (user.blocked) return 'Conta bloqueada. Fala com o NoFeira.';
      setSessionId(user.id);
      return null;
    },
    [users]
  );

  const logout = useCallback(() => setSessionId(null), []);

  const deleteAccount = useCallback(() => {
    if (!sessionId) return;
    setUsers((u) => u.filter((x) => x.id !== sessionId));
    setSessionId(null);
    setFavs([]);
    setCart([]);
    setOrders([]);
  }, [sessionId]);

  const updateAccount = useCallback(
    (patch: Partial<UserAccount>) => {
      if (!sessionId) return;
      setUsers((u) => u.map((x) => (x.id === sessionId ? { ...x, ...patch } : x)));
    },
    [sessionId]
  );

  /* ===== ANÚNCIOS ===== */
  const myStoreBlocked = useMemo(() => {
    if (!account?.isStore) return false;
    if (account.paidUntil && new Date(account.paidUntil) > new Date()) return false;
    return account.salesCount >= 5;
  }, [account]);

  const publishAd = useCallback(
    (data: Partial<Ad> & { name: string; price: number }): string | null => {
      if (!account) return 'Precisas de conta para publicar';
      if (myStoreBlocked) return 'Paga os 500 CFA para continuar a vender este mês';
      if (account.isStore && !account.orangeNumber?.trim()) return 'Coloca o teu número Orange Money para receberes vendas';
      if (!data.images?.length && !data.image) return 'Adiciona pelo menos 1 foto';
      const ad: Ad = {
        ...data,
        id: `n${Date.now()}`,
        location: `${data.region ?? account.region} - ${data.bairro ?? account.bairro}`,
        region: data.region ?? account.region,
        bairro: data.bairro ?? account.bairro,
        seller: account.isStore ? `@${account.storeName?.replace(/\s+/g, '').toLowerCase()}` : `@${account.name.split(' ')[0].toLowerCase()}`,
        sellerUserId: account.id,
        ownerGmail: account.gmail,
        date: new Date().toLocaleDateString('pt-PT').slice(0, 5),
        paused: false,
        featured: false,
        sales: 0,
        rating: 0,
        verified: account.isStore,
      } as Ad;
      setAds((a) => [ad, ...a]);
      pushNotif('Anúncio publicado!', `${ad.name} já está visível na feira.`, 'sale');
      return null;
    },
    [account, myStoreBlocked, pushNotif]
  );

  const updateAd = useCallback((id: string, patch: Partial<Ad>) => {
    setAds((a) => a.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  }, []);

  const deleteAd = useCallback((id: string) => {
    setAds((a) => a.filter((x) => x.id !== id));
  }, []);

  const myAds = useMemo(() => (account ? ads.filter((a) => a.sellerUserId === account.id) : []), [ads, account]);
  const visibleAds = useMemo(() => ads.filter((a) => !a.paused), [ads]);
  const featuredAds = useMemo(() => visibleAds.filter((a) => a.featured), [visibleAds]);

  const toggleFeatured = useCallback(
    (id: string): string | null => {
      if (!isOwner) return 'Só o NoFeira pode colocar em Destaque';
      const ad = ads.find((a) => a.id === id);
      setAds((a) => a.map((x) => (x.id === id ? { ...x, featured: !x.featured } : x)));
      return null;
    },
    [ads, isOwner]
  );

  /* ===== CARRINHO ===== */
  const toggleFav = useCallback((id: string) => {
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }, []);

  const addToCart = useCallback((adId: string, size?: string, color?: string) => {
    setCart((c) => {
      const existing = c.find((x) => x.adId === adId && x.size === size && x.color === color && !x.savedForLater);
      if (existing) return c.map((x) => (x === existing ? { ...x, qty: x.qty + 1 } : x));
      return [...c, { adId, qty: 1, size, color }];
    });
  }, []);

  const setQty = useCallback((adId: string, size: string | undefined, color: string | undefined, delta: number) => {
    setCart((c) =>
      c
        .map((x) => (x.adId === adId && x.size === size && x.color === color && !x.savedForLater ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  }, []);

  const removeItem = useCallback((adId: string, size?: string, color?: string) => {
    setCart((c) => c.filter((x) => !(x.adId === adId && x.size === size && x.color === color)));
  }, []);

  const toggleSaveForLater = useCallback((adId: string, size?: string, color?: string) => {
    setCart((c) => c.map((x) => (x.adId === adId && x.size === size && x.color === color ? { ...x, savedForLater: !x.savedForLater } : x)));
  }, []);

  const cartEntries: CartEntry[] = useMemo(
    () => cart.map((x) => ({ ...x, ad: ads.find((a) => a.id === x.adId)! })).filter((x) => x.ad),
    [cart, ads]
  );

  const subtotal = useMemo(
    () => cartEntries.filter((x) => !x.savedForLater).reduce((s, x) => s + x.ad.price * x.qty, 0),
    [cartEntries]
  );

  /* ===== COMPRAS (stock baixa de verdade, vendas sobem) ===== */
  const placeOrder = useCallback(
    (payment: 'orange' | 'cash', deliveryCost: number, couponCode: string): Order | null => {
      const items = cartEntries.filter((x) => !x.savedForLater);
      if (!items.length) return null;
      const c = coupons.find((x) => x.code === couponCode.toUpperCase());
      const discount = c ? (c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : Math.min(c.value, subtotal)) : 0;
      const total = Math.max(0, subtotal + deliveryCost - discount);

      // stock baixa de verdade
      setAds((a) =>
        a.map((ad) => {
          const item = items.find((x) => x.adId === ad.id);
          if (item) {
            const newStock = Math.max(0, (ad.stock ?? 1) - item.qty);
            return { ...ad, stock: newStock, sales: (ad.sales ?? 0) + item.qty };
          }
          return ad;
        })
      );

      // vendas +1 na loja e contam para os 5 grátis
      const sellerIds = [...new Set(items.map((x) => x.ad.sellerUserId).filter(Boolean))];
      setUsers((u) =>
        u.map((usr) => (sellerIds.includes(usr.id) ? { ...usr, salesCount: usr.salesCount + 1 } : usr))
      );

      const order: Order = {
        id: `ENC-${Date.now().toString().slice(-6)}`,
        items: items.map((x) => ({ adId: x.adId, qty: x.qty, size: x.size, color: x.color })),
        total,
        deliveryCost,
        discount,
        payment,
        statusIndex: 0,
        createdAt: new Date().toLocaleDateString('pt-PT'),
        protected: true,
      };
      setOrders((o) => [order, ...o]);
      setCart((c2) => c2.filter((x) => x.savedForLater));
      pushNotif('Vendeste! Prepara a entrega!', `Nova encomenda ${order.id} · ${total} CFA`, 'sale');
      return order;
    },
    [cartEntries, coupons, subtotal, pushNotif]
  );

  const advanceOrder = useCallback((orderId: string) => {
    setOrders((o) => o.map((x) => (x.id === orderId ? { ...x, statusIndex: Math.min(4, x.statusIndex + 1) } : x)));
  }, []);

  const requestReturn = useCallback((orderId: string, reason: string) => {
    setOrders((o) => o.map((x) => (x.id === orderId ? { ...x, returnReason: reason } : x)));
  }, []);

  const rateOrder = useCallback((orderId: string) => {
    setOrders((o) => o.map((x) => (x.id === orderId ? { ...x, rated: true } : x)));
  }, []);

  const addReview = useCallback((r: Review) => setReviews((prev) => [r, ...prev]), []);

  /* ===== PAGAMENTO DE ASSINATURA 500 CFA ===== */
  const paySubscription = useCallback(() => {
    if (!account) return;
    const until = new Date();
    until.setDate(until.getDate() + 30);
    updateAccount({ paidUntil: until.toISOString().split('T')[0] });
    pushNotif('Assinatura paga!', 'Já podes vender este mês todo. Boa!', 'sale');
  }, [account, updateAccount, pushNotif]);

  /* ===== CHAT ===== */
  const startThread = useCallback(
    (seller: string) => {
      let t = threads.find((x) => x.seller === seller);
      if (!t) {
        t = { id: `t${Date.now()}`, seller, messages: [] };
        setThreads((prev) => [t!, ...prev]);
      }
      return t.id;
    },
    [threads]
  );

  const sendMessage = useCallback((threadId: string, msg: Partial<Thread['messages'][0]>) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, { from: 'me' as const, ...msg }] } : t))
    );
    setTimeout(() => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    from: 'them' as const,
                    text: msg.text ? `Recebi: "${msg.text}". Já respondo já!` : 'Recebi! Já vejo e digo algo.',
                  },
                ],
              }
            : t
        )
      );
      setNotifCount((c) => c + 1);
    }, 1200);
  }, []);

  /* ===== CUPÕES ===== */
  const addCoupon = useCallback((c: Coupon) => setCoupons((prev) => [...prev, c]), []);
  const removeCoupon = useCallback((code: string) => setCoupons((prev) => prev.filter((x) => x.code !== code)), []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => setSettings((s) => ({ ...s, ...patch })), []);

  const setOwnerNumber = useCallback((n: string) => setOwnerOrange(n), []);

  const signupHashFor = useCallback((p: string) => hashPass(p), []);

  const markNotifsRead = useCallback(() => {
    setNotifs((n) => n.map((x) => ({ ...x, read: true })));
    setNotifCount(0);
  }, []);

  const wipeData = useCallback(() => {
    setFavs([]);
    setCart([]);
    setOrders([]);
  }, []);

  return {
    // contas
    users, account, isOwner, signup, login, logout, deleteAccount, updateAccount,
    // anúncios
    ads, visibleAds, featuredAds, myAds, publishAd, updateAd, deleteAd, toggleFeatured,
    myStoreBlocked,
    // carrinho
    favs, toggleFav, cart, cartEntries, addToCart, setQty, removeItem, toggleSaveForLater, subtotal,
    placeOrder, orders, advanceOrder, requestReturn, rateOrder, addReview,
    // chat
    threads, startThread, sendMessage,
    // outros
    reviews, coupons, addCoupon, removeCoupon,
    settings, updateSettings,
    ownerOrange, setOwnerNumber, signupHashFor,
    notifs, notifCount, pushNotif, markNotifsRead, wipeData,
    // posição do utilizador
    myPos: account ? posOf(account.region, account.lat, account.lng) : (null as GeoPos | null),
  };
}

export type NoFeiraState = ReturnType<typeof useNoFeira>;
