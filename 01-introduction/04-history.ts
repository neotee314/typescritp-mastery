// ============================================================
// 04 — History & evolution of TypeScript (with code notes)
// ============================================================

// TypeScript 1.x (2014): classes, interfaces, modules
interface LegacyUser { name: string; }
const legacy: LegacyUser = { name: "Alice" };

// TypeScript 2.0 (2016): non-null types & `never`
function assertNever(x: never): never {
  throw new Error("Unexpected: " + x);
}

// TypeScript 2.0: control-flow analysis narrows unions
function processValue(v: string | number): string {
  if (typeof v === "string") return v.toUpperCase(); // narrowed to string
  return v.toFixed(2);                               // narrowed to number
}
console.log(processValue("abc"), processValue(3.14159));

// TypeScript 3.0 (2018): unknown is safer than any
function safeParse(json: string): unknown {
  return JSON.parse(json);
}
const parsed = safeParse('{"x":1}');
// parsed.x  // ❌ cannot access — must narrow first
if (typeof parsed === "object" && parsed !== null && "x" in parsed) {
  console.log((parsed as { x: number }).x);
}

// TypeScript 4.0 (2020): variadic tuple types
type Concat<A extends any[], B extends any[]> = [...A, ...B];
type AB = Concat<[number], [string, boolean]>; // [number, string, boolean]

// TypeScript 4.9 (2022): `satisfies` operator
const config = {
  host: "localhost",
  port: 8080,
} satisfies { host: string; port: number };
console.log(config.port); // typed as number, not string|number

// TypeScript 5.0 (2023): standard decorators + const type params
function makeTuple<const T extends readonly unknown[]>(items: T): T { return items; }
const tuple = makeTuple([1, "two", true]); // readonly [1, "two", true]

console.log("History demo done", tuple);

export {};