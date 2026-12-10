// ============================================================
// 06.3 — Managing state with useState & useReducer
// ============================================================
import React, { useReducer, useState } from "react";

// ---------- useState with explicit type ----------
function Counter() {
  const [count, setCount] = useState<number>(0); // inferred anyway
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
    </div>
  );
}

// ---------- useState with union ----------
type Status = "idle" | "loading" | "success" | "error";

function AsyncButton() {
  const [status, setStatus] = useState<Status>("idle");

  const run = async () => {
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 500));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <button onClick={run} disabled={status === "loading"}>
        {status === "loading" ? "Loading..." : "Run"}
      </button>
      <p>Status: {status}</p>
    </div>
  );
}

// ---------- useState with object ----------
interface FormState { name: string; email: string; }

function SimpleForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "" });
  return (
    <input
      value={form.name}
      onChange={(e) => setForm({ ...form, name: e.target.value })}
    />
  );
}

// ---------- useReducer: discriminated action ----------
interface State { count: number; }
type Action =
  | { type: "increment"; by: number }
  | { type: "decrement"; by: number }
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment": return { count: state.count + action.by };
    case "decrement": return { count: state.count - action.by };
    case "reset":     return { count: 0 };
  }
}

function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment", by: 1 })}>+1</button>
      <button onClick={() => dispatch({ type: "decrement", by: 1 })}>-1</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <Counter />
      <AsyncButton />
      <SimpleForm />
      <ReducerCounter />
    </div>
  );
}