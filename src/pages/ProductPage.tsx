import { ChevronLeft, ChevronRight, X, ZoomIn, ShoppingCart, Check, Star, Share2, Heart, Package, Shield, Truck, Award } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { ProductCard } from "../components";
import { formatDZD, CATEGORIES } from "../data";
import type { Store } from "../useStore";

export default function ProductPage({ store }: { store: Store }) {
  const { state, navigate, addToCart, filteredProducts } = store;
  const product = state.products.find((p) => p.id === state.currentProductId);
  const [currentImg, setCurrentImg] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setCurrentImg(0);
    setQty(1);
  }, [state.currentProductId]);

  const onKey = useCallback((e: KeyboardEvent) => {
    if (!lightbox) return;
    if (e.key === "Escape") setLightbox(false);
    if (e.key === "ArrowLeft") next();
    if (e.key === "ArrowRight") prev();
  }, [lightbox]);

  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKey]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">❌</div>
        <h2 className="text-2xl font-bold mb-2">المنتج غير موجود</h2>
        <p className="text-gray-500 mb-6">عليك العودة للمتجر لاختيار منتج آخر.</p>
        <button onClick={() => navigate("catalog")} className="btn hero-gradient text-white">العودة للمتجر</button>
      </div>
    );
  }

  const images = product.images;
  function next() { setCurrentImg((i) => (i + 1) % images.length); }
  function prev() { setCurrentImg((i) => (i - 1 + images.length) % images.length); }

  function handleAdd() {
    if (product) {
      addToCart(product, qty);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    }
  }

  const related = product
    ? filteredProducts.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)
    : [];

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-8">
      {/* breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        <button onClick={() => navigate("home")} className="hover:text-[#0b5ed7]">الرئيسية</button>
        <span className="mx-1.5">/</span>
        <button onClick={() => navigate("catalog")} className="hover:text-[#0b5ed7]">المتجر</button>
        <span className="mx-1.5">/</span>
        <span className="text-gray-800 font-semibold">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-10">
        {/* Gallery */}
        <div>
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm relative">
            {/* Main image */}
            <div
              className="relative rounded-xl overflow-hidden aspect-square bg-gray-50 cursor-zoom-in"
              onClick={() => setLightbox(true)}
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
            >
              <img
                src={images[currentImg]?.url}
                alt={product.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${zoom ? "scale-110" : ""}`}
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); setLightbox(true); }}
                  className="w-9 h-9 rounded-full bg-white/90 shadow hover:bg-white flex items-center justify-center text-gray-800"
                  title="تكبير"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="w-9 h-9 rounded-full bg-white/90 shadow hover:bg-white flex items-center justify-center text-gray-800"
                  title="مشاركة"
                >
                  <Share2 size={16} />
                </button>
                <button
                  onClick={(e) => e.stopPropagation()}
                  className="w-9 h-9 rounded-full bg-white/90 shadow hover:bg-white flex items-center justify-center text-red-500"
                  title="المفضلة"
                >
                  <Heart size={16} />
                </button>
              </div>
              {product.oldPrice && (
                <span className="badge bg-red-500 text-white absolute top-3 right-3">
                  خصم {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                </span>
              )}
              {product.isDigital && (
                <span className="badge bg-violet-600 text-white absolute bottom-3 right-3">
                  📦 منتج رقمي
                </span>
              )}
              {/* Navigation arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => { e.stopPropagation(); prev(); }}
                    className="absolute top-1/2 right-2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-gray-800"
                  >
                    <ChevronRight size={22} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); next(); }}
                    className="absolute top-1/2 left-2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-gray-800"
                  >
                    <ChevronLeft size={22} />
                  </button>
                </>
              )}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button key={i} onClick={(e) => { e.stopPropagation(); setCurrentImg(i); }}
                    className={`h-2 rounded-full transition-all ${i === currentImg ? "w-8 bg-[#0b5ed7]" : "w-2 bg-white/80"}`}></button>
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-2">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setCurrentImg(i)}
                    className={`rounded-xl overflow-hidden aspect-square bg-gray-100 ${i === currentImg ? "thumb-active" : "opacity-70 hover:opacity-100"}`}
                  >
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <p className="text-xs text-gray-400 mt-3 text-center">انقر على الصورة للتكبير واستخدم الأسهم للتنقل</p>
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="text-sm text-gray-500 mb-2">
            {CATEGORIES.find((c) => c.id === product.category)?.icon} {CATEGORIES.find((c) => c.id === product.category)?.name}
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">{product.name}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-amber-500">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} size={18} fill={i <= Math.round(product.rating) ? "currentColor" : "none"} strokeWidth={1.5} />
              ))}
            </div>
            <span className="text-sm text-gray-600">({product.reviews} تقييم)</span>
            {product.stock ? (
              <span className="badge bg-green-50 text-green-700 border border-green-200"><Check size={12} /> متوفر في المخزن</span>
            ) : (
              <span className="badge bg-red-50 text-red-700 border border-red-200">غير متوفر</span>
            )}
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5 mb-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-4xl font-extrabold text-[#0b5ed7]">
                  {formatDZD(product.price)}
                </div>
                {product.oldPrice && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg text-gray-400 line-through">{formatDZD(product.oldPrice)}</span>
                    <span className="badge bg-red-500 text-white text-xs">توفير {formatDZD(product.oldPrice - product.price)}</span>
                  </div>
                )}
              </div>
              <div className="text-left text-xs text-gray-500">
                <div>الضريبة والمصاريف مدرجة</div>
                <div>الشحن حسب الولاية</div>
              </div>
            </div>
          </div>

          <p className="text-gray-600 leading-8 mb-5">{product.shortDescription}</p>

          {/* Quantity & buy */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex items-center border border-gray-200 rounded-xl bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-11 h-12 text-lg font-bold text-gray-700">−</button>
              <input type="number" value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))}
                className="w-16 text-center font-bold border-x border-gray-200 h-12 bg-transparent" />
              <button onClick={() => setQty((q) => q + 1)} className="w-11 h-12 text-lg font-bold text-gray-700">+</button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!product.stock}
              className="btn hero-gradient text-white text-base px-8 py-3 flex-1 min-w-[220px] disabled:bg-gray-300"
            >
              {justAdded ? <><Check size={18} /> تمت الإضافة!</> : <><ShoppingCart size={18} /> أضف إلى السلة</>}
            </button>
          </div>

          {/* Digital info */}
          {product.isDigital && product.digitalFile && (
            <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 mb-5">
              <div className="text-sm font-bold text-violet-900 mb-2">📦 تفاصيل المنتج الرقمي</div>
              <ul className="text-sm text-violet-800 space-y-1">
                <li>اسم الملف: {product.digitalFile.name}</li>
                <li>الحجم: {product.digitalFile.size}</li>
                <li>عدد مرات التحميل المسموح بها: {product.digitalFile.maxDownloads}</li>
                <li>يرسل رابط التحميل على بريدك الإلكتروني فوراً بعد الدفع</li>
              </ul>
            </div>
          )}

          {/* Feature icons */}
          <div className="grid grid-cols-2 gap-3 mt-5">
            {[
              { icon: <Truck size={18} />, t: "توصيل سريع", d: "لجميع الولايات" },
              { icon: <Shield size={18} />, t: "ضمان أصلي", d: "14 يوماً للإرجاع" },
              { icon: <Award size={18} />, t: "جودة مضمونة", d: "فحص قبل الشحن" },
              { icon: <Package size={18} />, t: "تغليف احترافي", d: "حماية كاملة" },
            ].map((f, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#0b5ed7] flex items-center justify-center">{f.icon}</div>
                <div>
                  <div className="text-sm font-bold text-gray-800">{f.t}</div>
                  <div className="text-xs text-gray-500">{f.d}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-5">
            {product.keywords.map((k) => (
              <span key={k} className="badge bg-gray-100 text-gray-700">#{k}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Description + specs tabs */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-gray-100">
          <div className="px-6 py-4 border-l border-gray-100 bg-gray-50 font-bold text-[#0b5ed7]">الوصف الكامل</div>
          <div className="px-6 py-4 border-l border-gray-100 text-gray-500">المواصفات</div>
          <div className="px-6 py-4 text-gray-500">التقييمات ({product.reviews})</div>
        </div>
        <div className="p-6 md:p-8">
          <p className="text-gray-700 leading-9 whitespace-pre-line">{product.fullDescription}</p>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mb-10">
          <h2 className="text-2xl font-extrabold mb-6 text-gray-900">منتجات ذات صلة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => <ProductCard key={p.id} product={p} store={store} />)}
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 fade-in" onClick={() => setLightbox(false)}>
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(false); }}
            className="absolute top-5 left-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <X size={22} />
          </button>
          <div className="absolute top-5 right-5 text-white font-semibold text-sm bg-white/10 px-3 py-1.5 rounded-full">
            {currentImg + 1} / {images.length}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute top-1/2 right-5 md:right-10 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <ChevronRight size={26} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute top-1/2 left-5 md:left-10 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <ChevronLeft size={26} />
          </button>
          <img
            src={images[currentImg]?.url}
            alt={product.name}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={(e) => { e.stopPropagation(); setCurrentImg(i); }}
                className={`w-14 h-14 rounded-lg overflow-hidden border-2 ${i === currentImg ? "border-amber-400" : "border-white/20 opacity-70"}`}
              >
                <img src={img.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
