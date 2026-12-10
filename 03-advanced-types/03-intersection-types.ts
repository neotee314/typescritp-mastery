// ============================================================
// 03.3 — Intersection types (A & B)
// ============================================================

// ---------- Basic intersection ----------
interface Named { name: string; }
interface Aged { age: number; }

type Person = Named & Aged;

const alice: Person = { name: "Alice", age: 30 }; // needs BOTH
console.log(alice);

// ---------- Intersection of object types ----------
type Employee = { id: number; department: string };
type Contact = { email: string; phone: string };
type EmployeeContact = Employee & Contact;

const ec: EmployeeContact = {
  id: 1,
  department: "Engineering",
  email: "a@b.com",
  phone: "555-1234",
};
console.log(ec);

// ---------- Intersection with functions (mixins) ----------
type Loggable = { log(): void };
type Serializable = { serialize(): string };

function createEntity(): Named & Loggable & Serializable {
  const name = "entity";
  return {
    name,
    log() { console.log(`[LOG] ${name}`); },
    serialize() { return JSON.stringify({ name }); },
  };
}
const entity = createEntity();
entity.log();
console.log(entity.serialize());

// ---------- Intersection vs Union ----------
// Union:  A | B  → one OR the other
// Intersect: A & B → both at once
type A = { a: string };
type B = { b: number };
const unionVal: A | B = { a: "x" };     // ✅
const interVal: A & B = { a: "x", b: 1 }; // ✅ must have both

// ---------- Practical: combining config ----------
type DefaultConfig = { host: string; port: number };
type AuthConfig = { apiKey: string };
type FullConfig = DefaultConfig & AuthConfig & { debug?: boolean };

const config: FullConfig = {
  host: "localhost",
  port: 8080,
  apiKey: "secret",
  debug: true,
};
console.log(config);

// ---------- Intersection with generics ----------
function merge<T extends object, U extends object>(a: T, b: U): T & U {
  return { ...a, ...b };
}
const merged = merge({ name: "Alice" }, { age: 30 });
console.log(merged.name, merged.age);

export {};