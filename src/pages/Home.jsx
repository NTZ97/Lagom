import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Home() {
  const { products, loading } = useShop();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">COLECȚIA NOASTRĂ</p>
          <h1>Stilul tău.<br /><em>Regulile tale.</em></h1>
          <p>Costume create pentru momentele în care vrei să te simți încrezător.</p>
          <Link to="/category/business" className="button button-light">Descoperă colecția</Link>
        </div>
        
      </section>

      <section className="section categories-section">
        <div className="section-heading">
          <div><p className="eyebrow">ALEGE-ȚI STILUL</p><h2>Descoperă colecțiile</h2></div>
        </div>
        <div className="category-grid">
          <Link to="/category/business" className="category-tile business-tile"><span>01 / BUSINESS</span><h3>În fiecare zi,<br />impecabil.</h3></Link>
          <Link to="/category/elegant" className="category-tile elegant-tile"><span>02 / ELEGANT</span><h3>Momente<br />memorabile.</h3></Link>
          <Link to="/category/casual" className="category-tile casual-tile"><span>03 / CASUAL</span><h3>Relaxat.<br />Rafinat.</h3></Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">SELECTATE PENTRU TINE</p><h2>Piese esențiale</h2></div>
          <Link to="/category/business" className="text-link">Vezi toate produsele →</Link>
        </div>
        {loading && <p className="muted">Se încarcă produsele...</p>}
        <div className="product-grid">
          {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <section className="quote-section">
        <p className="eyebrow">LAGOM ATELIER</p>
        <h2>Mai puțin, dar mai bine.</h2>
        <p>Credem în piese atent alese, croieli curate și stil personal.</p>
      </section>
    </>
  );
}