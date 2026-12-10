// ============================================================
// 06.5 — useEffect & useCallback with types
// ============================================================
import React, { useCallback, useEffect, useState } from "react";

// ---------- useEffect ----------
interface User { id: number; name: string; }

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data: User[] = await res.json();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; }; // cleanup
  }, []); // empty deps → run once

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}

// ---------- useCallback ----------
interface Item { id: number; label: string; }

function ItemPicker({ onPick }: { onPick: (item: Item) => void }) {
  const [items] = useState<Item[]>([
    { id: 1, label: "One" },
    { id: 2, label: "Two" },
  ]);

  // Stable reference — memoized
  const handlePick = useCallback(
    (item: Item) => { onPick(item); },
    [onPick]
  );

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button onClick={() => handlePick(item)}>{item.label}</button>
        </li>
      ))}
    </ul>
  );
}

// ---------- useMemo ----------
function ExpensiveList({ numbers }: { numbers: number[] }) {
  const total = React.useMemo(
    () => numbers.reduce((a, b) => a + b, 0),
    [numbers]
  );
  return <p>Total: {total}</p>;
}

// ---------- App ----------
export default function App() {
  const [selected, setSelected] = useState<Item | null>(null);
  return (
    <div>
      <UserList />
      <ItemPicker onPick={setSelected} />
      {selected && <p>Selected: {selected.label}</p>}
      <ExpensiveList numbers={[1, 2, 3, 4, 5]} />
    </div>
  );
}