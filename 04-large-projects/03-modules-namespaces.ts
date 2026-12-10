// ============================================================
// 04.3 — Modules vs Namespaces
// ============================================================

// ---------- MODULES (recommended) ----------
// A file with `export` / `import` is a module.
// Everything is scoped to the file.

// math.ts (hypothetical)
// export function add(a: number, b: number) { return a + b; }

// app.ts
// import { add } from "./math";

// ---------- NAMESPACES (legacy, global scripts) ----------
// Use only when you can't use ES modules (old script tags).
// They pollute the global scope and are discouraged in modern code.

namespace Geometry {
  export interface Point { x: number; y: number; }

  export function distance(a: Point, b: Point): number {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  export namespace Utils {
    export function isOrigin(p: Point): boolean {
      return p.x === 0 && p.y === 0;
    }
  }
}

const p1: Geometry.Point = { x: 0, y: 0 };
const p2: Geometry.Point = { x: 3, y: 4 };
console.log(Geometry.distance(p1, p2));   // 5
console.log(Geometry.Utils.isOrigin(p1)); // true

// ---------- Key differences ----------
// | Aspect     | Module              | Namespace              |
// | Scope      | File-local          | Global (unless nested) |
// | Syntax     | import/export       | namespace keyword      |
// | Tree-shake | ✅ yes              | ❌ no                  |
// | Recommended| ✅ always           | only for legacy code   |

// ---------- Best practice ----------
// Use ES modules everywhere. Keep namespaces only for
// declaration files (.d.ts) describing legacy global APIs.

export {};