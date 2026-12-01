import { useEffect, useRef, useState } from "react";
import "./MenuPage.css";

const MENU_DATA = [
  {
    category: "Pizza",
    items: [
      {
        id: "pizza-margherita",
        name: "Pizza Margherita",
        ingredients:
          "sos de roșii, mozzarella, busuioc proaspăt, ulei de măsline",
        price: 28,
      },
      {
        id: "pizza-prosciutto",
        name: "Pizza Prosciutto",
        ingredients: "sos de roșii, mozzarella, prosciutto cotto",
        price: 33,
      },
      {
        id: "pizza-prosciutto-e-funghi",
        name: "Pizza Prosciutto e Funghi",
        ingredients:
          "sos de roșii, mozzarella, prosciutto cotto, ciuperci proaspete",
        price: 35,
      },
      {
        id: "pizza-diavola",
        name: "Pizza Diavola",
        ingredients: "sos de roșii, mozzarella, salam picant",
        price: 36,
      },
    ],
  },
  {
    category: "Piadina",
    items: [
      {
        id: "piadina-prosciutto",
        name: "Piadina Prosciutto",
        ingredients: "lipie italiană coaptă, mozzarella, prosciutto cotto",
        price: 24,
      },
      {
        id: "piadina-prosciutto-e-funghi",
        name: "Piadina Prosciutto e Funghi",
        ingredients:
          "lipie italiană coaptă, mozzarella, prosciutto cotto, ciuperci",
        price: 26,
      },
      {
        id: "piadina-diavola",
        name: "Piadina Diavola",
        ingredients: "lipie italiană coaptă, mozzarella, salam picant",
        price: 27,
      },
    ],
  },
  {
    category: "Mini Pizza",
    items: [
      {
        id: "mini-pizza-margherita",
        name: "Mini Pizza Margherita",
        ingredients: "sos de roșii, mozzarella, busuioc",
        price: 18,
      },
      {
        id: "mini-pizza-prosciutto",
        name: "Mini Pizza Prosciutto",
        ingredients: "sos de roșii, mozzarella, prosciutto cotto",
        price: 21,
      },
      {
        id: "mini-pizza-prosciutto-e-funghi",
        name: "Mini Pizza Prosciutto e Funghi",
        ingredients: "sos de roșii, mozzarella, prosciutto cotto, ciuperci",
        price: 22,
      },
      {
        id: "mini-pizza-diavola",
        name: "Mini Pizza Diavola",
        ingredients: "sos de roșii, mozzarella, salam picant",
        price: 23,
      },
    ],
  },
];

function MenuPage({ onAddToCart }) {
  const [addedItemId, setAddedItemId] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleAddClick = (item) => {
    onAddToCart(item);
    setAddedItemId(item.id);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setAddedItemId(null);
    }, 1100);
  };

  return (
    <main className="menu-section" id="comanda">
      <div className="menu-header">
        <h2>Meniu</h2>
        <p>Preparate proaspete, pe bază de aluat dospit lent</p>
      </div>

      {MENU_DATA.map((group) => (
        <div className="menu-category" key={group.category}>
          <h3 className="menu-category-title">{group.category}</h3>
          <div className="menu-grid">
            {group.items.map((item) => {
              const isAdded = addedItemId === item.id;
              return (
                <article className="menu-card" key={item.id}>
                  <div>
                    <div className="menu-card-top">
                      <h4 className="menu-item-name">{item.name}</h4>
                      <span className="menu-item-price">{item.price} lei</span>
                    </div>
                    <p className="menu-item-ingredients">
                      <span>ingrediente:</span> {item.ingredients}
                    </p>
                  </div>
                  <img src="https://placehold.co/600x400/gray/white"></img>
                  <button
                    type="button"
                    className={`btn-add-cart ${isAdded ? "is-added" : ""}`}
                    onClick={() => handleAddClick(item)}
                  >
                    {isAdded ? "✓ Adăugat" : "+ Adaugă în coș"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </main>
  );
}

export default MenuPage;
