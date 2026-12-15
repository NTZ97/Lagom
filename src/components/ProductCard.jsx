import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart } = useShop();
  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.title} className="product-image" />
        </Link>
        {product.label && <span className="product-label">{product.label}</span>}
        <button className="favorite-button" onClick={() => toggleFavorite(product)}
          aria-label="Adaugă la favorite">
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="product-info">
        <div>
          <Link className="product-title" to={`/product/${product.id}`}>{product.title}</Link>
          <p className="muted">{product.category}</p>
        </div>
        <strong>{product.price} lei</strong>
      </div>
      <button className="button button-dark button-full" onClick={() => addToCart(product)}>
        Adaugă în coș
      </button>
    </article>
  );
}