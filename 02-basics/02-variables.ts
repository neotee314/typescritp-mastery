// ============================================================
// 02.2 — let, const, var
// ============================================================

// ---------- let: block-scoped, reassignable ----------
let counter = 0;
counter = 1;
if (true) {
  let inner = 5; // only inside this block
  counter += inner;
}
// console.log(inner); // ❌ not defined here
console.log("counter:", counter);

// ---------- const: block-scoped, cannot reassign ----------
const PI = 3.14159;
// PI = 3; // ❌ error
const user = { name: "Alice" };
user.name = "Bob"; // ✅ allowed — const binds the reference, not contents
// user = { name: "Eve" }; // ❌ error
console.log(user);

// ---------- var: function-scoped, hoisted — AVOID ----------
function varDemo() {
  if (true) {
    var leaked = "I escape the block!";
  }
  console.log(leaked); // "I escape the block!"
}
varDemo();

// ---------- Hoisting comparison ----------
// console.log(a); // undefined (var is hoisted)
var a = 1;

// console.log(b); // ❌ ReferenceError (TDZ)
let b = 2;

// ---------- Best practices ----------
// 1. Prefer `const` by default.
// 2. Use `let` only when reassignment is necessary.
// 3. Never use `var` in new code.
// 4. Use meaningful names and explicit types when inference isn't obvious.

export {};