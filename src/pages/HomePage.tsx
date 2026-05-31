import { ChevronLeft, TrendingUp, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { ProductCard } from "../components";
import { formatDZD, CATEGORIES } from "../data";
import type { Store } from "../useStore";

export default function HomePage({ store }: { store: Store }) {
  const { state, navigate, setCategory } = store;
  const featured = state.products.filter((p) => p.featured).slice(0, 8);
  const latest = state.products.slice(0, 6);
  const mostDiscounted = [...state.products]
    .filter((p) => p.oldPrice)
    .sort((a, b) => (b.oldPrice! - b.price) / b.oldPrice! - (a.oldPrice! - a.price) / a.oldPrice!)
    .slice(0, 4);

  return (
    <div className="fade-in">
      {/* Hero */}
      <section className="hero-gradient text-white overflow-hidden relative">
        <div className="bg-pattern absolute inset-0 opacity-60 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 py-14 md:py-20 relative grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 badge bg-amber-400 text-amber-950 mb-5">
              <Sparkles size={14} /> عرض خاص — شحن مجاني فوق 5,000 دج
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
              أول متجر إلكتروني جزائري <br className="hidden md:inline" />
              <span className="text-amber-300">للإلكترونيات والذكاء الاصطناعي</span>
            </h1>
            <p className="text-blue-50 text-lg mb-6 leading-8 max-w-lg">
              من سماعات الألعاب إلى الحزم الرقمية المتقدمة في الذكاء الاصطناعي. منتجات مختارة بعناية، توصيل سريع، دفع عند الاستلام في جميع الولايات.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("catalog")}
                className="btn bg-amber-400 text-amber-950 hover:bg-amber-300 text-base"
              >
                <TrendingUp size={18} /> تصفح جميع المنتجات
              </button>
              <button
                onClick={() => navigate("catalog")}
                className="btn bg-white/10 text-white border border-white/30 hover:bg-white/20 text-base"
              >
                <ShieldCheck size={18} /> العروض الحالية
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-blue-100 text-sm">
              <div className="flex items-center gap-2"><Truck size={18} className="text-amber-300" /> توصيل لأكثر من 48 ولاية</div>
              <div className="flex items-center gap-2"><ShieldCheck size={18} className="text-amber-300" /> ضمان 100% أصلي</div>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -top-8 -right-8 w-72 h-72 bg-amber-400/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl"></div>
            <div className="relative grid grid-cols-2 gap-4">
              <div className="bg-white/95 rounded-2xl p-4 shadow-xl">
                <img src={latest[0]?.images[0]?.url} alt="" className="w-full h-40 object-cover rounded-xl mb-3" />
                <div className="text-xs text-gray-500">{latest[0]?.name}</div>
                <div className="font-extrabold text-[#0b5ed7]">{formatDZD(latest[0]?.price || 0)}</div>
              </div>
              <div className="bg-white/95 rounded-2xl p-4 shadow-xl mt-8">
                <img src={latest[1]?.images[0]?.url} alt="" className="w-full h-40 object-cover rounded-xl mb-3" />
                <div className="text-xs text-gray-500">{latest[1]?.name}</div>
                <div className="font-extrabold text-[#0b5ed7]">{formatDZD(latest[1]?.price || 0)}</div>
              </div>
              <div className="bg-white/95 rounded-2xl p-4 shadow-xl">
                <img src={latest[2]?.images[0]?.url} alt="" className="w-full h-40 object-cover rounded-xl mb-3" />
                <div className="text-xs text-gray-500">{latest[2]?.name}</div>
                <div className="font-extrabold text-[#0b5ed7]">{formatDZD(latest[2]?.price || 0)}</div>
              </div>
              <div className="bg-white/95 rounded-2xl p-4 shadow-xl mt-8">
                <img src={latest[3]?.images[0]?.url} alt="" className="w-full h-40 object-cover rounded-xl mb-3" />
                <div className="text-xs text-gray-500">{latest[3]?.name}</div>
                <div className="font-extrabold text-[#0b5ed7]">{formatDZD(latest[3]?.price || 0)}</div>
              </div>
            </div>
          </div>
        </div>
        {/* ticker */}
        <div className="bg-amber-400 text-amber-950 overflow-hidden py-2 text-sm font-semibold">
          <div className="ticker whitespace-nowrap inline-block">
            ⭐ عرض خاص: خصم 20% بمناسبة افتتاح المتجر — استخدم الكوبون: <b>FIXGO10</b> 🛒 توصيل مجاني فوق 5,000 دج 🚚 الدفع عند الاستلام في جميع الولايات 🇩🇿 الدعم طوال الأسبوع 📞 0550 12 34 56 &nbsp;&nbsp;&nbsp;
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">تصفح حسب الفئة</h2>
            <p className="text-gray-500 mt-1">اختر من بين مجموعات المنتجات المختارة بعناية</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCategory(c.id); navigate("catalog"); }}
              className="bg-white border border-gray-100 hover:border-[#0b5ed7] rounded-2xl p-5 text-right shadow-sm hover:shadow-lg transition-base group"
            >
              <div className="text-5xl mb-2 group-hover:scale-110 transition-base">{c.icon}</div>
              <div className="font-bold text-gray-800">{c.name}</div>
              <div className="text-xs text-gray-500 mt-1 flex items-center justify-end gap-1">
                عرض المنتجات <ChevronLeft size={14} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">المنتجات المتميزة</h2>
              <p className="text-gray-500 mt-1">أكثر المنتجات طلباً وتقييماً من قبل الزبائن</p>
            </div>
            <button onClick={() => navigate("catalog")} className="btn bg-white border border-gray-200 text-gray-700 hover:bg-gray-50">
              الكل <ChevronLeft size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {featured.map((p) => <ProductCard key={p.id} product={p} store={store} />)}
          </div>
        </div>
      </section>

      {/* Latest products */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">أحدث المنتجات</h2>
            <p className="text-gray-500 mt-1">وصل حديثاً إلى المخازن — أحصلي عليها قبل نفاد الكمية</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {latest.map((p) => <ProductCard key={p.id} product={p} store={store} />)}
        </div>
      </section>

      {/* Hot deals banner */}
      {mostDiscounted.length > 0 && (
        <section className="bg-gradient-to-r from-[#062d6b] via-[#0b5ed7] to-[#062d6b] py-12 text-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <span className="badge bg-amber-400 text-amber-950 mb-3">🔥 عروض محدودة</span>
              <h2 className="text-3xl md:text-4xl font-extrabold">لا تفوت أفضل الصفقات</h2>
              <p className="text-blue-100 mt-2">خصم يصل إلى 50% على المنتجات المختارة</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {mostDiscounted.map((p) => <ProductCard key={p.id} product={p} store={store} />)}
            </div>
          </div>
        </section>
      )}

      {/* Stats / Why us */}
      <section className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        {[
          { icon: "🇩🇿", title: "متجر جزائري 100%", desc: "نسعى لخدمة الزبائن الجزائريين بأعلى معايير الجودة والموثوقية." },
          { icon: "💬", title: "دعم متميز بالعربية", desc: "فريق دعم يتحدث العربية ويعرف كيف يجيب على أسئلتكم بسرعة." },
          { icon: "🔒", title: "ثقة وأمان", desc: "معلوماتكم مشفرة، وبيانات الدفع محمية بأعلى معايير الأمان." },
        ].map((x, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="text-4xl mb-3">{x.icon}</div>
            <h3 className="font-extrabold text-lg mb-2 text-gray-900">{x.title}</h3>
            <p className="text-gray-600 leading-7 text-sm">{x.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
