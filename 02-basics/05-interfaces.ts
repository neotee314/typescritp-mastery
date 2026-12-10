// ============================================================
// 02.5 — Interfaces
// ============================================================

// ---------- Basic interface ----------
interface User {
  id: number;
  name: string;
}

const alice: User = { id: 1, name: "Alice" };

// ---------- Optional properties ----------
interface Profile {
  username: string;
  bio?: string;        // may be omitted
  avatarUrl?: string;
}
const p1: Profile = { username: "alice" };          // ✅
const p2: Profile = { username: "bob", bio: "Hi" }; // ✅

// ---------- Read-only properties ----------
interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
}
const cfg: Config = { apiUrl: "https://api.example.com", timeout: 5000 };
// cfg.apiUrl = "other"; // ❌ error

// ---------- Extending interfaces ----------
interface Animal { name: string; }
interface Dog extends Animal {
  breed: string;
  bark(): void;
}
const rex: Dog = {
  name: "Rex",
  breed: "Labrador",
  bark() { console.log("Woof!"); },
};
rex.bark();

// ---------- Multiple inheritance ----------
interface Serializable { serialize(): string; }
interface Loggable { log(): void; }
interface Entity extends Serializable, Loggable { id: number; }

// ---------- Function type interfaces ----------
interface Formatter {
  (value: string): string;
}
const shout: Formatter = (v) => v.toUpperCase() + "!";
console.log(shout("hello"));

// ---------- Method signatures ----------
interface Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
}
const calc: Calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
};
console.log(calc.add(5, 3), calc.subtract(5, 3));

// ---------- Interface vs type alias ----------
// Interfaces are open (declaration merging):
interface Merged { a: string; }
interface Merged { b: number; }
const merged: Merged = { a: "x", b: 1 };
// Type aliases cannot be merged, but can express unions:
type Status = "active" | "inactive";

export {};