import React, { useState, useEffect, useMemo } from "react";
import { PRODUCTS } from "./data/products";
import { COUPONS } from "./data/coupons";
import { loadFromStorage, saveToStorage } from "./utils/storage";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import CartView from "./components/CartView";
import PaymentPage from "./components/PaymentPage";
import OrderSuccess from "./components/OrderSuccess";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import GrassIcon from "@mui/icons-material/Grass";
import { getStyles } from "./styles/globalStyles";





const GroceryMart = () => {
  const [splashDone, setSplashDone] = useState(false);
  const [appVisible, setAppVisible] = useState(false);

  const [dark, setDark] = useState(() => loadFromStorage("grocerymart_dark", false));
  const [cart, setCart] = useState(() => loadFromStorage("grocerymart_cart", {}));
  const [coupon, setCoupon] = useState(() => loadFromStorage("grocerymart_coupon", null));

  const [view, setView] = useState("shop");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Item");
  const [sort, setSort] = useState("Default");
  const [toast, setToast] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuClosing, setMobileMenuClosing] = useState(false);
  const [email, setEmail] = useState("");


  // localStorage logic
  useEffect(() => saveToStorage("grocerymart_dark", dark), [dark]);
  useEffect(() => saveToStorage("grocerymart_cart", cart), [cart]);
  useEffect(() => {
    if (coupon) saveToStorage("grocerymart_coupon", coupon);
    else localStorage.removeItem("grocerymart_coupon");
  }, [coupon]);

  const handleSplashDone = () => {
    setSplashDone(true);
    setTimeout(() => setAppVisible(true), 100);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handleSubscribe = () => {
    if (email && email.includes("@") && email.includes(".")) {
      showToast(`📧 Thanks for subscribing! Get ready for fresh offers delivered to ${email}!`);
      setEmail("");
    } else if (email) showToast("⚠️ Please enter a valid email address!");
    else showToast("📧 Please enter your email address to subscribe!");
  };

  const addToCart = (product) => {
    setCart(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    showToast(`✨ ${product.name} added to cart!`);
  };

  const updateQty = (id, delta) => {
    setCart(prev => {
      const newQty = (prev[id] || 0) + delta;
      if (newQty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: newQty };
    });
  };

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      setMobileMenuClosing(true);
      setTimeout(() => {
        setMobileMenuOpen(false);
        setMobileMenuClosing(false);
      }, 300);
    } else setMobileMenuOpen(true);
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartProducts = PRODUCTS.filter(p => cart[p.id]);
  const subtotal = cartProducts.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const discount = coupon ? subtotal * COUPONS[coupon].discount : 0;
  const total = subtotal - discount;

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(p =>
      (category === "All Item" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "Price: Low to High") list.sort((a, b) => a.price - b.price);
    else if (sort === "Price: High to Low") list.sort((a, b) => b.price - a.price);
    else if (sort === "Name A-Z") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [search, category, sort]);

  const proceedToPayment = () => {
    if (cartProducts.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    setView("payment");
  };

  const handlePaymentSuccess = () => {
    setCart({});
    setCoupon(null);
    setView("success");
    showToast("🎉 Order placed successfully! Your fresh groceries are on the way 🚚");
  };

  const continueShopping = () => setView("shop");

  const styles = getStyles(dark, appVisible);

  return (
    <>
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}
      <div style={styles.app}>
        <style>{`
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { margin: 0; padding: 0; overflow-x: hidden; }
          #root { width: 100%; margin: 0; padding: 0; }
          nav {
            position: sticky !important;
            top: 0 !important;
            z-index: 1100 !important;
          }
          
          @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes bounceIn { 0% { opacity: 0; transform: scale(0.9); } 80% { transform: scale(1.02); } 100% { opacity: 1; transform: scale(1); } }
          @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
          @keyframes floatBadge { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-3px) rotate(3deg); } }
          @keyframes slideUp { from { opacity: 0; transform: translateX(-50%) translateY(20px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
          .product-card:hover { transform: translateY(-8px) scale(1.02); box-shadow: 0 20px 40px rgba(0,0,0,0.2); }
          button:hover, .add-btn:hover, .social-icon:hover { transform: scale(1.05); filter: brightness(1.05); }
          button:active { transform: scale(0.98); }
          .footer-link:hover { color: #3cb371 !important; }
          .newsletter-input:focus { border-color: #3cb371 !important; box-shadow: 0 0 0 3px rgba(46,139,86,0.2); transform: scale(1.02); }
          .newsletter-btn:hover { transform: scale(1.05); background: linear-gradient(135deg, #267c4a, #2e9e5e); }
          .hero-icon-group { display:flex; gap:16px; font-size:64px; filter:drop-shadow(0 10px 20px rgba(0,0,0,0.2)); animation:float 3s ease-in-out infinite; flex-wrap:wrap; justify-content:center; }
          @media (max-width: 768px) { .hero-icon-group { gap:12px; font-size:48px; margin-top:24px; } }
          @media (max-width: 480px) { .hero-icon-group { gap:10px; font-size:36px; margin-top:20px; } }
          @media (min-width: 992px) { .desktop-filters { display: flex !important; } }
          @media (max-width: 991px) { .desktop-filters { display: none !important; } button.mobile-menu-btn { display: flex !important; } }
          @media (max-width: 768px) {
            .cart-responsive { flex-direction: column; }
            .cart-item { flex-direction: column; align-items: flex-start !important; gap: 12px !important; }
            .hero-title { font-size: 28px !important; }
            .product-grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)) !important; }
            nav { padding: 12px 20px !important; }
            .footer-content { gap: 30px !important; }
            .hero { margin: 16px !important; padding: 32px 24px !important; flex-direction: column !important; text-align: center !important; }
            .hero-text { text-align: center !important; max-width: 100% !important; }
            .stats, .grid, .cartPage { padding-left: 16px !important; padding-right: 16px !important; }
            .order-summary { width: 100% !important; }
            .newsletter-box { flex-direction: column; }
            .newsletter-input-wrapper { width: 100%; }
            .newsletter-btn { justify-content: center; width: 100%; }
          }
          @media (max-width: 480px) {
            .product-grid { grid-template-columns: 1fr !important; }
            .hero { padding: 24px !important; margin: 12px !important; flex-direction: column !important; text-align: center !important; }
            .hero-text { text-align: center !important; }
            .cart-btn span:first-child { display: none; }
            .cart-btn { padding: 10px 16px !important; }
            .hero-title { font-size: 24px !important; }
            .cart-item { gap: 10px !important; }
            .cart-item-icon { font-size: 36px !important; }
            .cart-item-total { font-size: 18px !important; }
          }
        `}</style>

        <Navbar
          dark={dark}
          setDark={setDark}
          view={view}
          setView={setView}
          totalItems={totalItems}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          mobileMenuOpen={mobileMenuOpen}
          mobileMenuClosing={mobileMenuClosing}
          toggleMobileMenu={toggleMobileMenu}
          styles={styles}
        />

        {view === "shop" && (
          <>
            <Hero styles={styles} />
            <div style={styles.stats}>
              <span style={styles.statsText}>
                <GrassIcon style={{ fontSize: 12, marginRight: 6 }} /> {filtered.length} fresh products
              </span>
            </div>
            <ProductGrid
              products={filtered}
              cart={cart}
              onAdd={addToCart}
              onUpdateQty={updateQty}
              styles={styles}
            />
          </>
        )}

        {view === "cart" && (
          <CartView
            cartProducts={cartProducts}
            cart={cart}
            onUpdateQty={updateQty}
            subtotal={subtotal}
            discount={discount}
            total={total}
            coupon={coupon}
            setCoupon={setCoupon}
            onCheckout={proceedToPayment}
            setView={setView}
            styles={styles}
          />
        )}

        {view === "payment" && (
          <PaymentPage
            total={total}
            onSuccess={handlePaymentSuccess}
            onBack={() => setView("cart")}
            dark={dark}
          />
        )}

        {view === "success" && (
          <OrderSuccess onContinue={continueShopping} dark={dark} />
        )}

        <Footer
          styles={styles}
          email={email}
          setEmail={setEmail}
          handleSubscribe={handleSubscribe}
          setView={setView}
        />

        <Toast message={toast} styles={styles} />
      </div>
    </>
  );
};

export default GroceryMart;