export default function Footer() {
  return (
    <footer className="footer">
      <LinkTop />
      <p>© 2026 Lagom Atelier. All rights reserved.</p>
      <p>Eleganță fără efort.</p>
    </footer>
  );
}

function LinkTop() {
  return <a className="footer-brand" href="/">LAGOM ATELIER</a>;
}