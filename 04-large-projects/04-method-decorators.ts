// ============================================================
// 05.4 — Method decorators
// ============================================================

// ---------- Logging method calls ----------
function log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${key} with`, args);
    const result = original.apply(this, args);
    console.log(`${key} returned`, result);
    return result;
  };
  return descriptor;
}

class Calculator {
  @log
  add(a: number, b: number): number { return a + b; }
}
new Calculator().add(2, 3);

// ---------- Modifying behavior (caching) ----------
function memoize(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  const cache = new Map<string, any>();
  descriptor.value = function (...args: any[]) {
    const cacheKey = JSON.stringify(args);
    if (cache.has(cacheKey)) {
      console.log(`Cache hit for ${key}(${cacheKey})`);
      return cache.get(cacheKey);
    }
    const result = original.apply(this, args);
    cache.set(cacheKey, result);
    return result;
  };
  return descriptor;
}

class Fib {
  @memoize
  slow(n: number): number {
    return n <= 1 ? n : this.slow(n - 1) + this.slow(n - 2);
  }
}
console.log(new Fib().slow(10));

// ---------- Access control ----------
function adminOnly(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (this: any, ...args: any[]) {
    if (!this.isAdmin) throw new Error(`Access denied: ${key}`);
    return original.apply(this, args);
  };
  return descriptor;
}

class AdminPanel {
  isAdmin = false;

  @adminOnly
  deleteUser(id: number) { return `Deleted ${id}`; }
}

const panel = new AdminPanel();
try { panel.deleteUser(1); } catch (e) { console.log((e as Error).message); }
panel.isAdmin = true;
console.log(panel.deleteUser(1));

// ---------- Timing ----------
function timed(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    const start = performance.now();
    const result = original.apply(this, args);
    console.log(`${key} took ${(performance.now() - start).toFixed(2)}ms`);
    return result;
  };
  return descriptor;
}

class Heavy {
  @timed
  compute(): number {
    let sum = 0;
    for (let i = 0; i < 1e6; i++) sum += i;
    return sum;
  }
}
new Heavy().compute();

export {};