// ============================================================
// 02.4 — Objects & custom object types
// ============================================================

// ---------- Object literal (inferred) ----------
const person = {
  name: "Alice",
  age: 30,
};
console.log(person.name);

// ---------- Explicit type annotation ----------
let car: { brand: string; year: number } = {
  brand: "Toyota",
  year: 2020,
};

// ---------- Type alias for reuse ----------
type Book = {
  title: string;
  author: string;
  year?: number;       // optional
  readonly isbn: string; // cannot change after creation
};

const book: Book = { title: "1984", author: "Orwell", isbn: "123" };
// book.isbn = "456"; // ❌ readonly
console.log(book);

// ---------- Nested objects ----------
type Address = { street: string; city: string; zip: string };
type Customer = { name: string; address: Address };
const customer: Customer = {
  name: "Bob",
  address: { street: "1 Main St", city: "Springfield", zip: "12345" },
};
console.log(customer.address.city);

// ---------- Index signatures (dynamic keys) ----------
type Dictionary = { [key: string]: number };
const scores: Dictionary = { alice: 90, bob: 85 };
scores["charlie"] = 78;
console.log(scores);

// ---------- Destructuring with types ----------
const { name, age }: { name: string; age: number } = person;
console.log(name, age);

// ---------- Spread & type safety ----------
const updated = { ...person, age: 31 };
console.log(updated);

// ---------- `typeof` to derive a type from a value ----------
const defaults = { theme: "dark", fontSize: 14 };
type Settings = typeof defaults; // { theme: string; fontSize: number }
const userSettings: Settings = { theme: "light", fontSize: 16 };

export {};