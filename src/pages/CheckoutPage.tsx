import { Check, MapPin, Phone, Mail, Building2, ShieldCheck, Package, ArrowRight } from "lucide-react";
import { useState, useMemo } from "react";
import { formatDZD, WILAYAS, PAYMENT_METHODS } from "../data";
import type { Store } from "../useStore";

export default function CheckoutPage({ store }: { store: Store }) {
  const { state, totals, createOrder, navigate, getWilaya, clearActiveCoupon } = store;
  const [form, setForm] = useState({
    fullName: "", phone: "", email: "", wilayaCode: 16, baladiya: "", address: "",
  });
  const [payment, setPayment] = useState("cod");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const wilaya = getWilaya(form.wilayaCode);
  const freeShipping = wilaya && totals.subtotal >= (wilaya.freeAbove || 0);
  const shipping = state.cart.length ? (freeShipping ? 0 : wilaya?.shipping || 500) : 0;
  const grandTotal = totals.subtotal - totals.discount + shipping;

  const orderId = useMemo(() => "FG-" + Math.floor(100000 + Math.random() * 900000), [submitted]);

  if (state.cart.length === 0 && !submitted) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold mb-2 text-gray-900">سلتك فارغة</h2>
        <p className="text-gray-500 mb-6">عليك إضافة منتجات قبل إتمام الطلب.</p>
        <button onClick={() => navigate("catalog")} className="btn hero-gradient text-white">
          تصفح المنتجات
        </button>
      </div>
    );
  }

  function validate() {
    const e: Record<string, string> = {};
    if (form.fullName.trim().length < 3) e.fullName = "الاسم مطلوب (3 أحرف على الأقل)";
    if (!/^(\+?213|0)?[5-7]\d{8}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "رقم الهاتف غير صحيح (05, 06, 07)";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "بريد إلكتروني غير صحيح";
    if (!form.wilayaCode) e.wilaya = "الولاية مطلوبة";
    if (form.baladiya.trim().length < 2) e.baladiya = "البلدية مطلوبة";
    if (form.address.trim().length < 10) e.address = "العنوان مطلوب (10 أحرف على الأقل)";
    return e;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    createOrder(form, payment, {
      subtotal: totals.subtotal,
      shipping,
      discount: totals.discount,
      total: grandTotal,
    });
    setSubmitted(orderId);
    clearActiveCoupon();
  }

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-14 fade-in">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 text-center">
          <div className="w-20 h-20 mx-auto bg-green-50 rounded-full flex items-center justify-center mb-5">
            <Check size={40} className="text-green-600" strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-extrabold mb-2 text-gray-900">تم استلام طلبك بنجاح!</h2>
          <p className="text-gray-600 mb-6">سنتواصل معك خلال الساعات القادمة عبر رقم هاتفك لتأكيد الطلب.</p>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 max-w-md mx-auto mb-8 border border-blue-100">
            <div className="text-xs text-gray-500 mb-1">رقم الطلب</div>
            <div className="text-3xl font-extrabold text-[#0b5ed7] mb-4">{submitted}</div>
            <div className="text-sm space-y-1 text-left">
              <div className="flex justify-between"><span className="text-gray-500">الاسم:</span><b>{form.fullName}</b></div>
              <div className="flex justify-between"><span className="text-gray-500">الهاتف:</span><b dir="ltr">{form.phone}</b></div>
              <div className="flex justify-between"><span className="text-gray-500">الولاية:</span><b>{getWilaya(form.wilayaCode)?.nameAr}</b></div>
              <div className="flex justify-between"><span className="text-gray-500">البلدية:</span><b>{form.baladiya}</b></div>
              <div className="flex justify-between"><span className="text-gray-500">طريقة الدفع:</span><b>{PAYMENT_METHODS.find(p => p.id === payment)?.name}</b></div>
              <div className="flex justify-between pt-2 mt-2 border-t border-blue-200"><span className="text-gray-700">المبلغ الكلي:</span><b className="text-[#0b5ed7] text-lg">{formatDZD(grandTotal)}</b></div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <button onClick={() => navigate("catalog")} className="btn hero-gradient text-white">
              تابع التسوق <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in max-w-7xl mx-auto px-4 py-8">
      <div className="text-sm text-gray-500 mb-6">الرئيسية / السلة / إتمام الطلب</div>
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">إتمام الطلب</h1>
      <p className="text-gray-500 mb-8">املأ معلوماتك لإنجاز طلبك بكل أمان وسرعة.</p>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left = info */}
        <form onSubmit={submit} className="lg:col-span-2 space-y-6" noValidate>
          {/* Customer info */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-extrabold text-lg mb-4 flex items-center gap-2 text-gray-900">
              <span className="w-8 h-8 rounded-lg hero-gradient text-white flex items-center justify-center text-sm">1</span>
              معلومات العميل
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="الاسم واللقب *" icon={<Check size={14} />} error={errors.fullName}>
                <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200" placeholder="مثال: أحمد بن يوسف" />
              </Field>
              <Field label="رقم الهاتف *" icon={<Phone size={14} />} error={errors.phone}>
                <input dir="ltr" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-right" placeholder="0550 12 34 56" />
              </Field>
              <Field label="البريد الإلكتروني (اختياري)" icon={<Mail size={14} />} error={errors.email}>
                <input dir="ltr" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-right" placeholder="you@example.com" />
              </Field>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-extrabold text-lg mb-4 flex items-center gap-2 text-gray-900">
              <span className="w-8 h-8 rounded-lg hero-gradient text-white flex items-center justify-center text-sm">2</span>
              عنوان التوصيل
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="الولاية *" icon={<MapPin size={14} />} error={errors.wilaya}>
                <select value={form.wilayaCode} onChange={(e) => setForm({ ...form, wilayaCode: +e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white">
                  {WILAYAS.map((w) => (
                    <option key={w.code} value={w.code}>
                      {w.code.toString().padStart(2, "0")} — {w.nameAr} — {w.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="البلدية *" icon={<Building2 size={14} />} error={errors.baladiya}>
                <input value={form.baladiya} onChange={(e) => setForm({ ...form, baladiya: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200" placeholder="اسم البلدية" />
              </Field>
              <div className="md:col-span-2">
                <Field label="العنوان الكامل *" icon={<MapPin size={14} />} error={errors.address}>
                  <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                    rows={3} className="w-full px-4 py-2.5 rounded-xl border border-gray-200"
                    placeholder="العنوان الدقيق: الحي، الشارع، رقم البناء، الطابق، رقم الدار..." />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="ملاحظات إضافية (اختياري)">
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200"
                    placeholder="مثال: الاتصال قبل الوصول، جوار البريد المركزي..." />
                </Field>
              </div>
            </div>
          </div>

          {/* Payment methods */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="font-extrabold text-lg mb-4 flex items-center gap-2 text-gray-900">
              <span className="w-8 h-8 rounded-lg hero-gradient text-white flex items-center justify-center text-sm">3</span>
              طريقة الدفع
            </h2>
            <div className="grid md:grid-cols-2 gap-3">
              {PAYMENT_METHODS.map((m) => (
                <label key={m.id}
                  className={`flex items-start gap-3 rounded-xl border-2 p-4 cursor-pointer transition-base ${payment === m.id ? "border-[#0b5ed7] bg-blue-50" : "border-gray-100 hover:border-gray-200"} ${!m.available ? "opacity-50 cursor-not-allowed" : ""}`}>
                  <input type="radio" name="payment" value={m.id} checked={payment === m.id}
                    disabled={!m.available} onChange={(e) => setPayment(e.target.value)} className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-2xl">{m.icon}</span>
                      <span className="font-bold text-gray-900">{m.name}</span>
                      {!m.available && <span className="badge bg-amber-100 text-amber-700">قريباً</span>}
                    </div>
                    <div className="text-xs text-gray-500">{m.note}</div>
                  </div>
                  {payment === m.id && <Check size={18} className="text-[#0b5ed7] mt-1" />}
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="w-full btn hero-gradient text-white text-lg py-4 shadow-lg">
            <ShieldCheck size={20} /> تأكيد الطلب والدفع — {formatDZD(grandTotal)}
          </button>
          <p className="text-xs text-gray-500 text-center">
            بالضغط على زر التأكيد أنت توافق على شروط الاستخدام وسياسة الخصوصية. جميع بياناتك مشفرة ومحمية.
          </p>
        </form>

        {/* Right = summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="font-extrabold text-lg mb-4 flex items-center gap-2 text-gray-900">
              <Package size={18} className="text-[#0b5ed7]" /> ملخّص الطلب ({state.cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>
            <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
              {state.cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3 border-b border-gray-100 pb-3">
                  <img src={item.product.images[0]?.url} alt="" className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold line-clamp-1 text-gray-800">{item.product.name}</div>
                    <div className="text-xs text-gray-500">× {item.quantity}</div>
                  </div>
                  <div className="text-sm font-bold text-[#0b5ed7] whitespace-nowrap">
                    {formatDZD(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-gray-500">المجموع الفرعي</span><span className="font-semibold">{formatDZD(totals.subtotal)}</span></div>
              {totals.discount > 0 && <div className="flex justify-between text-green-700"><span>خصم الكوبون ({state.activeCoupon})</span><span>- {formatDZD(totals.discount)}</span></div>}
              <div className="flex justify-between">
                <span className="text-gray-500">الشحن ({wilaya?.nameAr})</span>
                <span className="font-semibold">
                  {freeShipping ? <span className="text-green-600">مجاني</span> : formatDZD(shipping)}
                </span>
              </div>
              <div className="text-xs text-gray-400">المدة المتوقعة: {wilaya?.deliveryDays}</div>
              {!freeShipping && <div className="text-xs text-amber-600">أطلب بـ {formatDZD((wilaya?.freeAbove || 0) - totals.subtotal)} أكثر واحصل على شحن مجاني!</div>}
            </div>
            <div className="flex justify-between items-center pt-4 border-t-2 border-gray-100">
              <span className="font-bold text-gray-900">المجموع الكلي</span>
              <span className="font-extrabold text-2xl text-[#0b5ed7]">{formatDZD(grandTotal)}</span>
            </div>
            <div className="mt-4 text-xs text-gray-500 flex items-center gap-2">
              <ShieldCheck size={14} className="text-green-600" /> معاملة آمنة 100% — الضريبة والمصاريف مدرجة
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, icon, error, children }: { label: string; icon?: React.ReactNode; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
        {icon}<span>{label}</span>
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">⚠️ {error}</p>}
    </div>
  );
}
