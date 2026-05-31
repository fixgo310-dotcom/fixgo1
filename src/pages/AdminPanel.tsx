import { useState, useRef } from "react";
import {
  LayoutDashboard, Package, Users, ShoppingCart, Percent, Tag, Plus, Trash2,
  Upload, X, Image as ImageIcon, ChevronUp, ChevronDown, Eye, TrendingUp, DollarSign,
  CheckCircle, Truck, PackageCheck, Lock, LogOut, Sparkles, Search
} from "lucide-react";
import { formatDZD, CATEGORIES, WILAYAS, PAYMENT_METHODS } from "../data";
import type { Product, ProductImage, OrderStatus } from "../data";
import type { Store } from "../useStore";

type Tab = "dashboard" | "products" | "new-product" | "orders" | "customers" | "coupons";

export default function AdminPanel({ store }: { store: Store }) {
  const { state, setAdminAuth, navigate } = store;
  const [tab, setTab] = useState<Tab>("dashboard");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const ADMIN_PASS = "admin123";

  if (!state.adminAuthenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 mx-auto hero-gradient rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg">
            <Lock size={28} />
          </div>
          <h1 className="text-2xl font-extrabold mb-2 text-gray-900">لوحة الإدارة — FIXGO AI</h1>
          <p className="text-gray-500 mb-6 text-sm">أدخل كلمة المرور للوصول إلى لوحة التحكم</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            if (password === ADMIN_PASS) {
              setAdminAuth(true);
              setLoginError("");
            } else {
              setLoginError("كلمة المرور غير صحيحة. جرّب: admin123");
            }
          }} className="text-right">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="كلمة المرور" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-center" />
            {loginError && <p className="text-sm text-red-500 mt-2">{loginError}</p>}
            <button className="w-full btn hero-gradient text-white mt-4 py-3 text-base">
              تسجيل الدخول
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-6">كلمة المرور التجريبية: <b className="text-[#0b5ed7]">admin123</b></p>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-5">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 hero-gradient rounded-xl flex items-center justify-center text-white">
              <LayoutDashboard size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900">لوحة الإدارة</h1>
              <p className="text-xs text-gray-500">مرحباً بك يا مدير FIXGO AI</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate("home")} className="btn bg-white border border-gray-200 text-gray-700 text-sm">
              <Eye size={14} /> عرض المتجر
            </button>
            <button onClick={() => setAdminAuth(false)} className="btn bg-red-50 text-red-700 border border-red-200 text-sm">
              <LogOut size={14} /> خروج
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-[220px_1fr] gap-6">
          {/* Sidebar */}
          <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 h-fit md:sticky md:top-24">
            {[
              { id: "dashboard" as Tab, icon: <TrendingUp size={16} />, label: "لوحة التحكم" },
              { id: "products" as Tab, icon: <Package size={16} />, label: "إدارة المنتجات" },
              { id: "new-product" as Tab, icon: <Plus size={16} />, label: "إضافة منتج" },
              { id: "orders" as Tab, icon: <ShoppingCart size={16} />, label: "الطلبات" },
              { id: "customers" as Tab, icon: <Users size={16} />, label: "العملاء" },
              { id: "coupons" as Tab, icon: <Percent size={16} />, label: "الكوبونات" },
            ].map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold mb-1 transition-base ${tab === t.id ? "hero-gradient text-white shadow" : "text-gray-700 hover:bg-gray-50"}`}>
                {t.icon} {t.label}
              </button>
            ))}
          </aside>

          <main>
            {tab === "dashboard" && <Dashboard store={store} onJump={setTab} />}
            {tab === "products" && <ProductsManager store={store} onAdd={() => setTab("new-product")} />}
            {tab === "new-product" && <NewProductForm store={store} onDone={() => setTab("products")} />}
            {tab === "orders" && <OrdersManager store={store} />}
            {tab === "customers" && <CustomersView store={store} />}
            {tab === "coupons" && <CouponsManager store={store} />}
          </main>
        </div>
      </div>
    </div>
  );
}

function Dashboard({ store, onJump }: { store: Store; onJump: (t: Tab) => void }) {
  const { stats, state } = store;
  const cards = [
    { label: "إجمالي المبيعات", value: formatDZD(stats.revenue), icon: <DollarSign size={22} />, color: "from-green-500 to-emerald-600" },
    { label: "عدد الطلبات", value: stats.ordersCount.toString(), icon: <ShoppingCart size={22} />, color: "from-blue-500 to-indigo-600" },
    { label: "عدد العملاء", value: stats.customersCount.toString(), icon: <Users size={22} />, color: "from-violet-500 to-purple-600" },
    { label: "عدد المنتجات", value: stats.productsCount.toString(), icon: <Package size={22} />, color: "from-amber-500 to-orange-600" },
  ];
  return (
    <div className="space-y-6 fade-in">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 relative overflow-hidden">
            <div className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${c.color}`}></div>
            <div className="flex items-start justify-between mb-3">
              <div className="text-sm text-gray-500">{c.label}</div>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center`}>
                {c.icon}
              </div>
            </div>
            <div className="text-2xl font-extrabold text-gray-900">{c.value}</div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: "قيد المعالجة", count: stats.pending, color: "text-amber-600", icon: <Package size={16} /> },
          { label: "تم الشحن", count: stats.shipped, color: "text-blue-600", icon: <Truck size={16} /> },
          { label: "تم التسليم", count: stats.delivered, color: "text-green-600", icon: <PackageCheck size={16} /> },
        ].map((x, i) => (
          <button key={i} onClick={() => onJump("orders")} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-right hover:shadow-md transition-base">
            <div className="flex items-center justify-between mb-2">
              <span className={`badge bg-gray-50 ${x.color}`}>{x.icon} {x.label}</span>
              <span className={`text-3xl font-extrabold ${x.color}`}>{x.count}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold mb-4 text-gray-900 flex items-center gap-2"><Sparkles size={18} className="text-[#0b5ed7]" /> أحدث الطلبات</h3>
          {state.orders.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">لا توجد طلبات حتى الآن.</p>
          ) : (
            <div className="space-y-2">
              {state.orders.slice(0, 5).map((o) => (
                <div key={o.id} className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
                  <div>
                    <div className="font-bold text-gray-900">{o.id}</div>
                    <div className="text-xs text-gray-500">{o.customer.fullName} — {o.customer.phone}</div>
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-[#0b5ed7]">{formatDZD(o.total)}</div>
                    <div className="text-xs text-gray-500">{o.status}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-extrabold mb-4 text-gray-900 flex items-center gap-2"><Package size={18} className="text-[#0b5ed7]" /> المنتجات الأحدث</h3>
          <div className="space-y-2">
            {state.products.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center gap-3 text-sm">
                <img src={p.images[0]?.url} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-gray-900 truncate">{p.name}</div>
                  <div className="text-xs text-gray-500">{p.stock ? "متوفر" : "غير متوفر"}</div>
                </div>
                <div className="font-extrabold text-[#0b5ed7]">{formatDZD(p.price)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsManager({ store, onAdd }: { store: Store; onAdd: () => void }) {
  const { state, deleteProduct, navigate } = store;
  const [query, setQuery] = useState("");
  const list = state.products.filter((p) => !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.keywords.some(k => k.includes(query)));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 fade-in">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <h2 className="text-xl font-extrabold text-gray-900">إدارة المنتجات ({state.products.length})</h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="بحث…"
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-sm" />
          </div>
          <button onClick={onAdd} className="btn hero-gradient text-white text-sm">
            <Plus size={14} /> منتج جديد
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-right">
          <thead>
            <tr className="bg-gray-50 text-gray-600">
              <th className="px-3 py-2 font-bold">#</th>
              <th className="px-3 py-2 font-bold">الصورة</th>
              <th className="px-3 py-2 font-bold">اسم المنتج</th>
              <th className="px-3 py-2 font-bold">الفئة</th>
              <th className="px-3 py-2 font-bold">السعر</th>
              <th className="px-3 py-2 font-bold">الحالة</th>
              <th className="px-3 py-2 font-bold">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p, i) => (
              <tr key={p.id} className="border-b border-gray-50 hover:bg-blue-50/30">
                <td className="px-3 py-3 text-gray-500">{i + 1}</td>
                <td className="px-3 py-3">
                  <img src={p.images[0]?.url} alt="" className="w-12 h-12 rounded-lg object-cover" />
                </td>
                <td className="px-3 py-3 font-bold text-gray-900 max-w-[260px]">{p.name}</td>
                <td className="px-3 py-3 text-gray-600">{CATEGORIES.find(c => c.id === p.category)?.name}</td>
                <td className="px-3 py-3 font-extrabold text-[#0b5ed7]">{formatDZD(p.price)}</td>
                <td className="px-3 py-3">
                  {p.stock
                    ? <span className="badge bg-green-50 text-green-700 border border-green-200">متوفر</span>
                    : <span className="badge bg-red-50 text-red-700 border border-red-200">غير متوفر</span>}
                </td>
                <td className="px-3 py-3">
                  <div className="flex gap-1.5">
                    <button onClick={() => navigate("product", p.id)} className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"><Eye size={14} /></button>
                    <button onClick={() => deleteProduct(p.id)} className="p-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={7} className="text-center py-10 text-gray-500">لا توجد منتجات.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NewProductForm({ store, onDone }: { store: Store; onDone: () => void }) {
  const { addProduct } = store;
  const [name, setName] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [keywordsInput, setKeywordsInput] = useState("");
  const [stock, setStock] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [isDigital, setIsDigital] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [maxDownloads, setMaxDownloads] = useState(3);
  const imagesRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const urls: ProductImage[] = [];
    Array.from(files).forEach((f, idx) => {
      if (!f.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = () => {
        urls.push({ id: "img-" + Date.now() + "-" + idx, url: reader.result as string, alt: name || "صورة منتج" });
        if (urls.length === Array.from(files).filter(f => f.type.startsWith("image/")).length) {
          setImages((prev) => [...prev, ...urls]);
        }
      };
      reader.readAsDataURL(f);
    });
  }

  function moveImage(idx: number, dir: -1 | 1) {
    const next = [...images];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setImages(next);
  }

  function removeImage(idx: number) { setImages(images.filter((_, i) => i !== idx)); }

  function submit() {
    setError("");
    if (!name.trim()) return setError("اسم المنتج مطلوب");
    if (!price || +price <= 0) return setError("السعر مطلوب");
    if (images.length === 0) return setError("يرجى رفع صورة واحدة على الأقل للمنتج");
    const keywords = keywordsInput.split(",").map(k => k.trim()).filter(Boolean);
    const newProduct: Product = {
      id: Date.now(),
      name, shortDescription, fullDescription,
      price: +price,
      oldPrice: oldPrice ? +oldPrice : undefined,
      category, keywords, stock, featured, images,
      rating: 4.5, reviews: 0,
      isDigital,
      digitalFile: isDigital ? { name: fileName || "file.zip", size: fileSize || "10 ميجا", maxDownloads } : undefined,
    };
    addProduct(newProduct);
    onDone();
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 fade-in">
      <h2 className="text-xl font-extrabold mb-5 text-gray-900">إضافة منتج جديد</h2>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Basic info */}
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-sm border-r-4 border-[#0b5ed7] pr-3">المعلومات الأساسية</h3>
          <Field label="اسم المنتج *"><input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200" /></Field>
          <Field label="وصف قصير (يظهر في البطاقات) *">
            <input value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200" />
          </Field>
          <Field label="وصف كامل">
            <textarea rows={5} value={fullDescription} onChange={(e) => setFullDescription(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="السعر (دج) *"><input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200" /></Field>
            <Field label="السعر الأصلي (اختياري)"><input type="number" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200" /></Field>
          </div>
          <Field label="الفئة">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white">
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
            </select>
          </Field>
          <Field label="الكلمات المفتاحية (افصل بينها بفواصل)">
            <input value={keywordsInput} onChange={(e) => setKeywordsInput(e.target.value)} placeholder="سماعة, ألعاب, RGB, بلوتوث" className="w-full px-4 py-2.5 rounded-xl border border-gray-200" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 cursor-pointer">
              <input type="checkbox" checked={stock} onChange={(e) => setStock(e.target.checked)} />
              <span className="text-sm font-semibold">متوفر في المخزن</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 cursor-pointer">
              <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
              <span className="text-sm font-semibold">منتج مميز</span>
            </label>
            <label className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 cursor-pointer col-span-2 bg-violet-50 border-violet-200">
              <input type="checkbox" checked={isDigital} onChange={(e) => setIsDigital(e.target.checked)} />
              <span className="text-sm font-semibold text-violet-800">📦 منتج رقمي (ملف للتحميل)</span>
            </label>
          </div>

          {isDigital && (
            <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 space-y-3">
              <Field label="اسم الملف">
                <input value={fileName} onChange={(e) => setFileName(e.target.value)} placeholder="مثال: FIXGO-AI-Pack.zip" className="w-full px-4 py-2 rounded-xl border border-violet-200 bg-white" />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="الحجم">
                  <input value={fileSize} onChange={(e) => setFileSize(e.target.value)} placeholder="1.2 جيجابايت" className="w-full px-4 py-2 rounded-xl border border-violet-200 bg-white" />
                </Field>
                <Field label="عدد مرات التحميل">
                  <input type="number" value={maxDownloads} onChange={(e) => setMaxDownloads(+e.target.value)} className="w-full px-4 py-2 rounded-xl border border-violet-200 bg-white" />
                </Field>
              </div>
            </div>
          )}
        </div>

        {/* Image upload */}
        <div className="space-y-4">
          <h3 className="font-bold text-gray-800 text-sm border-r-4 border-[#0b5ed7] pr-3">صور المنتج (السحب والإفلات)</h3>
          <div
            className={`drop-zone rounded-2xl p-8 text-center transition-base ${drag ? "dragging" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
            onClick={() => imagesRef.current?.click()}
          >
            <input ref={imagesRef} type="file" multiple accept="image/*" hidden onChange={(e) => handleFiles(e.target.files)} />
            <Upload size={36} className="mx-auto text-[#0b5ed7] mb-3" />
            <div className="font-bold text-gray-800 mb-1">اسحب وأفلِت الصور هنا</div>
            <div className="text-xs text-gray-500 mb-3">أو انقر للاختيار من جهازك — JPG / PNG / WEBP</div>
            <button type="button" className="btn hero-gradient text-white text-sm"><ImageIcon size={14} /> اختيار الملفات</button>
          </div>

          <div>
            <div className="text-sm font-bold text-gray-800 mb-2">
              معاينة الصور ({images.length}) — الصورة الأولى هي الرئيسية
            </div>
            {images.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-xl text-gray-400 text-sm">
                لم يتم رفع أي صور بعد. الصورة الأولى ستُستخدم كصورة رئيسية في صفحة المنتج.
              </div>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <div key={img.id} className="relative group rounded-xl overflow-hidden border border-gray-200 bg-white">
                    <img src={img.url} alt={img.alt} className="w-full aspect-square object-cover" />
                    {i === 0 && <span className="absolute top-1 right-1 badge bg-[#0b5ed7] text-white text-[10px]">رئيسية</span>}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 flex justify-between gap-1 opacity-0 group-hover:opacity-100 transition-base">
                      <button onClick={() => moveImage(i, -1)} className="p-1 rounded bg-white/90 text-gray-800"><ChevronUp size={12} /></button>
                      <button onClick={() => moveImage(i, 1)} className="p-1 rounded bg-white/90 text-gray-800"><ChevronDown size={12} /></button>
                      <button onClick={() => removeImage(i)} className="p-1 rounded bg-red-500 text-white"><Trash2 size={12} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {error && <p className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-2 text-sm">⚠️ {error}</p>}

          <div className="flex gap-2 pt-3 border-t border-gray-100">
            <button onClick={submit} className="btn hero-gradient text-white flex-1 py-3"><CheckCircle size={16} /> حفظ المنتج ونشره</button>
            <button onClick={onDone} className="btn bg-gray-100 text-gray-700"><X size={14} /> إلغاء</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrdersManager({ store }: { store: Store }) {
  const { state, updateOrderStatus, getWilaya } = store;
  const statuses: OrderStatus[] = ["قيد المعالجة", "تم الشحن", "تم التسليم"];

  if (state.orders.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center">
        <div className="text-5xl mb-4">📦</div>
        <h3 className="text-xl font-bold mb-2 text-gray-900">لا توجد طلبات حتى الآن</h3>
        <p className="text-gray-500">ستظهر طلبات العملاء هنا فور إتمامهم لأي عملية شراء.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 fade-in overflow-x-auto">
      <h2 className="text-xl font-extrabold mb-5 text-gray-900">الطلبات ({state.orders.length})</h2>
      <table className="w-full text-sm text-right min-w-[900px]">
        <thead>
          <tr className="bg-gray-50 text-gray-600">
            <th className="px-3 py-2 font-bold">رقم الطلب</th>
            <th className="px-3 py-2 font-bold">العميل</th>
            <th className="px-3 py-2 font-bold">الهاتف</th>
            <th className="px-3 py-2 font-bold">الولاية</th>
            <th className="px-3 py-2 font-bold">طريقة الدفع</th>
            <th className="px-3 py-2 font-bold">المبلغ</th>
            <th className="px-3 py-2 font-bold">الحالة</th>
            <th className="px-3 py-2 font-bold">الإجراء</th>
          </tr>
        </thead>
        <tbody>
          {state.orders.map((o) => (
            <tr key={o.id} className="border-b border-gray-50 hover:bg-blue-50/30">
              <td className="px-3 py-3 font-bold text-[#0b5ed7]">{o.id}</td>
              <td className="px-3 py-3 text-gray-800">{o.customer.fullName}</td>
              <td className="px-3 py-3" dir="ltr">{o.customer.phone}</td>
              <td className="px-3 py-3 text-gray-700">{getWilaya(o.customer.wilayaCode)?.nameAr}</td>
              <td className="px-3 py-3 text-gray-700">{PAYMENT_METHODS.find(p => p.id === o.payment)?.name}</td>
              <td className="px-3 py-3 font-extrabold text-[#0b5ed7]">{formatDZD(o.total)}</td>
              <td className="px-3 py-3">
                {o.status === "قيد المعالجة" && <span className="badge bg-amber-50 text-amber-700 border border-amber-200">{o.status}</span>}
                {o.status === "تم الشحن" && <span className="badge bg-blue-50 text-blue-700 border border-blue-200">{o.status}</span>}
                {o.status === "تم التسليم" && <span className="badge bg-green-50 text-green-700 border border-green-200">{o.status}</span>}
              </td>
              <td className="px-3 py-3">
                <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                  className="px-2 py-1.5 rounded-lg border border-gray-200 bg-white text-xs">
                  {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CustomersView({ store }: { store: Store }) {
  const { state } = store;
  const customers = Array.from(new Set(state.orders.map(o => o.customer.phone))).map(phone => {
    const orders = state.orders.filter(o => o.customer.phone === phone);
    return { customer: orders[0].customer, ordersCount: orders.length, spent: orders.reduce((s, o) => s + o.total, 0) };
  });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 fade-in overflow-x-auto">
      <h2 className="text-xl font-extrabold mb-5 text-gray-900">العملاء ({customers.length})</h2>
      {customers.length === 0 ? (
        <p className="text-center py-10 text-gray-500">لا يوجد عملاء حتى الآن.</p>
      ) : (
        <table className="w-full text-sm text-right min-w-[700px]">
          <thead><tr className="bg-gray-50 text-gray-600">
            <th className="px-3 py-2 font-bold">الاسم</th>
            <th className="px-3 py-2 font-bold">الهاتف</th>
            <th className="px-3 py-2 font-bold">البريد</th>
            <th className="px-3 py-2 font-bold">الولاية</th>
            <th className="px-3 py-2 font-bold">عدد الطلبات</th>
            <th className="px-3 py-2 font-bold">إجمالي المشتريات</th>
          </tr></thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-blue-50/30">
                <td className="px-3 py-3 font-bold text-gray-800">{c.customer.fullName}</td>
                <td className="px-3 py-3" dir="ltr">{c.customer.phone}</td>
                <td className="px-3 py-3 text-gray-600">{c.customer.email || "—"}</td>
                <td className="px-3 py-3 text-gray-600">{WILAYAS.find(w => w.code === c.customer.wilayaCode)?.nameAr}</td>
                <td className="px-3 py-3"><span className="badge bg-blue-50 text-blue-700">{c.ordersCount}</span></td>
                <td className="px-3 py-3 font-extrabold text-[#0b5ed7]">{formatDZD(c.spent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function CouponsManager({ store }: { store: Store }) {
  const { state, addCoupon, removeCoupon } = store;
  const [code, setCode] = useState("");
  const [percentage, setPercentage] = useState(10);

  return (
    <div className="space-y-6 fade-in">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-xl font-extrabold mb-5 text-gray-900 flex items-center gap-2"><Tag size={20} className="text-[#0b5ed7]" /> إنشاء كوبون جديد</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Field label="كود الكوبون">
            <input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="مثال: RAMADAN20" className="w-full px-4 py-2.5 rounded-xl border border-gray-200" />
          </Field>
          <Field label="نسبة الخصم (%)">
            <input type="number" value={percentage} onChange={(e) => setPercentage(+e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200" />
          </Field>
          <div className="flex items-end">
            <button
              onClick={() => { if (!code.trim() || percentage <= 0) return; addCoupon({ code: code.toUpperCase(), percentage, valid: true }); setCode(""); setPercentage(10); }}
              className="w-full btn hero-gradient text-white py-3"
            >
              <Plus size={14} /> إنشاء الكوبون
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-xl font-extrabold mb-4 text-gray-900">الكوبونات المتاحة ({state.coupons.length})</h2>
        {state.coupons.length === 0 ? (
          <p className="text-center py-10 text-gray-500">لا توجد كوبونات.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.coupons.map((c) => (
              <div key={c.code} className="border-2 border-dashed border-[#0b5ed7] rounded-2xl p-5 bg-gradient-to-br from-blue-50 to-indigo-50 relative">
                <div className="text-xs text-gray-500 mb-1">كود الخصم</div>
                <div className="text-2xl font-extrabold text-[#0b5ed7] mb-2">{c.code}</div>
                <div className="text-4xl font-extrabold text-gray-900 mb-2">{c.percentage}%</div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">خصم على الطلب الكلي</span>
                  <button onClick={() => removeCoupon(c.code)} className="text-red-500 text-xs hover:bg-red-50 p-1.5 rounded-lg"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}
