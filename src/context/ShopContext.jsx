import { createContext, useContext, useEffect, useState } from "react";
import fallbackProducts from "../data/products";
import localProducts from "../data/localProducts";

const ShopContext = createContext();

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([...localProducts, ...fallbackProducts]);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cerem produse de la API. Dacă nu reușește, păstrăm produsele demonstrative.
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/mens-shirts?limit=6")
      .then((response) => {
        if (!response.ok) throw new Error("Nu s-au putut încărca produsele");
        return response.json();
      })
      .then((data) => {
        if (data.products && data.products.length > 0) {
          const apiProducts = data.products.map((item, index) => ({
            id: item.id,
            title: ["The Everyday Tailored", "The City Essential", "The Contemporary Fit",
              "The Weekend Edit", "The Signature Look", "The Modern Classic"][index] || item.title,
            category: ["business", "casual", "business", "casual", "elegant", "business"][index] || "business",
            price: Math.round(item.price * 4),
            description: item.description,
            image: item.thumbnail,
            label: "Din API"
          }));
          setProducts([...localProducts, ...apiProducts]);
        }
      })
      .catch(() => {
        // Aplicația poate fi folosită și fără conexiune la API.
        setProducts([...localProducts, ...fallbackProducts]);
      })
      .finally(() => setLoading(false));
  }, []);

  function toggleFavorite(product) {
    setFavorites((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product]
    );
  }

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.id !== productId));
  }

  const value = {
    products, favorites, cart, loading,
    toggleFavorite, addToCart, removeFromCart
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}