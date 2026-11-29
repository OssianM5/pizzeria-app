import { useEffect, useRef, useState } from "react";
import "./App.css";
import sigla from "./assets/sigla.png";
import siglaCut from "./assets/sigla_cut.png";
import MenuPage from "./components/MenuPage";
import ContactPage from "./components/ContactPage";
import AboutPage from "./components/AboutPage";
import CartDrawer from "./components/CartDrawer";

function App() {
  const [activeTab, setActiveTab] = useState("acasa");
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimeoutRef = useRef(null);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2200);
  };

  const navigateTo = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Adăugat în coș: ${product.name}`);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: nextQty } : item,
      ),
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const isTopLeftLogo =
    activeTab === "comanda" ||
    activeTab === "despre" ||
    activeTab === "contact";

  return (
    <div className="app-container">
      <header className="site-header">
        {/* Bara superioară */}
        <div className="top-bar">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.01-.24c1.12.37 2.33.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.46.57 3.58.11.35.03.74-.25 1.01l-2.2 2.2z" />
          </svg>
          <span>Comenzi Telefonice:</span>
          <a href="tel:+40744320701">+40 744 320 701</a>
        </div>

        {/* Bara principală de navigare */}
        <nav className="main-navbar">
          <a
            href="#acasa"
            className="logo-container"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("acasa");
            }}
          >
            <img
              src={siglaCut}
              alt="Black and White Pizzeria"
              className="logo-img"
            />
          </a>

          <ul className="nav-links">
            <li>
              <a
                href="#acasa"
                className={activeTab === "acasa" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("acasa");
                }}
              >
                Acasă
              </a>
            </li>
            <li>
              <a
                href="#comanda"
                className={activeTab === "comanda" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("comanda");
                }}
              >
                Comandă
              </a>
            </li>
            <li>
              <a
                href="#despre"
                className={activeTab === "despre" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("despre");
                }}
              >
                Despre noi
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={activeTab === "contact" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("contact");
                }}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="cart-btn"
              aria-label="Coș de cumpărături"
              onClick={() => setIsCartOpen(true)}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
              <span className="cart-badge">{cartCount}</span>
            </button>

            <button type="button" className="btn-pill">
              Rezervă eveniment
            </button>
          </div>
        </nav>
      </header>

      {/* Siglă decorativă pe background */}
      <div
        className={`bg-watermark ${isTopLeftLogo ? "bg-watermark--menu" : ""}`}
        aria-hidden="true"
      >
        <img src={sigla} alt="" className="bg-watermark-img" />
      </div>

      {/* Afișare condiționată a paginilor */}
      {activeTab === "comanda" ? (
        <MenuPage onAddToCart={handleAddToCart} />
      ) : activeTab === "despre" ? (
        <AboutPage />
      ) : activeTab === "contact" ? (
        <ContactPage />
      ) : (
        <main className="hero" id="acasa">
          <h1>Aluat dospit 48 de ore. Gust autentic.</h1>
          <p>
            Pregătim fiecare pizza artizanală cu ingrediente atent selecționate,
            coaptă pe vatră pentru o crustă crocantă și aerată.
          </p>
          <div className="cta-buttons">
            <button
              type="button"
              className="btn-pill"
              onClick={() => navigateTo("comanda")}
            >
              Vezi Meniul
            </button>
            <button type="button" className="btn-outline">
              Rezervă eveniment
            </button>
          </div>
        </main>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div className="cart-toast" role="status" aria-live="polite">
          <span>{toastMessage}</span>
          <button
            type="button"
            className="cart-toast-action"
            onClick={() => {
              setToastMessage("");
              setIsCartOpen(true);
            }}
          >
            Vezi coșul
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
