import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const { cart, removeFromCart } = useShop();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="section page-section">
      <p className="eyebrow">COMANDA TA</p>
      <h1 className="page-title">Coș de cumpărături</h1>
      {cart.length === 0 ? (
        <div className="empty-state"><h2>Coșul este gol.</h2><Link className="button button-dark" to="/">Vezi produsele</Link></div>
      ) : (
        <div className="cart-list">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="cart-item-info"><strong>{item.title}</strong><span>{item.quantity} × {item.price} lei</span></div>
              <button className="remove-button" onClick={() => removeFromCart(item.id)}>Elimină</button>
            </div>
          ))}
          <div className="cart-total"><strong>Total</strong><strong>{total} lei</strong></div>
         
        </div>
      )}
    </section>
  );
}