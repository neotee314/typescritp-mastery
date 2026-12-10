// ============================================================
// 03 — Advantages of TypeScript in practice
// ============================================================

// --- 1. Early error detection ---
interface Product {
  id: number;
  name: string;
  price: number;
}

function applyDiscount(product: Product, pct: number): Product {
  return { ...product, price: product.price * (1 - pct / 100) };
}

const laptop: Product = { id: 1, name: "Laptop", price: 1000 };
console.log(applyDiscount(laptop, 10)); // { id:1, name:'Laptop', price:900 }

// --- 2. Enhanced developer productivity (IntelliSense) ---
// When you type `laptop.` your editor suggests id, name, price.
// Renaming `price` refactors every usage automatically.

// --- 3. Scalability & maintainability ---
// A discriminated union models app state precisely:
type AppState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function render(state: AppState): string {
  switch (state.status) {
    case "loading": return "Loading...";
    case "success": return `Loaded ${state.data.length} items`;
    case "error":   return `Error: ${state.message}`;
  }
}
console.log(render({ status: "success", data: ["a", "b"] }));

// --- 4. Compatibility with JavaScript ---
// Any .js file can be renamed to .ts and compiled — gradual adoption.

// --- 5. Framework & library support ---
// React, Angular, Vue, NestJS, Express all ship first-class TS types.

// --- 6. Enterprise-grade development ---
// Types act as living documentation; new team members onboard faster.

export {};