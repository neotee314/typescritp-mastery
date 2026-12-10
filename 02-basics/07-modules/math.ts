// ============================================================
// 02.7 — Modules: exporting
// ============================================================

// ---------- Named exports ----------
export function add(a: number, b: number): number {
  return a + b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

// ---------- Exporting a constant ----------
export const PI = Math.PI;

// ---------- Exporting an interface ----------
export interface Point { x: number; y: number; }

// ---------- Default export (one per module) ----------
export default function square(n: number): number {
  return n * n;
}