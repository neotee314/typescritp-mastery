// ============================================================
// 02 — TypeScript vs JavaScript, side by side
// ============================================================

// ---------- 1. TYPING ----------
// JS: dynamic
let jsValue = 10;
jsValue = "now a string"; // ✅ allowed (and dangerous)

// TS: static — inferred as number
let tsValue = 10;
// tsValue = "now a string"; // ❌ error

// ---------- 2. INTERFACES ----------
interface Point { x: number; y: number; }

function distance(p1: Point, p2: Point): number {
  return Math.hypot(p2.x - p1.x, p2.y - p1.y);
}
console.log(distance({ x: 0, y: 0 }, { x: 3, y: 4 })); // 5

// ---------- 3. GENERICS ----------
function identity<T>(value: T): T { return value; }
console.log(identity<string>("hello"));
console.log(identity<number>(123));

// ---------- 4. ENUMS ----------
enum Direction { Up, Down, Left, Right }
console.log(Direction.Up);    // 0
console.log(Direction.Right); // 3

// ---------- 5. ACCESS MODIFIERS ----------
class BankAccount {
  private balance = 0;                 // hidden
  protected owner: string;             // subclass only
  constructor(owner: string) { this.owner = owner; }

  deposit(amount: number): void { this.balance += amount; }
  getBalance(): number { return this.balance; }
}

const acc = new BankAccount("Alice");
acc.deposit(100);
console.log(acc.getBalance()); // 100
// console.log(acc.balance);   // ❌ private

// ---------- 6. NULL SAFETY ----------
function greet(name: string | null): string {
  if (name === null) return "Hello, guest!";
  return `Hello, ${name}!`;
}
console.log(greet(null));
console.log(greet("Bob"));

export {};