import { useEffect, useState } from "react";
import "./App.css";

type Product = {
  id: number;
  title: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
};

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
  const [categories, setCategories] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();

      setProducts(data.products);
      setTotal(data.total || data.products.length);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${BASEURL}/category-list`);
      const data = await res.json();
      setCategories(data);
    } catch {}
  };

  useEffect(() => {
    fetchProducts();
  }, [page, debouncedSearch, sortBy, order, category]);

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="container">
      <h1>Products Page</h1>

      <div className="controls">
        <input
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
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
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {products.map((p) => (
            <div key={p.id} className="card">
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
              <p>Category: {p.category}</p>
              <p>Price: ${p.price}</p>
              <p>Rating: {p.rating}</p>
              <p>Stock: {p.stock}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && (
        <div className="pagination">
          <button
            disabled={page === 0}
            onClick={() => setPage((prev) => prev - 1)}
          >
            Prev
          </button>

          <span>
            Page {page + 1} / {Math.ceil(total / LIMIT)}
          </span>

          <button
            disabled={(page + 1) * LIMIT >= total}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
