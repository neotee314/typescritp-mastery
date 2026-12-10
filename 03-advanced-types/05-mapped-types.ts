// ============================================================
// 03.5 — Mapped types
// ============================================================

// ---------- Basic mapped type ----------
type ReadonlyAll<T> = {
  readonly [K in keyof T]: T[K];
};

interface User { id: number; name: string; email: string; }
type ReadonlyUser = ReadonlyAll<User>;
const ru: ReadonlyUser = { id: 1, name: "Alice", email: "a@b.com" };
// ru.name = "Bob"; // ❌ readonly

// ---------- Optional mapped type ----------
type PartialAll<T> = {
  [K in keyof T]?: T[K];
};
const partial: PartialAll<User> = { name: "Alice" };
console.log(partial);

// ---------- Making all properties required ----------
type RequiredAll<T> = {
  [K in keyof T]-?: T[K];
};
const full: RequiredAll<PartialAll<User>> = { id: 1, name: "A", email: "a@b" };
console.log(full);

// ---------- Removing readonly ----------
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
const mutable: Mutable<ReadonlyUser> = { id: 1, name: "A", email: "a@b" };
mutable.name = "Bob"; // ✅

// ---------- Key remapping (TS 4.1+) ----------
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
type UserGetters = Getters<User>;
// { getId: () => number; getName: () => string; getEmail: () => string }
const getters: UserGetters = {
  getId: () => 1,
  getName: () => "Alice",
  getEmail: () => "a@b.com",
};
console.log(getters.getName());

// ---------- Filtering keys by value type ----------
type OnlyStrings<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};
type UserStringFields = OnlyStrings<User>; // { name: string; email: string }
const sf: UserStringFields = { name: "A", email: "a@b" };
console.log(sf);

// ---------- Real-world: API response mapper ----------
type Nullable<T> = { [K in keyof T]: T[K] | null };
type UserResponse = Nullable<User>;
const resp: UserResponse = { id: 1, name: null, email: "a@b" };
console.log(resp);

// ---------- Record built with mapped type ----------
type MyRecord<K extends string, V> = { [P in K]: V };
const colors: MyRecord<"red" | "green" | "blue", string> = {
  red: "#f00", green: "#0f0", blue: "#00f",
};
console.log(colors);

export {};