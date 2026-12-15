import { NavLink, Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Navbar() {
  const { favorites, cart } = useShop();

  return (
    <header className="navbar">
      <Link to="/" className="brand">LAGOM<span> ATELIER</span></Link>
      <nav>
        <NavLink to="/" end>Acasă</NavLink>
        <NavLink to="/category/all">Toate produsele</NavLink>
        <NavLink to="/category/business">Business</NavLink>
        <NavLink to="/category/elegant">Elegant</NavLink>
        <NavLink to="/category/casual">Casual</NavLink>
      </nav>
      <div className="nav-actions">
        <Link to="/favorites" aria-label="Favorite">♡ <small>{favorites.length}</small></Link>
        <Link to="/cart" aria-label="Coș">Coș <small>{cart.reduce((sum, item) => sum + item.quantity, 0)}</small></Link>
      </div>
    </header>
  );
}