import { useEffect, useState, useRef, useCallback } from "react";
import { useInView } from "react-intersection-observer";
import type { User, filterProducts } from "../types/Products";

function InfiniteScrollUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("");
  const [filterkey, setFilterKey] = useState("");
  const [keyValue, setKeyValue] = useState("");
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const [resetKey, setResetKey] = useState(0);

  const [filterObject, setFilterObject] = useState<filterProducts>({
    company: [],
    university: [],
    age: [],
    bloodGroup: [],
  });

  const BASEURL = "https://dummyjson.com/users";
  const LIMIT = 30;

  const loadingRef = useRef(false);

  const hasMoreRef = useRef(true);

  const { ref, inView } = useInView({
    threshold: 0.1,
    rootMargin: "100px",
  });

  useEffect(() => {
    fetch(`${BASEURL}?limit=0`)
      .then((res) => res.json())
      .then((data) => {
        const companies = new Set<string>();
        const universities = new Set<string>();
        const ages = new Set<number>();
        const bloodGroups = new Set<string>();
        data.users.forEach((user: User) => {
          if (user.company?.name) companies.add(user.company.name);
          if (user.university) universities.add(user.university);
          if (user.age) ages.add(user.age);
          if (user.bloodGroup) bloodGroups.add(user.bloodGroup);
        });
        setFilterObject({
          company: [...companies],
          university: [...universities],
          age: [...ages],
          bloodGroup: [...bloodGroups],
        });
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(search);
      setPage(0);
      setUsers([]);
      hasMoreRef.current = true;
      setHasMore(true);
      setResetKey((k) => k + 1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setPage(0);
    setUsers([]);
    hasMoreRef.current = true;
    setHasMore(true);
    setResetKey((k) => k + 1);
  }, [sortBy, order, filterkey, keyValue]);

  useEffect(() => {
    const fetchUsers = async () => {
      if (loadingRef.current || !hasMoreRef.current) return;

      loadingRef.current = true;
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

      try {
        const res = await fetch(url);
        const data = await res.json();
        const newHasMore = (page + 1) * LIMIT < data.total;

        setUsers((prev) =>
          page === 0 ? data.users : [...prev, ...data.users],
        );

        hasMoreRef.current = newHasMore;
        setHasMore(newHasMore);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    };

    fetchUsers();
  }, [page, resetKey]);

  const handleDelete = useCallback((id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  }, []);

  const handleAddUser = () => {
    // const randomId = Math.floor(Math.random() * 100);

    const newUser = {
      id: 1000,
      firstName: "New",
      lastName: "User",
      bloodGroup: "A+",
      phone: 1234567890,
      email: `newuser${Date.now()}@example.com`,
      age: 30,
      university: "New University",
      company: { name: "New Company" },
    };
    setUsers((prev) => [newUser, ...prev]);
  };

  useEffect(() => {
    if (inView && hasMoreRef.current && !loadingRef.current) {
      setPage((prev) => prev + 1);
    }
  }, [inView]);

  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    if (e.target.value && !order) setOrder("asc");
  };

  const handleFilterKeyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterKey(e.target.value);
    setKeyValue("");
    setSearch("");
    setDebounced("");
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    if (e.target.value) {
      setFilterKey("");
      setKeyValue("");
    }
  };

  return (
    <>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={handleSearchChange}
      />

      <select value={sortBy} onChange={handleSortByChange}>
        <option value="">SortBy</option>
        <option value="birthDate">DOB</option>
        <option value="firstName">FirstName</option>
      </select>

      <select value={order} onChange={(e) => setOrder(e.target.value)}>
        <option value="">OrderBy</option>
        <option value="asc">Asc</option>
        <option value="desc">Desc</option>
      </select>

      <select value={filterkey} onChange={handleFilterKeyChange}>
        <option value="">FilterBy</option>
        {Object.keys(filterObject).map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>

      {filterkey && (
        <select
          value={keyValue}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setKeyValue(e.target.value)
          }
        >
          <option value="">Select Value</option>
          {filterObject[filterkey as keyof filterProducts]?.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      )}

      <button onClick={handleAddUser}>Add User</button>

      <table border={1} cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Index</th>
            <th>Name</th>
            <th>Blood Group</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Age</th>
            <th>University</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>
                {user.firstName} {user.lastName}
              </td>
              <td>{user.bloodGroup}</td>
              <td>{user.phone}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>{user.university}</td>
              <td>{user.company?.name}</td>
              <td>
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div ref={ref} style={{ padding: "12px", textAlign: "center" }}>
        {loading && <p>Loading...</p>}
        {!hasMore && <p>No more data</p>}
      </div>
    </>
  );
}

export default InfiniteScrollUsers;
