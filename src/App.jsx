import { createContext, useContext, useEffect, useRef, useState } from "react";
import "./App.css";

// ─── Product Data ────────────────────────────────────────────────────────────
const products = [
  {
    id: 1,
    name: "Chosen People Tee",
    tag: "Best Seller",
    category: "Scripture Tees",
    price: 995,
    verse: "1 Peter 2:9",
    description: "Back-print statement tee inspired by identity, calling, and grace.",
    fit: "Boxy fit",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    audience: "Women",
    isNew: true,
    isSale: false,
    colors: ["#f8f8f4", "#151515"],
    image: "/images/pd1_women.png",
    gallery: ["/images/pd1_women.png", "/images/thumbnail_1_women.png"],
  },
  {
    id: 2,
    name: "Lamb of God Pocket Tee",
    tag: "New Arrival",
    category: "Minimal Tees",
    price: 895,
    verse: "John 1:29",
    description: "Quiet front-print tee with a small chest graphic and clean typography.",
    fit: "Regular fit",
    sizes: ["S", "M", "L", "XL"],
    audience: "Men",
    isNew: true,
    isSale: false,
    colors: ["#ffffff", "#111111", "#d9d4ca"],
    image: "/images/pd2_men.png",
    gallery: ["/images/pd2_men.png", "/images/thumbnail_2_men.png"],
  },
  {
    id: 3,
    name: "Savior Backprint Tee",
    tag: "Essential",
    category: "Scripture Tees",
    price: 1095,
    originalPrice: 1295,
    verse: "Romans 10:9",
    description: "High-contrast black tee with layered faith-based back artwork.",
    fit: "Relaxed fit",
    sizes: ["S", "M", "L", "XL", "XXL"],
    audience: "Men",
    isNew: false,
    isSale: true,
    colors: ["#111111", "#f7f7f2"],
    image: "/images/pd3_men.png",
    gallery: ["/images/pd3_men.png", "/images/thumbnail_6_men.png"],
  },
  {
    id: 4,
    name: "Armor Overshirt",
    tag: "Layering",
    category: "Outfits",
    price: 1990,
    description: "Layer-ready overshirt for styling over scripture graphic tees.",
    fit: "Relaxed fit",
    sizes: ["S", "M", "L", "XL"],
    audience: "Men",
    isNew: false,
    isSale: false,
    colors: ["#3c463f", "#d9d2c4", "#171717"],
    image: "/images/pd4_men.png",
    gallery: ["/images/pd4_men.png", "/images/thumbnail_4_men.png"],
  },
  {
    id: 5,
    name: "Faith Studio Outfit",
    tag: "Full Outfit",
    category: "Outfits",
    price: 2290,
    description: "White scripture tee styled with relaxed trousers for everyday wear.",
    fit: "Relaxed fit",
    sizes: ["XS", "S", "M", "L", "XL"],
    audience: "Women",
    isNew: true,
    isSale: false,
    colors: ["#151515", "#b7ad9a", "#6f746d"],
    image: "/images/pd5_women.png",
    gallery: ["/images/pd5_women.png", "/images/thumbnail_5_women.png"],
  },
  {
    id: 6,
    name: "Grace Heavyweight Tee",
    tag: "Limited",
    category: "Minimal Tees",
    price: 995,
    originalPrice: 1195,
    verse: "Ephesians 2:8",
    description: "Soft neutral tee with subtle serif typography and a quiet verse mark.",
    fit: "Boxy fit",
    sizes: ["XS", "S", "M", "L", "XL"],
    audience: "Women",
    isNew: false,
    isSale: true,
    colors: ["#e8e1d5", "#ffffff", "#151515"],
    image: "/images/pd6_women.png",
    gallery: ["/images/pd6_women.png", "/images/thumbnail_3_women.png"],
  },
  {
    id: 7,
    name: "Faith Script Tee",
    tag: "New Arrival",
    category: "Scripture Tees",
    price: 995,
    verse: "Hebrews 11:1",
    description: "Clean scripture tee with a bold faith-centered graphic.",
    fit: "Regular fit",
    sizes: ["XS", "S", "M", "L", "XL"],
    audience: "Women",
    isNew: true,
    isSale: false,
    colors: ["#ffffff", "#151515"],
    image: "/images/thumbnail_1_women.png",
    gallery: ["/images/thumbnail_1_women.png", "/images/pd1_women.png"],
  },
  {
    id: 8,
    name: "Redeemed Statement Tee",
    tag: "Best Seller",
    category: "Scripture Tees",
    price: 1095,
    verse: "Galatians 3:13",
    description: "Statement tee designed around redemption, grace, and everyday wear.",
    fit: "Boxy fit",
    sizes: ["S", "M", "L", "XL", "XXL"],
    audience: "Men",
    isNew: false,
    isSale: false,
    colors: ["#111111", "#f7f7f2"],
    image: "/images/thumbnail_2_men.png",
    gallery: ["/images/thumbnail_2_men.png", "/images/pd2_men.png"],
  },
  {
    id: 9,
    name: "Mercy Minimal Tee",
    tag: "Essential",
    category: "Minimal Tees",
    price: 895,
    verse: "Lamentations 3:22",
    description: "Minimal everyday tee with a quiet mercy-inspired mark.",
    fit: "Regular fit",
    sizes: ["XS", "S", "M", "L", "XL"],
    audience: "Women",
    isNew: false,
    isSale: false,
    colors: ["#e8e1d5", "#ffffff", "#151515"],
    image: "/images/thumbnail_3_women.png",
    gallery: ["/images/thumbnail_3_women.png", "/images/pd6_women.png"],
  },
  {
    id: 10,
    name: "Kingdom Oversized Tee",
    tag: "Limited",
    category: "Scripture Tees",
    price: 1195,
    verse: "Matthew 6:33",
    description: "Oversized scripture tee with a kingdom-first message.",
    fit: "Oversized fit",
    sizes: ["S", "M", "L", "XL", "XXL"],
    audience: "Men",
    isNew: true,
    isSale: false,
    colors: ["#f7f5f0", "#181818"],
    image: "/images/thumbnail_4_men.png",
    gallery: ["/images/thumbnail_4_men.png", "/images/pd4_men.png"],
  },
  {
    id: 11,
    name: "Peace Studio Outfit",
    tag: "Full Outfit",
    category: "Outfits",
    price: 2290,
    verse: "John 14:27",
    description: "Styled faithwear outfit built around relaxed neutral layers.",
    fit: "Relaxed fit",
    sizes: ["XS", "S", "M", "L", "XL"],
    audience: "Women",
    isNew: true,
    isSale: false,
    colors: ["#151515", "#b7ad9a", "#6f746d"],
    image: "/images/thumbnail_5_women.png",
    gallery: ["/images/thumbnail_5_women.png", "/images/pd5_women.png"],
  },
  {
    id: 12,
    name: "Abide Classic Polo",
    tag: "Sale",
    category: "Polos",
    price: 1090,
    originalPrice: 1290,
    verse: "John 15:4",
    description: "Classic polo with a subtle abide-inspired detail.",
    fit: "Regular fit",
    sizes: ["S", "M", "L", "XL", "XXL"],
    audience: "Men",
    isNew: false,
    isSale: true,
    colors: ["#1a3a5c", "#ffffff", "#9aad99"],
    image: "/images/thumbnail_6_men.png",
    gallery: ["/images/thumbnail_6_men.png", "/images/pd3_men.png"],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

function fetchProducts() {
  return new Promise((resolve) => setTimeout(() => resolve(products), 400));
}

// ─── Cart Context ─────────────────────────────────────────────────────────────
const CartContext = createContext(null);

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cvnt-cart")) || []; } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("cvnt-cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((t, i) => t + i.quantity, 0);
  const cartTotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);

  const addToCart = (product, size) => {
    setCart((cur) => {
      const key = `${product.id}-${size}`;
      const existing = cur.find((i) => i._key === key);
      if (existing) return cur.map((i) => i._key === key ? { ...i, quantity: i.quantity + 1 } : i);
      return [...cur, { ...product, quantity: 1, selectedSize: size, _key: key }];
    });
  };

  const updateQuantity = (key, qty) => {
    if (qty < 1) { setCart((cur) => cur.filter((i) => i._key !== key)); return; }
    setCart((cur) => cur.map((i) => i._key === key ? { ...i, quantity: qty } : i));
  };

  const removeFromCart = (key) => setCart((cur) => cur.filter((i) => i._key !== key));
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

function useCart() { return useContext(CartContext); }

// ─── Auth Context ─────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cvnt-users")) || []; } catch { return []; }
  });
  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cvnt-session")); } catch { return null; }
  });

  useEffect(() => { localStorage.setItem("cvnt-users", JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem("cvnt-session", JSON.stringify(currentUser)); }, [currentUser]);

  const login = ({ email, password }) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.password !== password) return { success: false, message: "Email or password is incorrect." };
    setCurrentUser(user);
    return { success: true };
  };

  const register = ({ name, email, password }) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
      return { success: false, message: "An account already exists with that email." };
    const newUser = { id: Date.now().toString(), name, email, password, orders: [] };
    setUsers((c) => [...c, newUser]);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => setCurrentUser(null);

  const addOrder = (order) => {
    if (!currentUser) return;
    const updated = { ...currentUser, orders: [...(currentUser.orders || []), order] };
    setCurrentUser(updated);
    setUsers((c) => c.map((u) => u.id === updated.id ? updated : u));
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, register, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() { return useContext(AuthContext); }

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("shop");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AuthProvider>
      <CartProvider>
        <Storefront page={page} setPage={navigate} selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct} />
      </CartProvider>
    </AuthProvider>
  );
}

