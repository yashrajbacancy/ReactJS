import { useEffect, useState } from "react";
import { type filterProducts, type User } from "../types/Products";
function Pagination() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("");
  const [filterkey, setFilterKey] = useState("");
  const [keyValue, setKeyValue] = useState("");
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const BASEURL = "https://dummyjson.com/users";
  const LIMIT = 30;

  const [filterObject, setFilterObject] = useState<filterProducts>({
    company: [],
    university: [],
    age: [],
    bloodGroup: [],
  });

  useEffect(() => {
    fetch(`${BASEURL}?limit=0`)
      .then((res) => res.json())
      .then((data) => {
        const companies = new Set<string>();
        const universities = new Set<string>();
        const age = new Set<number>();
        const bloodGroup = new Set<string>();

        data.users.forEach((user: User) => {
          if (user.company?.name) companies.add(user.company.name);
          if (user.university) universities.add(user.university);
          if (user.age) age.add(user.age);
          if (user.bloodGroup) bloodGroup.add(user.bloodGroup);
        });

        setFilterObject({
          company: [...companies],
          university: [...universities],
          age: [...age],
          bloodGroup: [...bloodGroup],
        });
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(0);
    setUsers([]);
  }, [sortBy, order, filterkey, keyValue]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      const params = new URLSearchParams();
      let base = BASEURL;

      if (debounced) {
        base = `${BASEURL}/search`;
        params.set("q", debounced);
      } else if (filterkey) {
        base = `${BASEURL}/filter`;
        if (filterkey === "company") {
          params.set("key", "company.name");
        } else {
          params.set("key", filterkey);
        }
        params.set("value", keyValue);
      }

      params.set("limit", String(LIMIT));
      params.set("skip", String(page * LIMIT));
      if (sortBy) {
        params.set("sortBy", sortBy);
        params.set("order", order);
      }
      const url = `${base}?${params.toString()}`;

      const res = await fetch(url);
      const data = await res.json();

      setUsers(data.users);

      setTotal(data.total ?? data.users.length);

      setLoading(false);
    };

    fetchProducts();
  }, [page, debounced, sortBy, order, filterkey, keyValue]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setFilterKey("");
          setKeyValue("");
        }}
      />

      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="">SortBy</option>
        <option value="birthDate">DOB</option>
        <option value="firstName">FirstName</option>
      </select>

      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="">OrderBy</option>
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select>

      <select
        value={filterkey}
        onChange={(e) => {
          setFilterKey(e.target.value);
          setKeyValue("");
          setDebounced("");
          setSearch("");
        }}
      >
        <option value="">FilterBy</option>
        {Object.keys(filterObject).map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>

      {filterkey && (
        <select value={keyValue} onChange={(e) => setKeyValue(e.target.value)}>
          <option value="">Select Value</option>
          {filterObject[filterkey as keyof filterProducts]?.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      )}

      {loading && <p>Loading...</p>}

      <table border={1} cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Blood Group</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Age</th>
            <th>University</th>
            <th>Company</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                {user.firstName} {user.lastName}
              </td>
              <td>{user.bloodGroup}</td>
              <td>{user.phone}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>{user.university}</td>
              <td>{user.company?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        disabled={page === 0 || loading}
        onClick={() => setPage((prev) => prev - 1)}
      >
        Prev
      </button>

      <p>{totalPages > 0 ? `${page + 1} / ${totalPages}` : "—"}</p>

      <button
        disabled={(page + 1) * LIMIT >= total || loading}
        onClick={() => setPage((prev) => prev + 1)}
      >
        Next
      </button>
    </>
  );
}

export default Pagination;
