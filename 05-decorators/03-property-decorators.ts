// ============================================================
// 05.3 — Property decorators
// ============================================================

// ---------- Logging property access ----------
function observable(target: any, key: string) {
  let value = target[key];
  Object.defineProperty(target, key, {
    get() { console.log(`Getting ${key}: ${value}`); return value; },
    set(v) { console.log(`Setting ${key}: ${v}`); value = v; },
  });
}

class Model {
  @observable
  name = "Alice";
}
const m = new Model();
console.log(m.name); // triggers getter
m.name = "Bob";      // triggers setter

// ---------- Validation ----------
const validators = new Map<string, (v: any) => boolean>();

function minLength(length: number) {
  return function (target: any, key: string) {
    validators.set(`${target.constructor.name}.${key}`, (v: string) => v.length >= length);
  };
}

class Form {
  @minLength(3)
  username = "ab";
}

const rule = validators.get("Form.username");
console.log("Valid?", rule?.("abc")); // true
console.log("Valid?", rule?.("ab"));  // false

// ---------- Adding metadata ----------
const meta = new Map<string, any>();
function column(name: string) {
  return function (target: any, key: string) {
    meta.set(`${target.constructor.name}.${key}`, { column: name });
  };
}

class Product {
  @column("product_name")
  name: string = "";
}
console.log(meta.get("Product.name"));

// ---------- Computed property via decorator ----------
function computed(target: any, key: string) {
  Object.defineProperty(target, key, {
    get() { return `computed_${key}`; },
  });
}

class Widget {
  @computed
  get label(): string { return ""; }
}
console.log(new Widget().label);

export {};