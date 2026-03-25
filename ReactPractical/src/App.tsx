import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import CartCard from "./components/CartCard";
import { useCart, type Product } from "./context/CartContext";
import "./App.css"

const LIMIT = 10;
const BASEURL = `https://dummyjson.com/products`;

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("asc");

  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { cart, cartTotal } = useCart();

  // 🔹 debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(0);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      let url = BASEURL;

      if (debouncedSearch) {
        url = `${BASEURL}/search?q=${debouncedSearch}`;
      } else if (category) {
        url = `${BASEURL}/category/${category}`;
      } else {
        url = `${BASEURL}?limit=${LIMIT}&skip=${page * LIMIT}`;
      }

      if (sortBy) {
        url += `${url.includes("?") ? "&" : "?"}sortBy=${sortBy}&order=${order}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();

      setProducts(data.products);
      setTotal(data.total || data.products.length);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const res = await fetch(`${BASEURL}/category-list`);
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    fetchProducts();
  }, [page, debouncedSearch, sortBy, order, category]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="container">
      <h1>Products</h1>

      {/* 🔹 Controls */}
      <div className="controls">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort</option>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
        </select>

        <select onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>

        <select
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <h3>Cart: {totalItems}</h3>
      </div>

      {/* 🔹 States */}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {/* 🔹 Products */}
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* 🔹 Pagination */}
      <div className="pagination">
        <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>
          Prev
        </button>

        <span>
          Page {page + 1} / {Math.ceil(total / LIMIT)}
        </span>

        <button
          disabled={(page + 1) * LIMIT >= total}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>

      {/* 🔹 Cart */}
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Empty</p>
      ) : (
        cart.map((item) => (
          <CartCard key={item.id} item={item} />
        ))
      )}

      <h3>Total: ₹{cartTotal}</h3>
    </div>
  );
}