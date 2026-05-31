import { Grid3X3, List, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "../components";
import { CATEGORIES } from "../data";
import type { Store } from "../useStore";

export default function CatalogPage({ store }: { store: Store }) {
  const { state, filteredProducts, setCategory, setSearch } = store;
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("featured");
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(200000);

  const filtered = filteredProducts.filter((p) => p.price >= priceMin && p.price <= priceMax);

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "rating": return (b.rating || 0) - (a.rating || 0);
      case "newest": return b.id - a.id;
      default: return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">الصفحة الرئيسية / المتجر</div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">جميع المنتجات</h1>
          <p className="text-gray-500 mt-1">{sorted.length} منتج متاح</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-gray-700 font-semibold">
            <SlidersHorizontal size={16} /> الفلاتر:
          </span>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-gray-200 bg-gray-50"
          >
            <option value="featured">الأكثر تميزاً</option>
            <option value="newest">الأحدث</option>
            <option value="price-asc">السعر: من الأقل</option>
            <option value="price-desc">السعر: من الأعلى</option>
            <option value="rating">الأعلى تقييماً</option>
          </select>

          <select
            value={state.activeCategory}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 text-sm rounded-xl border border-gray-200 bg-gray-50"
          >
            <option value="all">كل الفئات</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
          </select>

          <div className="flex items-center gap-2 text-sm">
            <span>السعر:</span>
            <input type="number" value={priceMin} onChange={(e) => setPriceMin(+e.target.value)}
              className="w-28 px-2 py-2 rounded-xl border border-gray-200 bg-gray-50 text-center" placeholder="أدنى" />
            <span>-</span>
            <input type="number" value={priceMax} onChange={(e) => setPriceMax(+e.target.value)}
              className="w-28 px-2 py-2 rounded-xl border border-gray-200 bg-gray-50 text-center" placeholder="أعلى" />
          </div>

          <div className="mr-auto flex items-center gap-1 bg-gray-50 rounded-xl p-1">
            <button className={`p-2 rounded-lg ${view === "grid" ? "bg-white shadow" : "text-gray-500"}`} onClick={() => setView("grid")}>
              <Grid3X3 size={18} />
            </button>
            <button className={`p-2 rounded-lg ${view === "list" ? "bg-white shadow" : "text-gray-500"}`} onClick={() => setView("list")}>
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">لا توجد منتجات تطابق بحثك</h3>
          <p className="text-gray-500 mb-4">جرّب تعديل الفلاتر أو البحث بكلمات أخرى.</p>
          <button
            onClick={() => { setSearch(""); setCategory("all"); setPriceMin(0); setPriceMax(200000); }}
            className="btn hero-gradient text-white"
          >
            إعادة تعيين الفلاتر
          </button>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {sorted.map((p) => <ProductCard key={p.id} product={p} store={store} />)}
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((p) => <ListRow key={p.id} product={p} store={store} />)}
        </div>
      )}
    </div>
  );
}

function ListRow({ product, store }: { product: any; store: Store }) {
  const { addToCart, navigate } = store;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-base flex flex-col md:flex-row gap-4 items-start">
      <img
        src={product.images[0]?.url}
        alt={product.name}
        className="w-full md:w-40 h-40 object-cover rounded-xl cursor-pointer"
        onClick={() => navigate("product", product.id)}
      />
      <div className="flex-1">
        <div className="text-xs text-gray-500 mb-1">
          {CATEGORIES.find((c) => c.id === product.category)?.name}
        </div>
        <h3 className="font-bold text-lg cursor-pointer hover:text-[#0b5ed7]" onClick={() => navigate("product", product.id)}>
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.shortDescription}</p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {product.keywords.slice(0, 4).map((k: string) => (
            <span key={k} className="badge bg-gray-100 text-gray-700">#{k}</span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between md:flex-col md:items-end w-full md:w-auto gap-3">
        <div className="text-left">
          <div className="text-2xl font-extrabold text-[#0b5ed7]">
            {product.price.toLocaleString("ar-DZ")} <span className="text-sm">دج</span>
          </div>
          {product.oldPrice && (
            <div className="text-xs text-gray-400 line-through text-left">
              {product.oldPrice.toLocaleString("ar-DZ")} دج
            </div>
          )}
          <div className="text-xs text-amber-500 mt-1">
            {"★".repeat(Math.round(product.rating || 4))} ({product.reviews || 0})
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate("product", product.id)} className="btn bg-gray-100 text-gray-700 hover:bg-gray-200 text-sm">
            التفاصيل
          </button>
          <button onClick={() => addToCart(product)} disabled={!product.stock} className="btn hero-gradient text-white text-sm disabled:bg-gray-300">
            أضف للسلة
          </button>
        </div>
      </div>
    </div>
  );
}
