import { X, Trash2, ShoppingCart, Tag, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { formatDZD } from "../data";
import type { Store } from "../useStore";

export function CartDrawer({ store }: { store: Store }) {
  const { state, toggleCart, updateQty, removeFromCart, clearCart, applyCoupon, clearActiveCoupon, navigate, totals } = store;
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");

  function apply() {
    const before = state.activeCoupon;
    applyCoupon(couponInput);
    setTimeout(() => {
      if (state.activeCoupon === before) {
        setCouponError("كوبون غير صالح");
      } else {
        setCouponError("");
        setCouponInput("");
      }
    }, 0);
  }

  if (!state.cartOpen) return null;

  const shipping = state.cart.length ? 500 : 0; // default preview
  const grandTotal = totals.subtotal - totals.discount + shipping;

  return (
    <div className="fixed inset-0 z-50" dir="rtl">
      <div className="absolute inset-0 bg-black/50" onClick={toggleCart}></div>
      <div className="absolute top-0 bottom-0 left-0 w-full max-w-md bg-white shadow-2xl flex flex-col fade-in">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingCart size={20} className="text-[#0b5ed7]" />
            <h3 className="font-extrabold text-lg">سلة التسوق</h3>
            <span className="badge bg-blue-50 text-[#0b5ed7]">{state.cart.reduce((s, i) => s + i.quantity, 0)} منتجات</span>
          </div>
          <button onClick={toggleCart} className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center">
            <X size={18} />
          </button>
        </div>

        {state.cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h4 className="font-bold text-lg mb-2 text-gray-900">سلتك فارغة</h4>
            <p className="text-gray-500 mb-6 text-sm">ابداً التسوق الآن واحصل على أفضل العروض!</p>
            <button
              onClick={() => { toggleCart(); navigate("catalog"); }}
              className="btn hero-gradient text-white"
            >
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {state.cart.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-3 shadow-sm">
                  <img src={item.product.images[0]?.url} alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover cursor-pointer"
                    onClick={() => { toggleCart(); navigate("product", item.product.id); }} />
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-sm line-clamp-2 text-gray-800">{item.product.name}</h5>
                    <div className="text-[#0b5ed7] font-extrabold text-sm mt-1">{formatDZD(item.product.price)}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-gray-200 rounded-lg text-sm">
                        <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="w-7 h-7">−</button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="w-7 h-7">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 text-xs hover:bg-red-50 p-1.5 rounded-lg">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="text-left text-sm font-bold text-gray-800 min-w-[70px]">
                    {formatDZD(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}

              {/* Coupon */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mt-4">
                <div className="flex items-center gap-2 mb-2">
                  <Tag size={16} className="text-[#0b5ed7]" />
                  <span className="font-bold text-sm text-gray-800">لديك كوبون خصم؟</span>
                </div>
                {state.activeCoupon ? (
                  <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-sm text-green-800">
                    <span>✓ تم تطبيق الكوبون: <b>{state.activeCoupon}</b></span>
                    <button onClick={() => clearActiveCoupon()} className="text-xs underline">إزالة</button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input value={couponInput} onChange={(e) => setCouponInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && apply()}
                      placeholder="مثال: FIXGO10"
                      className="flex-1 px-3 py-2 rounded-lg bg-white border border-gray-200 text-sm text-center" />
                    <button onClick={apply} className="btn hero-gradient text-white text-sm">تطبيق</button>
                  </div>
                )}
                {couponError && <p className="text-xs text-red-600 mt-2">{couponError}</p>}
              </div>
            </div>

            {/* Totals */}
            <div className="border-t border-gray-100 p-4 bg-white">
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-gray-500">المجموع الفرعي</span><span className="font-semibold">{formatDZD(totals.subtotal)}</span></div>
                {totals.discount > 0 && <div className="flex justify-between text-green-700"><span>الخصم</span><span>- {formatDZD(totals.discount)}</span></div>}
                <div className="flex justify-between"><span className="text-gray-500">الشحن (تقديري)</span><span className="font-semibold">{formatDZD(shipping)}</span></div>
                <div className="flex justify-between pt-3 border-t border-gray-100">
                  <span className="font-bold text-gray-800">المجموع الكلي</span>
                  <span className="font-extrabold text-xl text-[#0b5ed7]">{formatDZD(grandTotal)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={clearCart} className="btn bg-gray-100 text-gray-700 text-sm flex-1">
                  <Trash2 size={14} /> إفراغ السلة
                </button>
                <button
                  onClick={() => { toggleCart(); navigate("checkout"); }}
                  className="btn hero-gradient text-white flex-[2]"
                >
                  إتمام الطلب <ArrowLeft size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
