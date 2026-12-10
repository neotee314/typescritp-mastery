// ============================================================
// 03.2 — Union types
// ============================================================

// ---------- Basic union ----------
function formatId(id: string | number): string {
  return typeof id === "number" ? `#${id}` : id.toUpperCase();
}
console.log(formatId(42), formatId("abc"));

// ---------- Narrowing with typeof ----------
function process(value: string | number | boolean): void {
  if (typeof value === "string") console.log(value.toUpperCase());
  else if (typeof value === "number") console.log(value.toFixed(2));
  else console.log(value ? "true!" : "false!");
}
process("hello"); process(3.14); process(true);

// ---------- Narrowing with `in` ----------
interface Cat { meow(): void; }
interface Dog { bark(): void; }
function speak(animal: Cat | Dog): void {
  if ("meow" in animal) animal.meow();
  else animal.bark();
}

// ---------- Discriminated unions ----------
type Result<T> =
  | { status: "ok"; value: T }
  | { status: "error"; error: string };

function unwrap<T>(result: Result<T>): T {
  if (result.status === "ok") return result.value;
  throw new Error(result.error);
}
console.log(unwrap({ status: "ok", value: 100 }));
try { unwrap({ status: "error", error: "Oops" }); } catch (e) { console.log((e as Error).message); }

// ---------- Arrays with unions ----------
const mixed: (string | number)[] = [1, "two", 3, "four"];
console.log(mixed);

// ---------- Union of object types ----------
type ApiResponse =
  | { ok: true; data: unknown }
  | { ok: false; status: number; message: string };

function handle(res: ApiResponse): string {
  if (res.ok) return `Success: ${JSON.stringify(res.data)}`;
  return `Error ${res.status}: ${res.message}`;
}
console.log(handle({ ok: true, data: { id: 1 } }));
console.log(handle({ ok: false, status: 404, message: "Not found" }));

// ---------- Exhaustiveness checking with `never` ----------
type Color = "red" | "green" | "blue";
function colorHex(c: Color): string {
  switch (c) {
    case "red":   return "#ff0000";
    case "green": return "#00ff00";
    case "blue":  return "#0000ff";
    default:
      const _exhaustive: never = c;
      return _exhaustive;
  }
}
console.log(colorHex("red"));

export {};