// ─── Layout Shell ─────────────────────────────────────────────────────────────
function Storefront({ page, setPage, selectedProduct, setSelectedProduct }) {
  const { cartCount } = useCart();
  const { currentUser } = useAuth();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState(null);
  const megaRef = useRef(null);

  const openProduct = (product) => {
    setSelectedProduct(product);
    setPage("product");
  };

  return (
    <div className="app">
      {/* Promo strip */}
      <div className="promo-strip">
        <span>Free shipping on orders over ₱2,500 · COD accepted</span>
      </div>

      {/* Header */}
      <header className="site-header" onMouseLeave={() => setMegaMenu(null)}>
        {/* Mobile hamburger */}
        <button className="hamburger" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
          <span /><span /><span />
        </button>

        {/* Brand */}
        <button className="brand" onClick={() => setPage("shop")}>CVNT</button>

        {/* Nav */}
        <nav className="main-nav" ref={megaRef}>
          <button className={page === "lookbook" ? "nav-link active" : "nav-link"} onClick={() => setPage("lookbook")}>Lookbook</button>
          <button
            className={["new", "women", "men", "polos", "sale"].includes(page) && megaMenu === "new" ? "nav-link active" : "nav-link"}
            onMouseEnter={() => setMegaMenu("new")}
            onClick={() => setPage("new")}
          >New Arrivals</button>
          <button
            className="nav-link"
            onMouseEnter={() => setMegaMenu("women")}
            onClick={() => setPage("women")}
          >Women</button>
          <button
            className="nav-link"
            onMouseEnter={() => setMegaMenu("men")}
            onClick={() => setPage("men")}
          >Men</button>
          <button className={page === "polos" ? "nav-link active" : "nav-link"} onClick={() => setPage("polos")} onMouseEnter={() => setMegaMenu(null)}>Polos</button>
          <button className={page === "sale" ? "nav-link sale-link" : "nav-link sale-link"} onClick={() => setPage("sale")} onMouseEnter={() => setMegaMenu(null)}>SALE</button>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          </button>
          <button className="icon-btn" onClick={() => setPage("account")} aria-label="Account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            {currentUser && <span className="user-dot" />}
          </button>
          <button className="icon-btn cart-btn" onClick={() => setCartOpen(true)} aria-label={`Cart (${cartCount})`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>

        {/* Mega menu */}
        {megaMenu && (
          <div className="mega-menu" onMouseLeave={() => setMegaMenu(null)}>
            {megaMenu === "new" && (
              <div className="mega-inner">
                <img src="/images/image1.png" alt="New Arrivals" />
                <div>
                  <h4>New Arrivals</h4>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>For Women</button>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>For Men</button>
                  <button onClick={() => { setPage("new"); setMegaMenu(null); }}>Shop All</button>
                </div>
                <div>
                  <h4>Collections</h4>
                  <button onClick={() => { setPage("scripture"); setMegaMenu(null); }}>Scripture Tees</button>
                  <button onClick={() => { setPage("new"); setMegaMenu(null); }}>Into Grace</button>
                </div>
              </div>
            )}
            {megaMenu === "women" && (
              <div className="mega-inner">
                <img src="/images/image2.png" alt="Women" />
                <div>
                  <h4>Women</h4>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>New Arrivals</button>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>Best Sellers</button>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>Shop All</button>
                </div>
                <div>
                  <h4>Clothing</h4>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>Scripture Tees</button>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>Minimal Tees</button>
                  <button onClick={() => { setPage("women"); setMegaMenu(null); }}>Outfits</button>
                </div>
              </div>
            )}
            {megaMenu === "men" && (
              <div className="mega-inner">
                <img src="/images/image3.png" alt="Men" />
                <div>
                  <h4>Men</h4>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>New Arrivals</button>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>Best Sellers</button>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>Shop All</button>
                </div>
                <div>
                  <h4>Clothing</h4>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>Scripture Tees</button>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>Polos</button>
                  <button onClick={() => { setPage("men"); setMegaMenu(null); }}>Outerwear</button>
                </div>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu">
            <button className="mobile-close" onClick={() => setMobileMenuOpen(false)}>✕</button>
            <nav>
              {[["lookbook", "Lookbook"], ["new", "New Arrivals"], ["women", "Women"], ["men", "Men"], ["polos", "Polos"], ["sale", "SALE"], ["account", "Account"]].map(([pg, label]) => (
                <button key={pg} onClick={() => { setPage(pg); setMobileMenuOpen(false); }}>{label}</button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Main content */}
      <main>
        {page === "shop" && <ShopPage setPage={setPage} openProduct={openProduct} />}
        {page === "lookbook" && <LookbookPage setPage={setPage} openProduct={openProduct} />}
        {page === "new" && <CollectionPage eyebrow="Just released" title="New Arrivals" copy="Fresh CVNT pieces built around scripture, quiet confidence, and everyday wear." filter={(p) => p.isNew} setPage={setPage} openProduct={openProduct} />}
        {page === "women" && <CollectionPage eyebrow="Women's" title="Faithwear for Her" copy="Minimal tees, neutral layers, and verse-led outfits made for daily movement." filter={(p) => p.audience === "Women"} setPage={setPage} openProduct={openProduct} />}
        {page === "men" && <CollectionPage eyebrow="Men's" title="Faithwear for Him" copy="Structured scripture tees and clean layers with a quiet streetwear edge." filter={(p) => p.audience === "Men"} setPage={setPage} openProduct={openProduct} />}
        {page === "polos" && <CollectionPage eyebrow="Polos" title="Polo Essentials" copy="Classic polos built for versatile styling and everyday ease." filter={(p) => p.category === "Polos"} setPage={setPage} openProduct={openProduct} />}
        {page === "scripture" && <CollectionPage eyebrow="Scripture Tees" title="The Verse Collection" copy="Shirts carrying Bible references, serif layouts, and monochrome art direction." filter={(p) => p.category.includes("Tees")} setPage={setPage} openProduct={openProduct} />}
        {page === "sale" && <CollectionPage eyebrow="Sale" title="Final Blessings" copy="Selected CVNT pieces at reduced prices while the launch collection lasts." filter={(p) => p.isSale} setPage={setPage} openProduct={openProduct} />}
        {page === "product" && selectedProduct && <ProductPage product={selectedProduct} setPage={setPage} />}
        {page === "cart" && <CartPage setPage={setPage} />}
        {page === "checkout" && <CheckoutPage setPage={setPage} />}
        {page === "account" && <AccountPage setPage={setPage} />}
      </main>

      {/* Slide-in cart drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} setPage={(p) => { setCartOpen(false); setPage(p); }} />

      {/* Search overlay */}
      {searchOpen && <SearchOverlay products={products} onClose={() => setSearchOpen(false)} openProduct={(p) => { setSearchOpen(false); openProduct(p); }} />}

      <SiteFooter setPage={setPage} />
    </div>
  );
}

// ─── Shop Page ────────────────────────────────────────────────────────────────
function ShopPage({ setPage, openProduct }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let live = true;
    fetchProducts().then((data) => { if (live) { setItems(data); setStatus("done"); } });
    return () => { live = false; };
  }, []);

  return (
    <>
      {/* Hero banner */}
      <section className="hero-banner">
        <img src="/images/landing_1.png" alt="CVNT Hero" />
        <div className="hero-content">
          <p className="eyebrow">New Collection · 2026</p>
          <h1>Worn with<br />Conviction.</h1>
          <p>Faith-led apparel for the everyday disciple.</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setPage("new")}>Shop New Arrivals</button>
            <button className="btn-ghost" onClick={() => setPage("lookbook")}>View Lookbook</button>
          </div>
        </div>
      </section>

      {/* Category tiles */}
      <section className="category-tiles">
        <div className="tile" onClick={() => setPage("women")}>
          <img src="/images/image1.png" alt="Women" />
          <div className="tile-label"><h2>Women</h2><span>Shop Now →</span></div>
        </div>
        <div className="tile tile-tall" onClick={() => setPage("new")}>
          <img src="/images/image2.png" alt="New Arrivals" />
          <div className="tile-label center"><span className="tile-eyebrow">CVNT</span><h1>PREP<br />TALK</h1><button className="btn-ghost-sm" onClick={(e) => { e.stopPropagation(); setPage("new"); }}>Shop Now</button></div>
        </div>
        <div className="tile" onClick={() => setPage("men")}>
          <img src="/images/image3.png" alt="Men" />
          <div className="tile-label"><h2>Men</h2><span>Shop Now →</span></div>
        </div>
      </section>

      {/* Product rails */}
      {status === "loading" && <div className="loading-state"><div className="spinner" /></div>}
      {status === "done" && (
        <>
          <ProductRail title="New Arrivals" products={items.filter((p) => p.isNew)} openProduct={openProduct} setPage={setPage} />
          <CrewBanner />
          <ProductRail title="Scripture Essentials" products={items.filter((p) => p.category.includes("Tees"))} openProduct={openProduct} setPage={setPage} />
          <BrandStory setPage={setPage} />
          <ProductRail title="You Might Also Like" products={items.filter((p) => p.isSale)} openProduct={openProduct} setPage={setPage} />
        </>
      )}
    </>
  );
}

// ─── Collection Page ──────────────────────────────────────────────────────────
function CollectionPage({ eyebrow, title, copy, filter, setPage, openProduct }) {
  const filtered = products.filter(filter);
  const [sortBy, setSortBy] = useState("featured");
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", ...new Set(filtered.map((p) => p.category))];

  const displayed = filtered
    .filter((p) => activeFilter === "All" || p.category === activeFilter)
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "new") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });

  return (
    <section className="collection-page">
      <div className="collection-header">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="collection-copy">{copy}</p>
        </div>
      </div>

      <div className="collection-toolbar">
        <div className="filter-chips">
          {categories.map((cat) => (
            <button key={cat} className={activeFilter === cat ? "chip active" : "chip"} onClick={() => setActiveFilter(cat)}>{cat}</button>
          ))}
        </div>
        <div className="sort-row">
          <span>{displayed.length} product{displayed.length !== 1 ? "s" : ""}</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="new">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {displayed.length === 0 ? (
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try a different filter or browse all collections.</p>
          <button className="btn-primary" onClick={() => setPage("shop")}>Back to Shop</button>
        </div>
      ) : (
        <div className="product-grid">
          {displayed.map((p) => <ProductCard key={p.id} product={p} openProduct={openProduct} />)}
        </div>
      )}
    </section>
  );
}

// ─── Lookbook Page ────────────────────────────────────────────────────────────
function LookbookPage({ setPage, openProduct }) {
  return (
    <section className="lookbook-page">
      <div className="lookbook-hero">
        <img src="/images/landing_1.png" alt="Lookbook hero" />
        <div className="lookbook-hero-text">
          <p className="eyebrow">Lookbook · 2026</p>
          <h1>Worn with<br />conviction.</h1>
          <p>Faith-based essentials styled for the street, the study, and everything in between.</p>
          <button className="btn-light" onClick={() => setPage("scripture")}>Shop Scripture Tees</button>
        </div>
      </div>

      <div className="lookbook-grid">
        {[
          { img: "/images/image1.png", title: "Backprint Statements", sub: "Large serif layouts, verse references, and clean monochrome ink." },
          { img: "/images/image2.png", title: "Everyday Layering", sub: "Scripture tees styled under jackets, overshirts, and neutral layers." },
          { img: "/images/image3.png", title: "Monochrome Faithwear", sub: "Black and white tees designed to feel minimal, wearable, and bold." },
          { img: "/images/image1.png", title: "Women's Edit", sub: "Soft neutrals, verse tees, and looks built for daily conviction." },
          { img: "/images/image2.png", title: "Dark Edition", sub: "High-contrast scripture on deep black for a bold, quiet statement." },
          { img: "/images/image3.png", title: "The Oversized", sub: "Relaxed silhouettes with generous drops and timeless word art." },
        ].map((item) => (
          <article key={item.title} className="lookbook-item">
            <img src={item.img} alt={item.title} />
            <div className="lookbook-item-text">
              <h3>{item.title}</h3>
              <p>{item.sub}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="lookbook-cta">
        <p className="eyebrow">Shop the looks</p>
        <h2>Every piece is made to carry conviction up close.</h2>
        <button className="btn-primary" onClick={() => setPage("new")}>Shop New Arrivals</button>
      </div>
    </section>
  );
}

// ─── Product Page ─────────────────────────────────────────────────────────────
function ProductPage({ product, setPage }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [message, setMessage] = useState("");
  const galleryImages = product.gallery || [product.image];
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const related = products.filter((p) => p.id !== product.id && p.audience === product.audience).slice(0, 4);

  useEffect(() => {
    setActiveImage((product.gallery || [product.image])[0]);
  }, [product]);

  const handleAdd = () => {
    if (!selectedSize) { setMessage("Please select a size."); return; }
    addToCart(product, selectedSize);
    setMessage(`${product.name} (${selectedSize}) added to cart!`);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <section className="product-page">
      <button className="back-link" onClick={() => setPage("shop")}>← Back to Shop</button>
      <div className="product-page-inner">
        <div className="product-gallery">
          <div className="product-image-main">
            <img src={activeImage} alt={product.name} />
            {product.isSale && <span className="badge badge-sale">Sale</span>}
            {product.isNew && !product.isSale && <span className="badge badge-new">New</span>}
          </div>
          <div className="product-thumbnails">
            {galleryImages.map((image, index) => (
              <button
                key={image}
                className={activeImage === image ? "product-thumb active" : "product-thumb"}
                onClick={() => setActiveImage(image)}
                aria-label={`View ${product.name} image ${index + 1}`}
              >
                <img src={image} alt={`${product.name} ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="product-details">
          <p className="product-tag">{product.tag}</p>
          <h1 className="product-name">{product.name}</h1>
          {product.verse && <p className="product-verse">{product.verse}</p>}
          <div className="product-price-row">
            {product.originalPrice && <span className="price-original">{peso.format(product.originalPrice)}</span>}
            <span className="price-current">{peso.format(product.price)}</span>
          </div>
          <p className="product-desc">{product.description}</p>

          <div className="product-meta-row">
            <span>Fit: {product.fit}</span>
          </div>

          <div className="size-section">
            <p className="size-label">Size</p>
            <div className="size-grid">
              {product.sizes.map((s) => (
                <button key={s} className={selectedSize === s ? "size-btn active" : "size-btn"} onClick={() => { setSelectedSize(s); setMessage(""); }}>{s}</button>
              ))}
            </div>
          </div>

          {message && <p className={message.includes("added") ? "msg-success" : "msg-error"}>{message}</p>}

          <button className="btn-add-full" onClick={handleAdd}>Add to Cart</button>
          <button className="btn-secondary-full" onClick={() => setPage("cart")}>View Cart</button>

          <div className="product-swatches">
            {product.colors.map((c) => <span key={c} className="swatch" style={{ background: c }} />)}
          </div>

          <div className="product-info-blocks">
            <details><summary>Shipping & Returns</summary><p>Free shipping on orders over ₱2,500. Returns accepted within 7 days for unworn items in original condition.</p></details>
            <details><summary>Size Guide</summary><p>XS: 32–34" · S: 34–36" · M: 38–40" · L: 42–44" · XL: 46–48" · XXL: 50–52"</p></details>
            <details><summary>Care Instructions</summary><p>Machine wash cold, inside out. Do not bleach. Tumble dry low. Iron on low heat away from print.</p></details>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related-section">
          <h2>You might also like</h2>
          <div className="product-grid related-grid">
            {related.map((p) => <ProductCard key={p.id} product={p} openProduct={(prod) => { setPage("product"); }} />)}
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Cart Drawer ──────────────────────────────────────────────────────────────
function CartDrawer({ open, onClose, setPage }) {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <>
      <div className={`drawer-backdrop ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty.</p>
            <button className="btn-primary" onClick={() => setPage("shop")}>Browse Products</button>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {cart.map((item) => (
                <div key={item._key} className="drawer-item">
                  <img src={item.image} alt={item.name} />
                  <div className="drawer-item-info">
                    <p className="drawer-item-name">{item.name}</p>
                    <p className="drawer-item-size">Size: {item.selectedSize}</p>
                    <p className="drawer-item-price">{peso.format(item.price)}</p>
                    <div className="qty-control">
                      <button onClick={() => updateQuantity(item._key, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._key, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item._key)}>✕</button>
                </div>
              ))}
            </div>
            <div className="drawer-footer">
              <div className="drawer-total">
                <span>Subtotal</span>
                <strong>{peso.format(cartTotal)}</strong>
              </div>
              <p className="drawer-shipping">Free shipping on orders over ₱2,500</p>
              <button className="btn-primary full-w" onClick={() => setPage("checkout")}>Proceed to Checkout</button>
              <button className="btn-outline full-w" onClick={() => setPage("cart")}>View Full Cart</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

// ─── Search Overlay ───────────────────────────────────────────────────────────
function SearchOverlay({ products, onClose, openProduct }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const results = query.length > 1
    ? products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()) || (p.verse && p.verse.toLowerCase().includes(query.toLowerCase())))
    : [];

  return (
    <div className="search-overlay">
      <div className="search-inner">
        <div className="search-bar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, verses..." />
          <button onClick={onClose}>✕</button>
        </div>

        {query.length <= 1 && (
          <div className="search-trending">
            <p className="eyebrow">Trending</p>
            <div className="trending-tags">
              {["Scripture Tees", "Chosen People", "Lamb of God", "Sale"].map((t) => (
                <button key={t} onClick={() => setQuery(t)}>{t}</button>
              ))}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="search-results">
            {results.map((p) => (
              <button key={p.id} className="search-result-item" onClick={() => openProduct(p)}>
                <img src={p.image} alt={p.name} />
                <div>
                  <p>{p.name}</p>
                  <p className="result-price">{peso.format(p.price)}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {query.length > 1 && results.length === 0 && (
          <p className="no-results">No results for "{query}"</p>
        )}
      </div>
    </div>
  );
}

// ─── Product Rail ─────────────────────────────────────────────────────────────
function ProductRail({ title, products, openProduct, setPage }) {
  if (!products.length) return null;
  return (
    <section className="product-rail">
      <div className="rail-header">
        <h2>{title}</h2>
        <button className="view-all" onClick={() => setPage("shop")}>View All →</button>
      </div>
      <div className="product-grid">
        {products.map((p) => <ProductCard key={p.id} product={p} openProduct={openProduct} />)}
      </div>
    </section>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product, openProduct }) {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);

  const quickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, product.sizes[2] || product.sizes[0]);
  };

  return (
    <article
      className="product-card"
      onClick={() => openProduct(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.isSale && <span className="badge badge-sale">Sale</span>}
        {product.isNew && !product.isSale && <span className="badge badge-new">New</span>}
        {hovered && (
          <button className="quick-add" onClick={quickAdd}>Quick Add</button>
        )}
      </div>
      <div className="card-body">
        <div className="card-swatches">
          {product.colors.map((c) => <span key={c} className="swatch-dot" style={{ background: c }} />)}
        </div>
        <h3>{product.name}</h3>
        {product.verse && <p className="card-verse">{product.verse}</p>}
        <div className="card-price">
          {product.originalPrice && <span className="price-strike">{peso.format(product.originalPrice)}</span>}
          <span className={product.originalPrice ? "price-sale" : ""}>{peso.format(product.price)}</span>
        </div>
      </div>
    </article>
  );
}

// ─── Crew Banner ──────────────────────────────────────────────────────────────
function CrewBanner() {
  return (
    <section className="crew-banner">
      <div className="crew-banner-bg">
        <div className="crew-text">
          <p className="eyebrow-white">CVNT Crew</p>
          <h2>Join the drop list</h2>
          <p>Early access to scripture tee releases, faithwear edits, and exclusive offers.</p>
          <button className="btn-white">Join CVNT Crew</button>
        </div>
        <div className="crew-perks">
          {[["01", "New Drops"], ["02", "Exclusive Offers"], ["03", "Early Access"]].map(([num, label]) => (
            <div key={num} className="perk-card">
              <span className="perk-num">{num}</span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Brand Story ──────────────────────────────────────────────────────────────
function BrandStory({ setPage }) {
  return (
    <section className="brand-story">
      <div className="brand-story-inner">
        <div>
          <p className="eyebrow">The CVNT standard</p>
          <h2>Minimal garments.<br />Eternal reminders.</h2>
          <p>CVNT is a concept faithwear label built around scripture-led graphics, wearable silhouettes, and quiet design. Every piece is made to look clean from afar and carry conviction up close.</p>
          <button className="btn-primary" onClick={() => setPage("lookbook")}>View Lookbook</button>
        </div>
        <div className="brand-story-images">
          <img src="/images/image1.png" alt="Brand story" />
          <img src="/images/image2.png" alt="Brand story 2" />
        </div>
      </div>
    </section>
  );
}

// ─── Cart Page ────────────────────────────────────────────────────────────────
function CartPage({ setPage }) {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useCart();

  return (
    <section className="page-section">
      <div className="page-title">
        <p className="eyebrow">Cart</p>
        <h1>Shopping Cart</h1>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add items from the shop to get started.</p>
          <button className="btn-primary" onClick={() => setPage("shop")}>Browse Products</button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item._key} className="cart-row">
                <img src={item.image} alt={item.name} />
                <div className="cart-row-info">
                  <h4>{item.name}</h4>
                  <p className="cart-row-meta">Size: {item.selectedSize} · {peso.format(item.price)} each</p>
                  <button className="text-btn" onClick={() => removeFromCart(item._key)}>Remove</button>
                </div>
                <div className="qty-control">
                  <button onClick={() => updateQuantity(item._key, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._key, item.quantity + 1)}>+</button>
                </div>
                <p className="cart-row-total">{peso.format(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          <aside className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>{peso.format(cartTotal)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{cartTotal >= 2500 ? "Free" : peso.format(150)}</span></div>
            <div className="summary-divider" />
            <div className="summary-row total-row"><strong>Total</strong><strong>{peso.format(cartTotal >= 2500 ? cartTotal : cartTotal + 150)}</strong></div>
            <button className="btn-primary full-w" onClick={() => setPage("checkout")}>Proceed to Checkout</button>
            <button className="btn-outline full-w" onClick={() => setPage("shop")}>Continue Shopping</button>
          </aside>
        </div>
      )}
    </section>
  );
}

// ─── Checkout Page ────────────────────────────────────────────────────────────
function CheckoutPage({ setPage }) {
  const { cart, cartTotal, clearCart } = useCart();
  const { currentUser, addOrder } = useAuth();
  const [form, setForm] = useState({ name: currentUser?.name || "", email: currentUser?.email || "", address: "", city: "", payment: "Cash on Delivery" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) { setPage("account"); return; }
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    addOrder({ id: Date.now().toString(), items: cart, total: cartTotal, placedAt: new Date().toISOString() });
    clearCart();
    setDone(true);
  };

  if (done) return (
    <section className="page-section order-success">
      <div className="success-icon">✓</div>
      <h1>Order Placed!</h1>
      <p>Thank you, {form.name}. Your order has been received and will be processed shortly.</p>
      <button className="btn-primary" onClick={() => setPage("shop")}>Continue Shopping</button>
      <button className="btn-outline" onClick={() => setPage("account")}>View My Orders</button>
    </section>
  );

  if (cart.length === 0 && !done) return (
    <section className="page-section">
      <div className="empty-state">
        <h3>Your cart is empty</h3>
        <button className="btn-primary" onClick={() => setPage("shop")}>Browse Products</button>
      </div>
    </section>
  );

  return (
    <section className="page-section">
      <div className="page-title"><p className="eyebrow">Checkout</p><h1>Complete Your Order</h1></div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Delivery Information</h3>
          {!currentUser && (
            <div className="checkout-notice">
              <p>Please <button type="button" className="inline-link" onClick={() => setPage("account")}>log in</button> or <button type="button" className="inline-link" onClick={() => setPage("account")}>create an account</button> before placing your order.</p>
            </div>
          )}
          <div className="form-grid">
            <label>Full Name<input name="name" value={form.name} onChange={handleChange} placeholder="Juan Dela Cruz" />{errors.name && <span className="field-error">{errors.name}</span>}</label>
            <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="juan@example.com" />{errors.email && <span className="field-error">{errors.email}</span>}</label>
            <label className="full-col">Street Address<input name="address" value={form.address} onChange={handleChange} placeholder="House no., Street, Barangay" />{errors.address && <span className="field-error">{errors.address}</span>}</label>
            <label>City<input name="city" value={form.city} onChange={handleChange} placeholder="City / Municipality" />{errors.city && <span className="field-error">{errors.city}</span>}</label>
            <label>Payment Method
              <select name="payment" value={form.payment} onChange={handleChange}>
                <option>Cash on Delivery</option>
                <option>GCash</option>
                <option>Credit Card</option>
              </select>
            </label>
          </div>
          <button type="submit" className="btn-primary full-w">{currentUser ? "Place Order" : "Login to Continue"}</button>
        </form>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          {cart.map((item) => (
            <div key={item._key} className="co-item">
              <img src={item.image} alt={item.name} />
              <div><p>{item.name}</p><p className="co-meta">Size: {item.selectedSize} · Qty: {item.quantity}</p></div>
              <p>{peso.format(item.price * item.quantity)}</p>
            </div>
          ))}
          <div className="summary-divider" />
          <div className="summary-row"><span>Subtotal</span><span>{peso.format(cartTotal)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{cartTotal >= 2500 ? "Free" : peso.format(150)}</span></div>
          <div className="summary-divider" />
          <div className="summary-row total-row"><strong>Total</strong><strong>{peso.format(cartTotal >= 2500 ? cartTotal : cartTotal + 150)}</strong></div>
        </aside>
      </div>
    </section>
  );
}

// ─── Account Page ─────────────────────────────────────────────────────────────
function AccountPage({ setPage }) {
  const { currentUser, login, register, logout } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
    setMessage("");
  };

  const validate = () => {
    const e = {};
    if (mode === "register" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const fn = mode === "login" ? login : register;
    const result = fn(form);
    if (!result.success) setMessage(result.message);
    else setMessage(mode === "login" ? "Welcome back!" : "Account created successfully!");
  };

  if (currentUser) return (
    <section className="page-section account-page">
      <div className="account-card">
        <div className="account-avatar">{currentUser.name.charAt(0).toUpperCase()}</div>
        <h1>Welcome back, {currentUser.name.split(" ")[0]}.</h1>
        <div className="account-info">
          <div><label>Email</label><p>{currentUser.email}</p></div>
          <div><label>Orders</label><p>{currentUser.orders?.length || 0} order{currentUser.orders?.length !== 1 ? "s" : ""}</p></div>
        </div>

        <section className="orders-section">
          <h2>Order History</h2>
          {currentUser.orders?.length ? (
            <div className="orders-list">
              {currentUser.orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-card-header">
                    <span className="order-id">Order #{order.id.slice(-6)}</span>
                    <span className="order-date">{new Date(order.placedAt).toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" })}</span>
                    <span className="order-total">{peso.format(order.total)}</span>
                  </div>
                  <p className="order-items">{order.items.length} item{order.items.length !== 1 ? "s" : ""}: {order.items.map((i) => i.name).join(", ")}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-orders">
              <p>No orders yet. Start shopping to track your orders here.</p>
              <button className="btn-primary" onClick={() => setPage("shop")}>Browse Products</button>
            </div>
          )}
        </section>

        <button className="btn-outline" onClick={logout}>Sign Out</button>
      </div>
    </section>
  );

  return (
    <section className="page-section account-page">
      <div className="auth-card">
        <h1>{mode === "login" ? "Sign In" : "Create Account"}</h1>
        <p className="auth-sub">{mode === "login" ? "Welcome back to CVNT." : "Join the CVNT community."}</p>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === "register" && (
            <label>Full Name
              <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
          )}
          <label>Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="test@example.com" />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </label>
          <label>Password
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="password" />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </label>

          {message && <p className={message.includes("success") || message.includes("back") ? "msg-success" : "msg-error"}>{message}</p>}

          <button type="submit" className="btn-primary full-w">{mode === "login" ? "Sign In" : "Create Account"}</button>
        </form>

        <div className="auth-switch">
          {mode === "login" ? (
            <p>Don't have an account? <button className="inline-link" onClick={() => { setMode("register"); setErrors({}); setMessage(""); }}>Create one</button></p>
          ) : (
            <p>Already have an account? <button className="inline-link" onClick={() => { setMode("login"); setErrors({}); setMessage(""); }}>Sign in</button></p>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function SiteFooter({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="footer-newsletter">
        <div>
          <p className="eyebrow-white">Join the list</p>
          <h2>Receive new drops, verses, and collection notes.</h2>
        </div>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email address" aria-label="Email" />
          <button type="submit" className="btn-white">Subscribe</button>
        </form>
      </div>

      <div className="footer-main">
        <div className="footer-brand">
          <strong>CVNT</strong>
          <p>Faith-based apparel concept store for scripture tees, quiet essentials, and everyday outfits.</p>
          <div className="footer-social">
            {["Instagram", "Facebook", "TikTok", "X"].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <div>
          <h4>Shop</h4>
          {[["new", "New Arrivals"], ["scripture", "Scripture Tees"], ["polos", "Polos"], ["sale", "Sale"]].map(([pg, label]) => (
            <button key={pg} onClick={() => setPage(pg)}>{label}</button>
          ))}
        </div>
        <div>
          <h4>Explore</h4>
          {[["lookbook", "Lookbook"], ["women", "Women"], ["men", "Men"]].map(([pg, label]) => (
            <button key={pg} onClick={() => setPage(pg)}>{label}</button>
          ))}
        </div>
        <div>
          <h4>Support</h4>
          <p>Shipping: Free over ₱2,500</p>
          <p>Returns: 7-day policy</p>
          <p>Email: hello@cvnt.store</p>
          <p>COD available nationwide</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© CVNT 2026 · React Capstone Project</span>
        <span>All prices in Philippine Peso (₱)</span>
      </div>
    </footer>
  );
}
