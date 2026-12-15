import { Link, useParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function ProductDetails() {
  const { productId } = useParams();
  const { products, addToCart, favorites, toggleFavorite } = useShop();
  const product = products.find((item) => String(item.id) === productId);

  if (!product) {
    return <section className="empty-state"><h1>Produsul nu a fost găsit</h1><Link to="/">Înapoi la magazin</Link></section>;
  }

  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <section className="section details-layout">
      <img src={product.image} alt={product.title} className="details-image" />
      <div className="details-content">
        <p className="eyebrow">LAGOM ATELIER / {product.category.toUpperCase()}</p>
        <h1>{product.title}</h1>
        <h2>{product.price} lei</h2>
        <p>{product.description}</p>
        <p className="muted">Produs demonstrativ. Prețurile și comenzile sunt fictive.</p>
        <button className="button button-dark" onClick={() => addToCart(product)}>Adaugă în coș</button>
        <button className="button button-outline" onClick={() => toggleFavorite(product)}>
          {isFavorite ? "♥ În favorite" : "♡ Adaugă la favorite"}
        </button>
        <p><Link to={`/category/${product.category}`} className="text-link">← Înapoi la categorie</Link></p>
      </div>
    </section>
  );
}