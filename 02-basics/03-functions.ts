// ============================================================
// 02.3 — Functions: params, optional, defaults, arrows, overloads
// ============================================================

// ---------- Basic function with typed params & return ----------
function add(a: number, b: number): number {
  return a + b;
}

// ---------- Optional parameters (? must come last) ----------
function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}!` : `Hello, ${name}!`;
}
console.log(greet("Alice"));
console.log(greet("Bob", "Dr."));

// ---------- Default values ----------
function createUser(name: string, role: string = "user") {
  return { name, role };
}
console.log(createUser("Alice"));
console.log(createUser("Bob", "admin"));

// ---------- Arrow functions ----------
const multiply = (a: number, b: number): number => a * b;
const square = (x: number): number => x * x;
console.log(multiply(3, 4), square(5));

// Arrow with implicit return object needs parentheses:
const makePoint = (x: number, y: number) => ({ x, y });
console.log(makePoint(1, 2));

// ---------- Rest parameters ----------
function sum(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(sum(1, 2, 3, 4, 5));

// ---------- Function overloads ----------
// Multiple signatures, one implementation
function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
function format(value: string | number | boolean): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return value ? "YES" : "NO";
}
console.log(format("hello"), format(3.14159), format(true));

// ---------- `this` typing in functions ----------
function introduce(this: { name: string }) {
  return `I am ${this.name}`;
}
console.log(introduce.call({ name: "Alice" }));

// ---------- void vs never ----------
// void: returns nothing
function log(msg: string): void { console.log(msg); }
// never: never returns (throws or infinite loop)
function fail(msg: string): never { throw new Error(msg); }

export {};