import { useState, useEffect, useCallback, useMemo } from "react";
import type { Product, CartItem, Customer, Order, Coupon, OrderStatus } from "./data";
import { INITIAL_PRODUCTS, INITIAL_COUPONS, WILAYAS } from "./data";

const LS_KEY = "fixgo_store_v1";

export interface AppState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  coupons: Coupon[];
  activeCoupon: string | null;
  // UI
  page: string;        // current route
  currentProductId: number | null;
  cartOpen: boolean;
  searchQuery: string;
  activeCategory: string;
  // Admin
  adminAuthenticated: boolean;
}

function loadInitial(): AppState {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      return {
        products: parsed.products && parsed.products.length ? parsed.products : INITIAL_PRODUCTS,
        cart: parsed.cart || [],
        orders: parsed.orders || [],
        coupons: parsed.coupons && parsed.coupons.length ? parsed.coupons : INITIAL_COUPONS,
        activeCoupon: parsed.activeCoupon || null,
        page: "home",
        currentProductId: null,
        cartOpen: false,
        searchQuery: "",
        activeCategory: "all",
        adminAuthenticated: false,
      };
    }
  } catch {}
  return {
    products: INITIAL_PRODUCTS,
    cart: [],
    orders: [],
    coupons: INITIAL_COUPONS,
    activeCoupon: null,
    page: "home",
    currentProductId: null,
    cartOpen: false,
    searchQuery: "",
    activeCategory: "all",
    adminAuthenticated: false,
  };
}

export function useStore() {
  const [state, setState] = useState<AppState>(loadInitial);

  useEffect(() => {
    try {
      const persist = {
        products: state.products,
        cart: state.cart,
        orders: state.orders,
        coupons: state.coupons,
        activeCoupon: state.activeCoupon,
      };
      localStorage.setItem(LS_KEY, JSON.stringify(persist));
    } catch {}
  }, [state.products, state.cart, state.orders, state.coupons, state.activeCoupon]);

  // Navigation
  const navigate = useCallback((page: string, productId?: number) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setState((s) => ({ ...s, page, currentProductId: productId ?? null, cartOpen: false }));
  }, []);

  const toggleCart = useCallback(() => setState((s) => ({ ...s, cartOpen: !s.cartOpen })), []);

  // Cart
  const addToCart = useCallback((product: Product, qty = 1) => {
    setState((s) => {
      const existing = s.cart.find((i) => i.product.id === product.id);
      let next: CartItem[];
      if (existing) {
        next = s.cart.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      } else {
        next = [...s.cart, { product, quantity: qty }];
      }
      return { ...s, cart: next, cartOpen: true };
    });
  }, []);

  const updateQty = useCallback((productId: number, qty: number) => {
    setState((s) => ({
      ...s,
      cart: qty <= 0
        ? s.cart.filter((i) => i.product.id !== productId)
        : s.cart.map((i) => i.product.id === productId ? { ...i, quantity: qty } : i),
    }));
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setState((s) => ({ ...s, cart: s.cart.filter((i) => i.product.id !== productId) }));
  }, []);

  const clearCart = useCallback(() => setState((s) => ({ ...s, cart: [], activeCoupon: null })), []);

  // Apply coupon
  const applyCoupon = useCallback((code: string) => {
    setState((s) => {
      const c = s.coupons.find((cp) => cp.valid && cp.code.toLowerCase() === code.toLowerCase().trim());
      return { ...s, activeCoupon: c ? c.code : s.activeCoupon };
    });
  }, []);
  const clearActiveCoupon = useCallback(() => {
    setState((s) => ({ ...s, activeCoupon: null }));
  }, []);

  // Add product (admin)
  const addProduct = useCallback((p: Product) => {
    setState((s) => ({ ...s, products: [p, ...s.products] }));
  }, []);

  const updateProduct = useCallback((p: Product) => {
    setState((s) => ({ ...s, products: s.products.map((x) => x.id === p.id ? p : x) }));
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setState((s) => ({ ...s, products: s.products.filter((x) => x.id !== id) }));
  }, []);

  // Orders
  const createOrder = useCallback((customer: Customer, payment: string, totals: { subtotal: number; shipping: number; discount: number; total: number }) => {
    setState((s) => {
      const order: Order = {
        id: "FG-" + Math.floor(100000 + Math.random() * 900000),
        customer,
        items: s.cart,
        payment,
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        discount: totals.discount,
        total: totals.total,
        status: "قيد المعالجة",
        createdAt: new Date().toISOString(),
      };
      return { ...s, orders: [order, ...s.orders], cart: [], activeCoupon: null };
    });
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setState((s) => ({ ...s, orders: s.orders.map((o) => o.id === id ? { ...o, status } : o) }));
  }, []);

  const setSearch = useCallback((q: string) => setState((s) => ({ ...s, searchQuery: q })), []);
  const setCategory = useCallback((c: string) => setState((s) => ({ ...s, activeCategory: c })), []);

  const setAdminAuth = useCallback((v: boolean) => setState((s) => ({ ...s, adminAuthenticated: v })), []);

  const addCoupon = useCallback((c: Coupon) => {
    setState((s) => ({ ...s, coupons: [c, ...s.coupons.filter((x) => x.code !== c.code)] }));
  }, []);
  const removeCoupon = useCallback((code: string) => {
    setState((s) => ({ ...s, coupons: s.coupons.filter((x) => x.code !== code) }));
  }, []);

  // Totals
  const totals = useMemo(() => {
    const subtotal = state.cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const coupon = state.activeCoupon ? state.coupons.find((c) => c.code === state.activeCoupon) : null;
    const discount = coupon ? Math.round(subtotal * coupon.percentage / 100) : 0;
    return { subtotal, discount };
  }, [state.cart, state.activeCoupon, state.coupons]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    const q = state.searchQuery.trim().toLowerCase();
    return state.products.filter((p) => {
      const matchesCat = state.activeCategory === "all" || p.category === state.activeCategory;
      const matchesQ = !q || p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q) || p.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [state.products, state.searchQuery, state.activeCategory]);

  // Stats
  const stats = useMemo(() => {
    const revenue = state.orders.reduce((s, o) => s + o.total, 0);
    return {
      productsCount: state.products.length,
      ordersCount: state.orders.length,
      customersCount: new Set(state.orders.map((o) => o.customer.phone)).size,
      revenue,
      pending: state.orders.filter((o) => o.status === "قيد المعالجة").length,
      shipped: state.orders.filter((o) => o.status === "تم الشحن").length,
      delivered: state.orders.filter((o) => o.status === "تم التسليم").length,
    };
  }, [state.products, state.orders]);

  // find wilaya helper
  const getWilaya = useCallback((code: number) => WILAYAS.find((w) => w.code === code), []);

  return {
    state,
    navigate,
    toggleCart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    applyCoupon,
    clearActiveCoupon,
    addProduct,
    updateProduct,
    deleteProduct,
    createOrder,
    updateOrderStatus,
    setSearch,
    setCategory,
    setAdminAuth,
    addCoupon,
    removeCoupon,
    totals,
    filteredProducts,
    stats,
    getWilaya,
  };
}

export type Store = ReturnType<typeof useStore>;
