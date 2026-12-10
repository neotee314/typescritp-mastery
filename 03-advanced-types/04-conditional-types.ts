// ============================================================
// 03.4 — Conditional types
// ============================================================

// ---------- Basic form ----------
// T extends U ? X : Y
type IsString<T> = T extends string ? true : false;

type T1 = IsString<"hello">; // true
type T2 = IsString<42>;       // false

// Runtime usage (types don't exist at runtime, but let's inspect via variables)
const check1: IsString<"hello"> = true;
const check2: IsString<number> = false;
console.log(check1, check2);

// ---------- Extracting types ----------
type ElementType<T> = T extends (infer U)[] ? U : never;

type NumArr = ElementType<number[]>;   // number
type StrArr = ElementType<string[]>;   // string

const n: NumArr = 42;
const s: StrArr = "hi";
console.log(n, s);

// ---------- Function return type ----------
type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never;

function makeUser() { return { id: 1, name: "Alice" }; }
type User = ReturnOf<typeof makeUser>; // { id: number; name: string }
const u: User = { id: 1, name: "Alice" };
console.log(u);

// ---------- Distributive conditional types ----------
// When applied to a union, conditionals distribute over each member.
type ToArray<T> = T extends any ? T[] : never;
type StrOrNum = ToArray<string | number>; // string[] | number[]
const arr1: StrOrNum = ["a", "b"];
const arr2: StrOrNum = [1, 2];
console.log(arr1, arr2);

// ---------- Practical: API result unwrapping ----------
type ApiResult<T> =
  T extends { ok: true; data: infer D } ? D :
  T extends { ok: false; error: infer E } ? E :
  never;

type SuccessResult = ApiResult<{ ok: true; data: { id: number } }>; // { id: number }
type ErrorResult   = ApiResult<{ ok: false; error: string }>;       // string

const success: SuccessResult = { id: 1 };
const failure: ErrorResult = "Something went wrong";
console.log(success, failure);

// ---------- Built-in conditional utility: Exclude / Extract ----------
type All = "a" | "b" | "c" | 1 | 2;
type OnlyStrings = Extract<All, string>; // "a" | "b" | "c"
type NoStrings  = Exclude<All, string>;  // 1 | 2
const str: OnlyStrings = "a";
const num: NoStrings = 1;
console.log(str, num);

export {};