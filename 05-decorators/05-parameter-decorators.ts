// ============================================================
// 05.5 — Parameter decorators
// ============================================================
// Signature: (target, key, parameterIndex)

// ---------- Logging parameter values ----------
function logParam(target: any, key: string, index: number) {
  console.log(`Parameter ${index} of ${key} decorated`);
}

class Service {
  greet(@logParam name: string, @logParam age: number): string {
    return `Hello ${name}, age ${age}`;
  }
}
new Service().greet("Alice", 30);

// ---------- Validation via parameter metadata ----------
const requiredParams = new Map<string, number[]>();

function required(target: any, key: string, index: number) {
  const id = `${target.constructor.name}.${key}`;
  const list = requiredParams.get(id) ?? [];
  list.push(index);
  requiredParams.set(id, list);
}

class Form {
  submit(@required name: string, @required email: string, age?: number): void {
    console.log(`Submitting ${name}, ${email}, ${age}`);
  }
}
console.log(requiredParams.get("Form.submit")); // [0, 1]

// ---------- Simple runtime validator ----------
function validateArgs(instance: any, method: string, args: any[]) {
  const required = requiredParams.get(`${instance.constructor.name}.${method}`);
  if (!required) return;
  for (const idx of required) {
    if (args[idx] === undefined || args[idx] === null) {
      throw new Error(`Missing required parameter at index ${idx}`);
    }
  }
}

const form = new Form();
validateArgs(form, "submit", ["Alice", "a@b.com"]); // ✅
try {
  validateArgs(form, "submit", ["Alice"]);           // ❌
} catch (e) {
  console.log((e as Error).message);
}

export {};