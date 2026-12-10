// ============================================================
// 02.7 — Modules: importing
// ============================================================

// ---------- Named imports ----------
import { add, multiply, PI, type Point } from "./math";

// ---------- Default import (any name) ----------
import square from "./math";

// ---------- Namespace import ----------
import * as MathUtils from "./math";

console.log("add:", add(2, 3));
console.log("multiply:", multiply(4, 5));
console.log("PI:", PI);
console.log("square:", square(6));

const p: Point = { x: 1, y: 2 };
console.log("point:", p);

console.log("via namespace:", MathUtils.add(10, 20));

// ---------- Dynamic import (lazy loading) ----------
async function loadMath() {
  const mod = await import("./math");
  console.log("dynamic add:", mod.add(7, 8));
}
loadMath();

export {};