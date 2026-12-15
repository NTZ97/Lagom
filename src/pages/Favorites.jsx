import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Favorites() {
  const { favorites } = useShop();
  return (
    <section className="section page-section">
      <p className="eyebrow">LISTA TA</p>
      <h1 className="page-title">Favorite</h1>
      {favorites.length > 0 ? (
        <div className="product-grid">
          {favorites.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state"><h2>Nu ai salvat încă produse.</h2><p>Apasă pe inimă pentru a salva un costum.</p><Link className="button button-dark" to="/">Explorează magazinul</Link></div>
      )}
    </section>
  );
}