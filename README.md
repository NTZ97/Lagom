# Lagom Atelier

Magazin online demonstrativ cu costume pentru bărbați, realizat cu React, HTML5 și CSS3.

## 1. Instalare

Ai nevoie de Node.js instalat pe calculator.

Deschide terminalul în folderul `Lagom-Atelier` și rulează:

```bash
npm install
```

## 2. Pornirea aplicației

```bash
npm start
```

Aplicația se va deschide la adresa:

`http://localhost:3000`

## 3. Funcționalități

- Pagina principală cu secțiuni de colecții și produse
- Categorii dinamice: `/category/business`, `/category/elegant`, `/category/casual`
- Pagină de detalii pentru produs: `/product/101`
- Favorite: `/favorites`
- Coș de cumpărături: `/cart`
- Rutare cu `createBrowserRouter` și pagină de eroare
- State management cu React Context și `useState`
- Apel API cu `fetch()` către DummyJSON; produsele primite de la API sunt afișate împreună cu produsele adăugate manual
- Două produse proprii în categoria Business, cu imagini locale
- Produse demonstrative de rezervă dacă API-ul nu răspunde

## 4. Structura proiectului

```text
Lagom-Atelier/
├── public/
│   ├── images/
│   │   ├── costum-verde-salvie.jpg
│   │   └── costum-albastru-regal.jpg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   ├── context/
│   │   └── ShopContext.jsx
│   ├── data/
│   │   ├── localProducts.js
│   │   └── products.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Category.jsx
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   ├── Page404.jsx
│   │   └── ProductDetails.jsx
│   ├── router.jsx
│   ├── index.js
│   └── styles.css
├── package.json
└── README.md
```

## 5. Explicații pentru prezentare

- **Componente:** fiecare pagină și element repetabil (de exemplu cardul unui produs) este separat într-un fișier.
- **Props:** `ProductCard` primește produsul prin prop-ul `product`.
- **State:** `useState` păstrează produsele, favoritele și coșul.
- **Context API:** `ShopContext` permite componentelor să folosească aceleași date fără să transmitem props prin toate nivelurile.
- **useEffect:** pornește apelul API când aplicația este încărcată.
- **Fetch:** citește datele de la DummyJSON.
- **useParams:** citește `categoryId` sau `productId` din adresa paginii.
- **React Router:** schimbă paginile fără reîncărcarea completă a site-ului.

## Notă

Proiectul folosește Create React App (`react-scripts`) conform cerinței. Produsele, prețurile și comenzile sunt fictive. Imaginile și fonturile externe necesită conexiune la internet.


## 6. Paleta de culori

Designul folosește paleta Sherwin-Williams cerută:

| Culoare | Cod Sherwin-Williams | HEX aproximativ |
|---|---|---|
| Snowbound | SW 7004 | `#EDEAE5` |
| Drift of Mist | SW 9166 | `#D5D3CD` |
| Gale Force | SW 7605 | `#3F5668` |
| Tricorn Black | SW 6258 | `#2F3032` |
| Honeydew | SW 6428 | `#DCE6D2` |
| Palm Leaf | SW 7735 | `#687B50` |
| Antiquarian Brown | SW 0045 | `#947B62` |

Valorile HEX sunt aproximări pentru utilizarea în CSS; nuanțele afișate pot varia în funcție de ecran.


## 7. Produse adăugate manual

Produsele proprii sunt definite în `src/data/localProducts.js`. Pentru a adăuga un produs nou:

1. Copiază imaginea în `public/images/`.
2. Adaugă un obiect în lista `localProducts` cu un `id` unic, `title`, `category`, `price`, `description`, `image` și, opțional, `label`.
3. Folosește calea imaginii începând cu `/images/`, de exemplu `/images/costum-nou.jpg`.
4. Pentru categoria Business setează `category: "business"`.

Produsele manuale sunt păstrate și atunci când API-ul DummyJSON răspunde. Produsele API sunt adăugate în aceeași listă; dacă API-ul nu este disponibil, magazinul afișează produsele manuale și produsele demonstrative locale.

### Produse manuale incluse

- The Sage Green Three-Piece — 1.299 lei
- The Royal Blue Three-Piece — 1.399 lei

Prețurile sunt orientative și pot fi schimbate direct în `localProducts.js`.
