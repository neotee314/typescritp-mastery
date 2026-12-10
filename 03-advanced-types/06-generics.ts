// ============================================================
// 03.6 — Generics
// ============================================================

// ---------- Generic function ----------
function identity<T>(value: T): T { return value; }
console.log(identity<string>("hello"));
console.log(identity(42)); // T inferred as number

// ---------- Multiple type params ----------
function pair<A, B>(a: A, b: B): [A, B] { return [a, b]; }
console.log(pair("age", 30));

// ---------- Generic constraints ----------
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}
console.log(getLength("hello"));   // 5
console.log(getLength([1, 2, 3])); // 3
// getLength(42); // ❌ no length property

// ---------- Default type params ----------
interface Box<T = string> { value: T; }
const box1: Box = { value: "hello" };      // string
const box2: Box<number> = { value: 42 };    // number

// ---------- Generic interface ----------
interface Repository<T> {
  getById(id: number): T | undefined;
  getAll(): T[];
  save(item: T): void;
}

class UserRepo implements Repository<{ id: number; name: string }> {
  private items: { id: number; name: string }[] = [];
  getById(id: number) { return this.items.find(i => i.id === id); }
  getAll() { return this.items; }
  save(item: { id: number; name: string }) { this.items.push(item); }
}
const repo = new UserRepo();
repo.save({ id: 1, name: "Alice" });
console.log(repo.getById(1));

// ---------- Generic class ----------
class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
  peek(): T | undefined { return this.items[this.items.length - 1]; }
  get size(): number { return this.items.length; }
}
const stack = new Stack<number>();
stack.push(1); stack.push(2);
console.log(stack.pop(), stack.size);

// ---------- Generic with keyof ----------
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const user = { id: 1, name: "Alice", age: 30 };
console.log(getProperty(user, "name")); // string
console.log(getProperty(user, "age"));  // number
// getProperty(user, "nope"); // ❌

// ---------- Generic utility: groupBy ----------
function groupBy<T, K extends keyof T>(items: T[], key: K): Record<string, T[]> {
  return items.reduce((acc, item) => {
    const k = String(item[key]);
    (acc[k] ??= []).push(item);
    return acc;
  }, {} as Record<string, T[]>);
}
const people = [
  { name: "Alice", dept: "eng" },
  { name: "Bob",   dept: "eng" },
  { name: "Carol", dept: "sales" },
];
console.log(groupBy(people, "dept"));

// ---------- Generic constraints with extends ----------
function merge<T extends object, U extends object>(a: T, b: U): T & U {
  return { ...a, ...b };
}
console.log(merge({ a: 1 }, { b: 2 }));

export {};