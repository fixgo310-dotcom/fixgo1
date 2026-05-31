import { ShoppingCart, Search, Home, LayoutDashboard, Sparkles } from "lucide-react";
import { formatDZD, CATEGORIES } from "./data";
import type { Store } from "./useStore";

export function Header({ store }: { store: Store }) {
  const { state, toggleCart, navigate, setSearch, setCategory } = store;
  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200 shadow-sm">
      {/* Top strip */}
      <div className="bg-[#062d6b] text-white text-[13px]">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span>📞</span> 0550 12 34 56
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <span>✉️</span> support@fixgo-ai.dz
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>🚚</span> توصيل لجميع الولايات الجزائرية
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">🇩🇿 الجزائر</span>
            <span className="text-amber-300 font-semibold">دج DZD</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2 shrink-0"
        >
          <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center text-white shadow-md">
            <Sparkles size={22} />
          </div>
          <div className="leading-tight text-right">
            <div className="text-xl font-extrabold text-[#0b5ed7]">FIXGO AI</div>
            <div className="text-[11px] text-gray-500">متجر الإلكترونيات والذكاء</div>
          </div>
        </button>

        {/* Search */}
        <div className="flex-1 hidden md:block">
          <div className="relative">
            <input
              value={state.searchQuery}
              onChange={(e) => { setSearch(e.target.value); navigate("catalog"); }}
              placeholder="ابحث عن منتج، فئة، أو كلمة مفتاحية…"
              className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-right"
            />
            <Search size={18} className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div className="flex items-center gap-2 mr-auto">
          <button
            onClick={() => navigate("admin")}
            className="btn bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm hidden sm:inline-flex"
            title="لوحة الإدارة"
          >
            <LayoutDashboard size={16} />
            <span className="hidden lg:inline">الإدارة</span>
          </button>
          <button
            onClick={toggleCart}
            className="btn hero-gradient text-white relative"
          >
            <ShoppingCart size={18} />
            <span className="hidden md:inline">السلة</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 bg-amber-500 text-white text-[11px] font-bold rounded-full w-6 h-6 flex items-center justify-center shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-1 overflow-x-auto print-hide-scrollbar">
          <button
            onClick={() => { setCategory("all"); navigate("catalog"); }}
            className={`btn text-sm whitespace-nowrap ${state.activeCategory === "all" ? "hero-gradient text-white" : "bg-gray-50 text-gray-700 hover:bg-gray-100"}`}
          >
            <Home size={15} /> كل المنتجات
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCategory(c.id); navigate("catalog"); }}
              className={`btn text-sm whitespace-nowrap ${state.activeCategory === c.id ? "hero-gradient text-white" : "bg-gray-50 text-gray-700 hover:bg-gray-100"}`}
            >
              <span>{c.icon}</span> {c.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export function ProductCard({ product, store }: { product: any; store: Store }) {
  const { addToCart, navigate } = store;
  return (
    <div className="product-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
      <div
        className="relative bg-gradient-to-br from-gray-50 to-gray-100 aspect-square cursor-pointer overflow-hidden"
        onClick={() => navigate("product", product.id)}
      >
        {product.oldPrice && (
          <span className="badge bg-red-500 text-white absolute top-3 left-3 z-10">
            -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
          </span>
        )}
        {product.isDigital && (
          <span className="badge bg-violet-600 text-white absolute top-3 right-3 z-10">رقمي</span>
        )}
        {!product.stock && (
          <span className="badge bg-gray-700 text-white absolute top-3 right-3 z-10">غير متوفر</span>
        )}
        <img
          src={product.images[0]?.url}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">
          {product.category && CATEGORIES.find((c) => c.id === product.category)?.name}
        </div>
        <h3
          className="font-bold text-gray-800 mb-1.5 line-clamp-2 cursor-pointer hover:text-[#0b5ed7]"
          onClick={() => navigate("product", product.id)}
        >
          {product.name}
        </h3>
        <div className="flex items-center gap-1 text-xs text-amber-500 mb-2">
          {"★".repeat(Math.round(product.rating || 4))}
          <span className="text-gray-500 mr-1">({product.reviews || 0})</span>
        </div>
        <div className="flex items-end justify-between gap-2 mb-3">
          <div>
            <div className="text-xl font-extrabold text-[#0b5ed7]">
              {formatDZD(product.price)}
            </div>
            {product.oldPrice && (
              <div className="text-xs text-gray-400 line-through">
                {formatDZD(product.oldPrice)}
              </div>
            )}
          </div>
        </div>
        <button
          onClick={() => addToCart(product)}
          disabled={!product.stock}
          className="w-full btn hero-gradient text-white disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={16} /> أضف إلى السلة
        </button>
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, desc }: { icon: string; title: string; desc?: string }) {
  return (
    <div className="text-center py-16 px-4">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      {desc && <p className="text-gray-500">{desc}</p>}
    </div>
  );
}

export function Footer({ navigate }: { navigate: (p: string) => void }) {
  return (
    <footer className="bg-[#062d6b] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl hero-gradient flex items-center justify-center"><Sparkles size={20} /></div>
            <div className="text-xl font-extrabold">FIXGO AI</div>
          </div>
          <p className="text-sm text-blue-100 leading-7">
            أول متجز جزائري متخصص في المنتجات الإلكترونية والذكاء الاصطناعي. نقدم أفضل المنتجات بأفضل الأسعار مع توصيل لجميع الولايات الجزائرية.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-amber-300">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-blue-100">
            <li className="cursor-pointer hover:text-white" onClick={() => navigate("home")}>الصفحة الرئيسية</li>
            <li className="cursor-pointer hover:text-white" onClick={() => navigate("catalog")}>كل المنتجات</li>
            <li className="cursor-pointer hover:text-white" onClick={() => navigate("admin")}>لوحة الإدارة</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-amber-300">خدماتنا</h4>
          <ul className="space-y-2 text-sm text-blue-100">
            <li>🚚 توصيل سريع لجميع الولايات</li>
            <li>💵 الدفع عند الاستلام</li>
            <li>🏦 تحويل بنكي و CCP</li>
            <li>🔄 إرجاع مجاني خلال 14 يوماً</li>
            <li>💬 دعم فني على مدار الأسبوع</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-3 text-amber-300">تواصل معنا</h4>
          <ul className="space-y-2 text-sm text-blue-100">
            <li>📍 الجزائر العاصمة، حيدرة</li>
            <li>📞 0550 12 34 56</li>
            <li>✉️ support@fixgo-ai.dz</li>
            <li>🕐 السبت - الخميس: 9 ص - 9 م</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-blue-800 py-4 text-center text-sm text-blue-200">
        © {new Date().getFullYear()} FIXGO AI — جميع الحقوق محفوظة. صُنع بـ ♥ في الجزائر 🇩🇿
      </div>
    </footer>
  );
}

export function TrustBar() {
  const items = [
    { icon: "🚚", title: "توصيل سريع", desc: "لجميع الولايات" },
    { icon: "💵", title: "دفع عند الاستلام", desc: "في جميع أنحاء الجزائر" },
    { icon: "🛡️", title: "ضمان الجودة", desc: "14 يوماً لإعادة المنتج" },
    { icon: "📞", title: "دعم 7/7", desc: "متاح طوال الأسبوع" },
  ];
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-base">
            <div className="text-3xl">{it.icon}</div>
            <div>
              <div className="font-bold text-gray-800 text-sm">{it.title}</div>
              <div className="text-xs text-gray-500">{it.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MobileSearchBar({ store }: { store: Store }) {
  const { state, setSearch, navigate } = store;
  return (
    <div className="md:hidden bg-white border-b border-gray-100 px-4 py-2">
      <div className="relative">
        <input
          value={state.searchQuery}
          onChange={(e) => { setSearch(e.target.value); navigate("catalog"); }}
          placeholder="ابحث…"
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-right text-sm"
        />
        <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
      </div>
    </div>
  );
}
