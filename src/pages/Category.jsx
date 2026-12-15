import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

const categoryNames = {
  all: "Toate produsele",
  business: "Costume Business",
  elegant: "Costume Elegante",
  casual: "Costume Casual"
};

export default function Category() {
  const { categoryId } = useParams();
  const { products, loading } = useShop();
  const filteredProducts = categoryId === "all"
    ? products
    : products.filter((product) => product.category === categoryId);
  const title = categoryNames[categoryId];

  if (!title) {
    return <section className="empty-state"><h1>Categorie inexistentă</h1><Link to="/">Înapoi acasă</Link></section>;
  }

  return (
    <section className="section page-section">
      <p className="eyebrow">{categoryId === "all" ? "COLECȚIA COMPLETĂ" : `COLECȚII / ${categoryId.toUpperCase()}`}</p>
      <h1 className="page-title">{title}</h1>
      <p className="muted">{categoryId === "all" ? "Descoperă întreaga colecție Lagom Atelier." : "Piese versatile, alese pentru stilul tău."}</p>
      {loading && <p>Se încarcă produsele...</p>}
      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <div className="empty-state"><p>Momentan nu există produse în această categorie.</p><Link to="/">Vezi toate produsele</Link></div>
      )}
    </section>
  );
}