// ============================================================
// 01 — What is TypeScript?
// ============================================================
// TypeScript = JavaScript + static types.
// Every valid .js file is (almost) valid .ts. TypeScript adds
// a type layer that is STRIPPED at compile time.

// --- A plain JavaScript function: no safety ---
function jsAdd(a: any, b: any) {
  return a + b;
}
console.log(jsAdd(2, 3));      // 5
console.log(jsAdd("2", "3"));  // "23"  ← silent bug in JS

// --- The same in TypeScript: types catch the bug ---
function tsAdd(a: number, b: number): number {
  return a + b;
}
console.log(tsAdd(2, 3));      // 5
// console.log(tsAdd("2", "3")); // ❌ Compile error: string not assignable to number

// --- TypeScript types are erased at runtime ---
// The compiled JS output of tsAdd is just: function tsAdd(a, b) { return a + b; }

// --- Type inference: you don't always need annotations ---
let inferred = 42;        // TS infers `number`
// inferred = "hello";    // ❌ Error

let auto = [1, 2, 3];     // inferred as number[]
auto.push(4);             // ✅
// auto.push("x");        // ❌ Error

// --- Interfaces: a shape contract ---
interface User {
  id: number;
  name: string;
  email?: string; // optional
}

const alice: User = { id: 1, name: "Alice" }; // ✅ email omitted is fine
// const bob: User = { id: 2 };               // ❌ missing `name`

console.log("User:", alice);

export {}; // keeps this file a module