import { useEffect, useState } from "react";
import { useCart, type Product } from "./context/CartContext";
import "./App.css";
import Cart from "./pages/Cart";
import ProductPage from "./pages/ProductPage";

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

  const {  cart,setCart} = useCart();

  // 🔹 debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      let base = BASEURL;

      if (debouncedSearch) {
        base = `${BASEURL}/search`;
        params.set("q", debouncedSearch);
      } else if (category) {
        base = `${BASEURL}/category/${category}`;
      }

      params.set("limit", String(LIMIT));
      params.set("skip", String(page * LIMIT));

      if (sortBy) {
        params.set("sortBy", sortBy);
        params.set("order", order);
      }

      const url = `${base}?${params.toString()}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      setProducts(data.products);
      setTotal(data.total ?? data.products.length);
    } catch {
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
  }, [page, sortBy, order, debouncedSearch, category]);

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
          onChange={(e) => {
            setSearch(e.target.value);
            setCategory("");
            setPage(0);
          }}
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
            setSearch("");
            setDebouncedSearch("");
            setPage(0);
          }}
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <h3>Cart: {totalItems}</h3>
        <button onClick={() => setCart([])}>Clear Cart</button>
      </div>

      {/* 🔹 States */}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {/* 🔹 Products */}
      <ProductPage products={products} />

      {/* 🔹 Pagination */}
      <div className="pagination">
        <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>

        <span>
          Page {page + 1} / {Math.ceil(total / LIMIT)}
        </span>

        <button
          disabled={(page + 1) * LIMIT >= total}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>

      {/* 🔹 Cart */}
      <Cart/>
          </div>
  );
}
