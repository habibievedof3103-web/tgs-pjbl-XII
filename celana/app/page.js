"use client";

import { useEffect, useMemo, useState } from "react";

const WHATSAPP_NUMBER = "6285707088886";
const FALLBACK_IMG = "https://placehold.co/500x500/101832/e2e8f0?text=Foto+Celana";

const DEFAULT_PRODUCTS = [
  { id: 1, name: "Noctyres Urban Cargo Tactical Pants", category: "CARGO", price: 275000, badge: "TERLARIS", image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600&q=80" },
  { id: 2, name: "Noctyres Slimfit Stretch Chino", category: "CHINO", price: 245000, badge: "BARU", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80" },
  { id: 3, name: "Noctyres Dark Indigo Denim Jeans", category: "DENIM JEANS", price: 345000, badge: "FAVORIT", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80" },
  { id: 4, name: "Noctyres Comfy Fleece Jogger Pants", category: "JOGGER", price: 220000, badge: "PROMO", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80" },
  { id: 5, name: "Noctyres Formal Office Trouser", category: "TROUSER", price: 295000, badge: "OFFICE", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80" },
  { id: 6, name: "Noctyres Casual Summer Short Pants", category: "SHORT PANTS", price: 175000, badge: "CASUAL", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&q=80" },
  { id: 7, name: "Noctyres Heavyweight Cargo Outdoor", category: "CARGO", price: 310000, badge: "NEW", image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80" },
  { id: 8, name: "Noctyres Classic Regular Chino", category: "CHINO", price: 235000, badge: "POPULER", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80" },
  { id: 9, name: "Noctyres Washed Blue Vintage Denim", category: "DENIM JEANS", price: 360000, badge: "VINTAGE", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80" },
  { id: 10, name: "Noctyres Streetwear Techwear Jogger", category: "JOGGER", price: 260000, badge: "TRENDY", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80" },
  { id: 11, name: "Noctyres Tailored Pleated Dress Trouser", category: "TROUSER", price: 320000, badge: "ELEGANT", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80" },
  { id: 12, name: "Noctyres Ripstop Tactical Utility Cargo", category: "CARGO", price: 290000, badge: "LIMITED", image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&q=80" },
  { id: 13, name: "Noctyres Korean Wide-Leg Chino Pants", category: "CHINO", price: 270000, badge: "HITS", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=600&q=80" },
  { id: 14, name: "Noctyres Raw Edged Denim Short Pants", category: "SHORT PANTS", price: 195000, badge: "SUMMER", image: "https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&q=80" },
  { id: 15, name: "Noctyres Athletic Tapered Track Jogger", category: "JOGGER", price: 230000, badge: "SPORTY", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80" },
];

const CATEGORIES = ["ALL", "CARGO", "CHINO", "DENIM JEANS", "JOGGER", "TROUSER", "SHORT PANTS"];
const SIZES = ["S", "M", "L", "XL", "XXL"];

function formatRupiah(amount) {
  return "Rp " + Number(amount).toLocaleString("id-ID");
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function Home() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [orderStats, setOrderStats] = useState({ count: 0, revenue: 0 });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("M");

  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [voucherCode, setVoucherCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [voucherStatus, setVoucherStatus] = useState({ type: "", message: "" });

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [dashboardModalOpen, setDashboardModalOpen] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  const [buyerName, setBuyerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Transfer Bank (BCA / BRI / Mandiri)");
  const [buyerAddress, setBuyerAddress] = useState("");
  const [buyerNote, setBuyerNote] = useState("");

  const [toast, setToast] = useState("");
  const [copyLabel, setCopyLabel] = useState("Salin Voucher (-25%)");

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "CARGO",
    price: "",
    image: "",
  });

  // Load from localStorage on mount (client-only)
  useEffect(() => {
    setProducts(loadJSON("noctyres_products", DEFAULT_PRODUCTS));
    setCart(loadJSON("noctyres_cart", []));
    setOrderStats(loadJSON("noctyres_order_stats", { count: 0, revenue: 0 }));
    setIsAdminLoggedIn(localStorage.getItem("noctyres_admin_auth") === "true");
    setHydrated(true);
  }, []);

  // Persist to localStorage after hydration
  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("noctyres_products", JSON.stringify(products));
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("noctyres_cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("noctyres_order_stats", JSON.stringify(orderStats));
  }, [orderStats, hydrated]);

  // Auto-hide toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return products.filter((item) => {
      const matchCategory = selectedCategory === "ALL" || item.category === selectedCategory;
      const matchSearch =
        item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  const discountAmount = Math.round(subtotal * appliedDiscount);
  const total = subtotal - discountAmount;

  function openSizeModal(product) {
    setActiveProduct(product);
    setSelectedSize("M");
    setSizeModalOpen(true);
  }

  function confirmAddToCart() {
    if (!activeProduct) return;
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.id === activeProduct.id && item.size === selectedSize);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          id: activeProduct.id,
          name: activeProduct.name,
          price: activeProduct.price,
          image: activeProduct.image,
          size: selectedSize,
          qty: 1,
        },
      ];
    });
    setSizeModalOpen(false);
    setToast(`✓ ${activeProduct.name} (${selectedSize}) masuk keranjang`);
  }

  function updateCartQty(index, delta) {
    setCart((prev) => {
      const next = [...prev];
      const newQty = next[index].qty + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...next[index], qty: newQty };
      }
      return next;
    });
  }

  function removeCartItem(index) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  function applyVoucher() {
    const code = voucherCode.trim().toUpperCase();
    if (code === "NOCTYRESILVER") {
      setAppliedDiscount(0.25);
      setVoucherStatus({ type: "success", message: "✓ Kode voucher NOCTYRESILVER berhasil dipakai (Diskon 25%)!" });
    } else {
      setAppliedDiscount(0);
      setVoucherStatus({ type: "error", message: "✕ Kode voucher tidak valid." });
    }
  }

  function copyVoucher() {
    navigator.clipboard?.writeText("NOCTYRESILVER");
    setCopyLabel("Tersalin: NOCTYRESILVER");
    setTimeout(() => setCopyLabel("Salin Voucher (-25%)"), 2000);
  }

  function checkoutWhatsApp(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    const itemsText = cart
      .map((item, i) => `${i + 1}. ${item.name} (Size: ${item.size}) x${item.qty} = ${formatRupiah(item.price * item.qty)}`)
      .join("\n");

    let message = `Halo Admin *noctyreshopp*, saya ingin memesan celana berikut:\n\n`;
    message += `*DETAIL PESANAN:*\n${itemsText}\n\n`;
    message += `Subtotal: ${formatRupiah(subtotal)}\n`;
    if (discountAmount > 0) {
      message += `Voucher (NOCTYRESILVER -25%): -${formatRupiah(discountAmount)}\n`;
    }
    message += `*Total Pembayaran: ${formatRupiah(total)}*\n\n`;
    message += `*DATA PENERIMA:*\n`;
    message += `Nama: ${buyerName.trim()}\n`;
    message += `Metode Bayar: ${paymentMethod}\n`;
    message += `Alamat: ${buyerAddress.trim()}\n`;
    if (buyerNote.trim()) message += `Catatan: ${buyerNote.trim()}\n`;

    setOrderStats((prev) => ({ count: prev.count + 1, revenue: prev.revenue + total }));

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");

    setCart([]);
    setAppliedDiscount(0);
    setVoucherCode("");
    setVoucherStatus({ type: "", message: "" });
    setCartModalOpen(false);
    setToast("✓ Mengarahkan ke WhatsApp...");
  }

  function handleAdminButton() {
    if (isAdminLoggedIn) {
      setDashboardModalOpen(true);
    } else {
      setLoginError("");
      setLoginModalOpen(true);
    }
  }

  function submitAdminLogin(e) {
    e.preventDefault();
    if (loginUser.trim() === "admin" && loginPass.trim() === "admin123") {
      setIsAdminLoggedIn(true);
      localStorage.setItem("noctyres_admin_auth", "true");
      setLoginModalOpen(false);
      setDashboardModalOpen(true);
      setLoginUser("");
      setLoginPass("");
      setLoginError("");
    } else {
      setLoginError("Username atau password salah!");
    }
  }

  function logoutAdmin() {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("noctyres_admin_auth");
    setDashboardModalOpen(false);
  }

  function addNewProduct(e) {
    e.preventDefault();
    const name = newProduct.name.trim();
    const price = Number(newProduct.price);
    const image = newProduct.image.trim();
    if (!name || !price || !image) return;
    setProducts((prev) => [
      { id: Date.now(), name, category: newProduct.category, price, badge: "BARU", image },
      ...prev,
    ]);
    setNewProduct({ name: "", category: "CARGO", price: "", image: "" });
    setToast("✓ Produk baru ditambahkan");
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setToast("Produk dihapus dari katalog");
  }

  function resetDefaultProducts() {
    setProducts(DEFAULT_PRODUCTS);
    setToast("Data katalog dikembalikan ke awal");
  }

  return (
    <>
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-[#0a1022]/95 backdrop-blur border-b border-slate-800/80 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white">N</div>
            <div>
              <h1 className="text-sm font-bold leading-tight">noctyreshopp</h1>
              <p className="text-[11px] text-slate-400">Pusat Penjualan Celana</p>
            </div>
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari celana (Cargo, Chino, Denim...)"
            className="w-full sm:w-80 md:w-96 bg-[#101832] border border-slate-700/80 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCartModalOpen(true)}
              className="bg-[#121c3a] hover:bg-[#1a2852] border border-slate-700/80 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
            >
              <span>🛒 Keranjang</span>
              <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cartCount}</span>
            </button>
            <button
              onClick={handleAdminButton}
              className={`bg-[#121c3a] hover:bg-blue-600 border px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                isAdminLoggedIn ? "border-blue-500 text-blue-300" : "border-slate-700/80"
              }`}
            >
              {isAdminLoggedIn ? "📊 Dashboard Admin" : "⚙️ Admin Panel"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 py-6 flex-1">
        {/* Hero + Voucher */}
        <section className="bg-[#0c142c] border border-slate-800/90 rounded-2xl p-5 sm:p-6 mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-block bg-blue-950/90 border border-blue-800/60 text-blue-300 text-[11px] font-medium px-3 py-1 rounded-full mb-3">
              Koleksi Celana & Jeans Terkini
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
              Pusat Penjualan Celana Terlengkap di noctyreshopp
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Temukan berbagai model celana premium mulai dari Cargo, Chino, Denim Jeans, Jogger, Trouser, hingga Short Pants dengan kualitas standar distro terbaik.
            </p>
          </div>

          <div className="bg-[#111b3a] border border-blue-900/50 rounded-xl p-4 sm:min-w-[250px] text-center">
            <p className="text-[10px] font-bold tracking-wider text-blue-400 uppercase mb-1">Voucher Diskon Toko</p>
            <p className="text-base font-extrabold tracking-wide text-white mb-2.5">NOCTYRESILVER</p>
            <button
              onClick={copyVoucher}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-3 rounded-lg transition"
            >
              {copyLabel}
            </button>
          </div>
        </section>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-[#101832] hover:bg-[#18244a] text-slate-300 border border-slate-800"
              }`}
            >
              {cat === "ALL" ? "Semua" : cat === "DENIM JEANS" ? "Denim Jeans" : cat.charAt(0) + cat.slice(1).toLowerCase().replace(" pants", " Pants")}
            </button>
          ))}
        </div>

        {/* Grid Produk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredProducts.length === 0 ? (
            <p className="col-span-full text-center text-slate-400 py-10">Produk celana tidak ditemukan.</p>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#0c142c] border border-slate-800/90 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-600 transition"
              >
                <div>
                  <div className="relative h-48 w-full bg-[#101832] overflow-hidden">
                    <span className="z-10 absolute top-2.5 left-2.5 bg-blue-600/95 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                      {product.badge || "BARU"}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                    />
                  </div>
                  <div className="p-3.5">
                    <p className="text-[10px] font-semibold tracking-wider text-blue-400 uppercase mb-1">{product.category}</p>
                    <h3 className="text-xs sm:text-sm font-semibold text-white leading-snug mb-2">{product.name}</h3>
                    <p className="text-xs font-bold text-slate-200">{formatRupiah(product.price)}</p>
                  </div>
                </div>
                <div className="px-3.5 pb-3.5">
                  <button
                    onClick={() => openSizeModal(product)}
                    className="w-full bg-[#121c3a] hover:bg-blue-600 border border-slate-700/80 hover:border-blue-500 text-white text-xs font-medium py-2 rounded-lg transition"
                  >
                    🛒 Pilih Ukuran
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-emerald-400/40">
          {toast}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#090e1f] border-t border-slate-800/80 px-4 py-5 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
          <div>
            <p className="font-bold text-white mb-0.5">noctyreshopp</p>
            <p>Pusat penjualan khusus celana pria &amp; wanita terpercaya dengan kualitas terbaik.</p>
          </div>
          <p>© 2026 noctyreshopp. All rights reserved.</p>
        </div>
      </footer>

      {/* Modal Pilih Ukuran */}
      {sizeModalOpen && activeProduct && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c142c] border border-slate-700 rounded-2xl w-full max-w-sm p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="w-14 h-14 rounded-lg object-cover bg-slate-800"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }}
                />
                <div>
                  <p className="text-[10px] font-bold text-blue-400 uppercase">{activeProduct.category}</p>
                  <h3 className="text-sm font-bold text-white leading-snug">{activeProduct.name}</h3>
                  <p className="text-xs font-semibold text-slate-300 mt-0.5">{formatRupiah(activeProduct.price)}</p>
                </div>
              </div>
              <button onClick={() => setSizeModalOpen(false)} className="text-slate-400 hover:text-white text-xl leading-none">×</button>
            </div>

            <p className="text-xs text-slate-300 mb-2 font-medium">Pilih Ukuran Celana:</p>
            <div className="grid grid-cols-5 gap-2 mb-5">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 rounded-lg text-xs font-bold border transition ${
                    selectedSize === size
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-slate-700 bg-[#101832] hover:border-blue-500"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <button
              onClick={confirmAddToCart}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-xl transition"
            >
              + Masukkan ke Keranjang
            </button>
          </div>
        </div>
      )}

      {/* Modal Keranjang & Checkout */}
      {cartModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0c142c] border border-slate-700 rounded-2xl w-full max-w-2xl p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div>
                <h3 className="text-base font-bold text-white">🛒 Keranjang Belanja &amp; Checkout</h3>
                <p className="text-xs text-slate-400">Periksa pesananmu lalu kirim langsung ke WhatsApp Admin.</p>
              </div>
              <button onClick={() => setCartModalOpen(false)} className="bg-[#121c3a] hover:bg-slate-700 px-3 py-1.5 rounded-lg text-xs text-slate-300">
                Tutup ✕
              </button>
            </div>

            {/* Items */}
            <div className="max-h-60 overflow-y-auto space-y-2.5 mb-4 pr-1">
              {cart.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  Keranjang belanja masih kosong. Silakan pilih celana terlebih dahulu!
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={`${item.id}-${item.size}-${index}`} className="flex items-center justify-between gap-3 bg-[#101832] border border-slate-800 rounded-xl p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover bg-slate-800 shrink-0"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }}
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                        <p className="text-[11px] text-blue-400 font-semibold">Ukuran: {item.size}</p>
                        <p className="text-xs text-slate-300">{formatRupiah(item.price)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button type="button" onClick={() => updateCartQty(index, -1)} className="w-6 h-6 rounded bg-[#0c142c] border border-slate-700 hover:border-blue-500 text-xs font-bold">-</button>
                      <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(index, 1)} className="w-6 h-6 rounded bg-[#0c142c] border border-slate-700 hover:border-blue-500 text-xs font-bold">+</button>
                      <button type="button" onClick={() => removeCartItem(index)} className="ml-1 text-red-400 hover:text-red-300 text-xs font-semibold">Hapus</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <>
                {/* Voucher */}
                <div className="bg-[#101832] border border-slate-800 rounded-xl p-3 mb-4">
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">Punya Kode Voucher?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={voucherCode}
                      onChange={(e) => setVoucherCode(e.target.value)}
                      placeholder="Masukkan kode (misal: NOCTYRESILVER)"
                      className="flex-1 bg-[#0c142c] border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white uppercase focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={applyVoucher}
                      className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded-lg transition"
                    >
                      Pakai
                    </button>
                  </div>
                  {voucherStatus.message && (
                    <p className={`text-[11px] mt-1.5 ${voucherStatus.type === "success" ? "text-emerald-400" : "text-red-400"}`}>
                      {voucherStatus.message}
                    </p>
                  )}
                </div>

                {/* Summary */}
                <div className="bg-[#101832] border border-slate-800 rounded-xl p-3.5 mb-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span>{formatRupiah(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Diskon Voucher (25%)</span>
                      <span>- {formatRupiah(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-white border-t border-slate-800 pt-2">
                    <span>Total Bayar</span>
                    <span>{formatRupiah(total)}</span>
                  </div>
                </div>

                {/* Checkout form */}
                <form onSubmit={checkoutWhatsApp} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Nama Penerima *</label>
                      <input
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full bg-[#101832] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Metode Pembayaran *</label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full bg-[#101832] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                      >
                        <option value="Transfer Bank (BCA / BRI / Mandiri)">Transfer Bank (BCA / BRI / Mandiri)</option>
                        <option value="QRIS / E-Wallet (Dana / OVO / GoPay)">QRIS / E-Wallet (Dana / OVO / GoPay)</option>
                        <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">Alamat Lengkap Pengiriman *</label>
                    <textarea
                      rows={2}
                      required
                      value={buyerAddress}
                      onChange={(e) => setBuyerAddress(e.target.value)}
                      placeholder="Jl. Contoh No. 12, Kecamatan, Kota, Kode Pos"
                      className="w-full bg-[#101832] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 mb-1">Catatan (Opsional)</label>
                    <input
                      type="text"
                      value={buyerNote}
                      onChange={(e) => setBuyerNote(e.target.value)}
                      placeholder="Contoh: Tolong bungkus rapi / kirim sore"
                      className="w-full bg-[#101832] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>💬 Checkout Sekarang via WhatsApp</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Modal Login Admin */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0c142c] border border-slate-700 rounded-2xl w-full max-w-sm p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white">🔐 Login Admin Panel</h3>
              <button onClick={() => setLoginModalOpen(false)} className="text-slate-400 hover:text-white text-lg">×</button>
            </div>
            <p className="text-xs text-slate-400 mb-4">Masuk untuk memantau pesanan dan mengelola katalog celana.</p>

            <form onSubmit={submitAdminLogin} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-[#101832] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="admin123"
                  className="w-full bg-[#101832] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              {loginError && <p className="text-xs text-red-400">{loginError}</p>}
              <div className="bg-blue-950/50 border border-blue-800/50 rounded-lg p-2.5 text-[11px] text-blue-300">
                Demo Login: <b>admin</b> / <b>admin123</b>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2.5 rounded-lg transition">
                Masuk ke Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Dashboard Admin */}
      {dashboardModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0c142c] border border-slate-700 rounded-2xl w-full max-w-4xl p-6 shadow-2xl my-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
              <div>
                <h3 className="text-lg font-bold text-white">📊 Dashboard Pemantauan Admin</h3>
                <p className="text-xs text-slate-400">Kelola stok produk, pantau aktivitas keranjang, dan cek pesanan masuk.</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={logoutAdmin} className="bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-700/50 px-3 py-1.5 rounded-lg text-xs font-medium transition">
                  Logout
                </button>
                <button onClick={() => setDashboardModalOpen(false)} className="bg-[#121c3a] hover:bg-slate-700 px-3 py-1.5 rounded-lg text-xs text-slate-300">
                  Tutup ✕
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="bg-[#101832] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[11px] text-slate-400">Total Produk</p>
                <p className="text-xl font-bold text-white mt-1">{products.length}</p>
              </div>
              <div className="bg-[#101832] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[11px] text-slate-400">Item di Keranjang</p>
                <p className="text-xl font-bold text-blue-400 mt-1">{cartCount}</p>
              </div>
              <div className="bg-[#101832] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[11px] text-slate-400">Checkout WhatsApp</p>
                <p className="text-xl font-bold text-emerald-400 mt-1">{orderStats.count}</p>
              </div>
              <div className="bg-[#101832] border border-slate-800 rounded-xl p-3.5">
                <p className="text-[11px] text-slate-400">Estimasi Omzet</p>
                <p className="text-base sm:text-lg font-bold text-amber-400 mt-1">{formatRupiah(orderStats.revenue)}</p>
              </div>
            </div>

            {/* Add product */}
            <div className="bg-[#101832] border border-slate-800 rounded-xl p-4 mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3">+ Tambah Produk Celana Baru</h4>
              <form onSubmit={addNewProduct} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
                <input
                  type="text"
                  required
                  value={newProduct.name}
                  onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Nama Celana"
                  className="bg-[#0c142c] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct((p) => ({ ...p, category: e.target.value }))}
                  className="bg-[#0c142c] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                >
                  <option value="CARGO">CARGO</option>
                  <option value="CHINO">CHINO</option>
                  <option value="DENIM JEANS">DENIM JEANS</option>
                  <option value="JOGGER">JOGGER</option>
                  <option value="TROUSER">TROUSER</option>
                  <option value="SHORT PANTS">SHORT PANTS</option>
                </select>
                <input
                  type="number"
                  required
                  value={newProduct.price}
                  onChange={(e) => setNewProduct((p) => ({ ...p, price: e.target.value }))}
                  placeholder="Harga (misal: 250000)"
                  className="bg-[#0c142c] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
                <input
                  type="url"
                  required
                  value={newProduct.image}
                  onChange={(e) => setNewProduct((p) => ({ ...p, image: e.target.value }))}
                  placeholder="URL Foto Produk (https://...)"
                  className="bg-[#0c142c] border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                />
                <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-3 rounded-lg transition">
                  Simpan Produk
                </button>
              </form>
            </div>

            {/* Table */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Daftar Katalog Aktif</h4>
                <button onClick={resetDefaultProducts} className="text-[11px] text-slate-400 hover:text-blue-400 underline">
                  Reset Data Awal
                </button>
              </div>
              <div className="max-h-64 overflow-y-auto border border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#101832] text-slate-400 sticky top-0">
                    <tr>
                      <th className="p-3">Produk</th>
                      <th className="p-3">Kategori</th>
                      <th className="p-3">Harga</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {products.map((item) => (
                      <tr key={item.id} className="hover:bg-[#101832]/60">
                        <td className="p-3 font-medium text-white">
                          <div className="flex items-center gap-2.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-8 h-8 rounded object-cover bg-slate-800"
                              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_IMG; }}
                            />
                            <span>{item.name}</span>
                          </div>
                        </td>
                        <td className="p-3 text-blue-400">{item.category}</td>
                        <td className="p-3 text-slate-300">{formatRupiah(item.price)}</td>
                        <td className="p-3 text-right">
                          <button onClick={() => deleteProduct(item.id)} className="text-red-400 hover:text-red-300 font-medium">
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
