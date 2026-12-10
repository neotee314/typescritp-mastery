

```typescript
// ============================================================
// 05.1 — Introduction to decorators
// ============================================================
// Decorators run ONCE when the class is defined, not per instance.

// ---------- A simple class decorator ----------
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
  console.log(`Sealed: ${constructor.name}`);
}

@sealed
class Greeter {
  greeting = "Hello";
  greet() { return this.greeting; }
}
console.log(new Greeter().greet());

// ---------- Decorator factory ----------
function tag(label: string) {
  return function (constructor: Function) {
    console.log(`[${label}] ${constructor.name}`);
  };
}

@tag("CONTROLLER")
class UserController {}

// ---------- Multiple decorators (applied bottom-up) ----------
function first(c: Function) { console.log("first"); }
function second(c: Function) { console.log("second"); }

@first
@second
class Multi {}
// Output: second, first

// ---------- Decorator evaluation order ----------
// 1. Expressions evaluated top-down
// 2. Called bottom-up

export {};