// ============================================================
// 02.1 — Basic data types
// ============================================================

// ---------- STRINGS ----------
let firstName: string = "Alice";
let greeting: string = `Hello, ${firstName}!`; // template literal
console.log(greeting);

// ---------- NUMBERS ----------
let age: number = 30;
let price: number = 19.99;
let hex: number = 0xff;       // 255
let binary: number = 0b1010;  // 10
let big: bigint = 9007199254740991n; // bigint for huge ints
console.log(age, price, hex, binary, big);

// ---------- BOOLEANS ----------
let isActive: boolean = true;
let hasAccess: boolean = false;
console.log(isActive && !hasAccess);

// ---------- ARRAYS ----------
let nums: number[] = [1, 2, 3];
let strs: Array<string> = ["a", "b"];     // generic form
let mixed: (number | string)[] = [1, "two", 3];
nums.push(4);
console.log(nums, strs, mixed);

// ---------- TUPLES ---------- fixed-length, typed positions
let person: [string, number] = ["Alice", 30];
console.log(person[0].toUpperCase(), person[1]);
// person[0] = 42; // ❌ error

// Named tuple elements (TS 4.0+)
let point: [x: number, y: number] = [10, 20];
console.log(point);

// ---------- ENUMS ----------
enum Color { Red, Green, Blue }              // numeric, starts at 0
enum Status { Active = "ACTIVE", Inactive = "INACTIVE" } // string enum
console.log(Color.Red);        // 0
console.log(Status.Active);    // "ACTIVE"

// ---------- ANY vs UNKNOWN ----------
let loose: any = 42;
loose = "anything";            // ⚠️ no checks — avoid `any`
loose.foo.bar;                 // ⚠️ runtime risk

let safe: unknown = 42;
// safe.toFixed(2);            // ❌ must narrow first
if (typeof safe === "number") console.log(safe.toFixed(2));

// ---------- VOID ----------
function logMessage(msg: string): void {
  console.log(msg);
}
logMessage("void returns nothing");

// ---------- NULL & UNDEFINED ----------
let maybeName: string | null = null;
let notSet: string | undefined = undefined;
console.log(maybeName, notSet);

export {};