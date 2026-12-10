// ============================================================
// 03.1 — Literal types
// ============================================================

// ---------- String literal types ----------
type Size = "small" | "medium" | "large";
function sizeLabel(size: Size): string {
  switch (size) {
    case "small": return "S";
    case "medium": return "M";
    case "large": return "L";
  }
}
console.log(sizeLabel("small"));
// sizeLabel("huge"); // ❌ error

// ---------- Numeric literal types ----------
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;
function roll(value: DiceRoll): string {
  return `You rolled ${value}`;
}
console.log(roll(4));
// roll(7); // ❌ error

// ---------- Boolean literal types ----------
type Success = true;
const ok: Success = true;
// const bad: Success = false; // ❌

// ---------- Combining literal types ----------
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
function request(method: HttpMethod): void {
  console.log(`Sending ${method} request`);
}
request("GET");
request("POST");

// ---------- Practical: discriminated unions ----------
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":    return Math.PI * shape.radius ** 2;
    case "square":    return shape.side ** 2;
    case "rectangle": return shape.width * shape.height;
  }
}
console.log(area({ kind: "circle", radius: 5 }));
console.log(area({ kind: "square", side: 4 }));

// ---------- `as const` for literal inference ----------
const directions = ["up", "down", "left", "right"] as const;
type Direction = typeof directions[number]; // "up" | "down" | "left" | "right"
function move(dir: Direction) { console.log(`Moving ${dir}`); }
move("up");
// move("diagonal"); // ❌

export {};