// ============================================================
// 05.2 — Class decorators
// ============================================================

// ---------- Adding metadata ----------
function entity(tableName: string) {
  return function <T extends { new (...args: any[]): {} }>(ctor: T) {
    (ctor as any).tableName = tableName;
    return ctor;
  };
}

@entity("users")
class User {
  constructor(public name: string) {}
}
console.log((User as any).tableName); // "users"

// ---------- Modifying the constructor ----------
function withTimestamp<T extends { new (...args: any[]): {} }>(ctor: T) {
  return class extends ctor {
    createdAt = new Date();
  };
}

@withTimestamp
class Post {
  constructor(public title: string) {}
}
const post = new Post("Hello");
console.log(post.title, post.createdAt instanceof Date);

// ---------- Replacing the class entirely ----------
function singleton<T extends { new (...args: any[]): {} }>(ctor: T) {
  let instance: InstanceType<T>;
  return class extends ctor {
    constructor(...args: any[]) {
      super(...args);
      if (instance) return instance;
      instance = this as any;
    }
  } as T;
}

@singleton
class Database {
  connect() { return "connected"; }
}
const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // true

// ---------- Practical: simple DI container ----------
const registry = new Map<string, any>();

function injectable(name: string) {
  return function (ctor: Function) {
    registry.set(name, ctor);
    console.log(`Registered service: ${name}`);
  };
}

@injectable("logger")
class Logger {
  log(msg: string) { console.log(`[LOG] ${msg}`); }
}

const LoggerClass = registry.get("logger");
new LoggerClass().log("Hello from DI!");

export {};