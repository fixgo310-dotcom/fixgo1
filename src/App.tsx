import { useStore } from "./useStore";
import { Header, Footer, TrustBar, MobileSearchBar } from "./components";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CheckoutPage from "./pages/CheckoutPage";
import AdminPanel from "./pages/AdminPanel";
import { CartDrawer } from "./pages/CartDrawer";

function App() {
  const store = useStore();
  const { state, navigate } = store;

  return (
    <div dir="rtl" className="min-h-screen flex flex-col">
      <Header store={store} />
      <MobileSearchBar store={store} />
      <TrustBar />
      <main className="flex-1">
        {state.page === "home" && <HomePage store={store} />}
        {state.page === "catalog" && <CatalogPage store={store} />}
        {state.page === "product" && <ProductPage store={store} />}
        {state.page === "checkout" && <CheckoutPage store={store} />}
        {state.page === "admin" && <AdminPanel store={store} />}
      </main>
      <Footer navigate={navigate} />
      <CartDrawer store={store} />
    </div>
  );
}

export default App;
