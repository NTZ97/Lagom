import { Link, useRouteError } from "react-router-dom";

export default function Page404() {
  const error = useRouteError();
  return (
    <div className="error-page">
      <p className="eyebrow">EROARE 404</p>
      <h1>Pagina nu a fost găsită.</h1>
      <p>{error?.statusText || "Adresa accesată nu există."}</p>
      <Link to="/" className="button button-dark">Înapoi la pagina principală</Link>
    </div>
  );
}