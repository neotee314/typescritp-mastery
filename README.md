# TypeScript Mastery 🚀

> From Beginners to Professionals in Modern Web Development

A complete, hands-on TypeScript learning repository 

---

## 📚 Table of Contents

- [Repository Structure](#-repository-structure)
- [Prerequisites & Setup](#️-prerequisites--setup)
- [How to Use This Repo](#-how-to-use-this-repo)
- [Part One — Introduction to TypeScript](#-part-one--introduction-to-typescript)
  - [Chapter 1 — Comprehensive Introduction to TypeScript](#chapter-1--comprehensive-introduction-to-typescript)
  - [Chapter 2 — TypeScript Basics](#chapter-2--typescript-basics)
- [Part Two — Intermediate Concepts](#-part-two--intermediate-concepts)
  - [Chapter 3 — Advanced Types](#chapter-3--advanced-types)
  - [Chapter 4 — Managing Large Projects](#chapter-4--managing-large-projects)
  - [Chapter 5 — Decorators](#chapter-5--decorators)
- [Part Three — TypeScript with Frontend](#-part-three--typescript-with-frontend)
  - [Chapter 6 — TypeScript with React](#chapter-6--typescript-with-react)
  - [Chapter 7 — TypeScript with Angular](#chapter-7--typescript-with-angular)
- [Code Examples Index](#-code-examples-index)
- [Useful Commands](#-useful-commands)
- [Learning Path](#️-learning-path)
- [License](#-license)

---

## 📁 Repository Structure

```text
typescript-mastery/
├── README.md                  ← the ONLY README (this file)
├── .gitignore
├── package.json
├── tsconfig.json
├── 01-introduction/
│   ├── 01-what-is-typescript.ts
│   ├── 02-ts-vs-js.ts
│   ├── 03-advantages.ts
│   ├── 04-history.ts
│   └── 05-setup.md
├── 02-basics/
│   ├── 01-data-types.ts
│   ├── 02-variables.ts
│   ├── 03-functions.ts
│   ├── 04-objects.ts
│   ├── 05-interfaces.ts
│   ├── 06-classes.ts
│   └── 07-modules/
│       ├── math.ts
│       └── main.ts
├── 03-advanced-types/
│   ├── 01-literal-types.ts
│   ├── 02-union-types.ts
│   ├── 03-intersection-types.ts
│   ├── 04-conditional-types.ts
│   ├── 05-mapped-types.ts
│   └── 06-generics.ts
├── 04-large-projects/
│   ├── 01-organizing.md
│   ├── 02-tsconfig-example.json
│   ├── 03-modules-namespaces.ts
│   └── 04-dependencies.md
├── 05-decorators/
│   ├── 01-introduction.ts
│   ├── 02-class-decorators.ts
│   ├── 03-property-decorators.ts
│   ├── 04-method-decorators.ts
│   └── 05-parameter-decorators.ts
├── 06-react/
│   ├── 01-setup.md
│   ├── 02-components.tsx
│   ├── 03-state.tsx
│   ├── 04-context.tsx
│   ├── 05-hooks.tsx
│   └── 06-forms.tsx
└── 07-angular/
    ├── 01-setup.md
    ├── 02-components-services.ts
    ├── 03-routing-di.ts
    └── 04-forms.ts
```

---

## 🛠️ Prerequisites & Setup

### 1. Install Node.js

Install **Node.js v18+** from <https://nodejs.org>.

```bash
node -v
npm -v
```

### 2. Clone the repository

```bash
git clone https://github.com/<your-username>/typescript-mastery.git
cd typescript-mastery
```

### 3. Install dependencies

```bash
npm install
```

### 4. Type-check everything

```bash
npx tsc --noEmit
```

### 5. Run any example

```bash
npx ts-node 02-basics/01-data-types.ts
```

### 6. Recommended editor setup (VS Code)

- Built-in TypeScript support
- Settings:
  ```json
  {
    "typescript.tsdk": "node_modules/typescript/lib",
    "editor.formatOnSave": true
  }
  ```
- Install **ESLint** + **Prettier**

---

## 🧠 How to Use This Repo

1. Read the relevant chapter section in **this single `README.md`**.
2. Open the matching `.ts` / `.tsx` file in the chapter folder.
3. Run the file with `ts-node` and experiment.
4. Break things on purpose — TypeScript errors are the best teacher.
5. Use this README as a future reference and quick revision guide.

---

## 📦 `package.json` (reference)

```json
{
  "name": "typescript-mastery",
  "version": "1.0.0",
  "description": "Complete TypeScript learning repo with examples",
  "scripts": {
    "typecheck": "tsc --noEmit",
    "build": "tsc",
    "watch": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "ts-node": "^10.9.2",
    "@types/node": "^20.11.0"
  }
}
```

---

## 📄 `tsconfig.json` (root reference)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": ".",
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "jsx": "react-jsx",
    "moduleResolution": "node",
    "resolveJsonModule": true
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules", "dist"]
}
```

---

## 📄 `.gitignore` (reference)

```gitignore
node_modules/
dist/
*.js
!jest.config.js
.DS_Store
.env
coverage/
```

---

# 🟦 Part One — Introduction to TypeScript

---

## Chapter 1 — Comprehensive Introduction to TypeScript

### 1.1 What is TypeScript? Why was it created?

**TypeScript** is a **statically typed superset of JavaScript** developed by
Microsoft (Anders Hejlsberg, 2012). It compiles down to plain JavaScript and adds:

- **Static typing** — catch errors at compile time
- **Interfaces & generics** — better abstraction
- **Modern JS features** — downleveled to older targets
- **Superb tooling** — autocomplete, refactoring, navigation

**Why it was created:**
JavaScript was designed for small scripts. As applications grew to thousands of
lines, the lack of type safety made refactoring and collaboration painful.
TypeScript brings compile-time safety without giving up JavaScript's ecosystem.

### 1.2 Key Differences: TypeScript vs JavaScript

| Feature | JavaScript | TypeScript |
|---|---|---|
| Typing | Dynamic | Static (optional) |
| Compilation | Interpreted / JIT | Compiled to JS |
| Interfaces | ❌ | ✅ |
| Generics | ❌ | ✅ |
| Enums | ❌ | ✅ |
| Access modifiers | ❌ | ✅ (`public` / `private` / `protected`) |
| Tooling | Basic | Excellent (IntelliSense) |
| Error detection | Runtime | Compile time |

### 1.3 Advantages of TypeScript

- Early error detection
- Enhanced developer productivity (autocomplete, refactors)
- Scalability & maintainability for large teams
- 100% JavaScript compatibility (gradual adoption)
- First-class framework support (React, Angular, Vue, NestJS)
- Enterprise-grade tooling

### 1.4 History & Version Evolution

- **2012** — TypeScript 0.8 released
- **2014** — TypeScript 1.0
- **2016** — TypeScript 2.0 (non-null types, `never`, control-flow analysis)
- **2018** — TypeScript 3.0 (project references, tuple improvements)
- **2020** — TypeScript 4.0 (variadic tuples, labeled tuples)
- **2022** — TypeScript 4.9 (`satisfies` operator)
- **2023** — TypeScript 5.0 (standard decorators, const type params)

### 1.5 Environment Setup

See [`01-introduction/05-setup.md`](./01-introduction/05-setup.md).

### Code Examples

- [`01-introduction/01-what-is-typescript.ts`](./01-introduction/01-what-is-typescript.ts)
- [`01-introduction/02-ts-vs-js.ts`](./01-introduction/02-ts-vs-js.ts)
- [`01-introduction/03-advantages.ts`](./01-introduction/03-advantages.ts)
- [`01-introduction/04-history.ts`](./01-introduction/04-history.ts)

---

## Chapter 2 — TypeScript Basics

### 2.1 Basic Data Types

| Type | Example |
|---|---|
| `string` | `"hello"` |
| `number` | `42`, `3.14`, `0xff` |
| `boolean` | `true`, `false` |
| `array` | `number[]` / `Array<number>` |
| `tuple` | `[string, number]` |
| `enum` | `enum Color { Red, Green }` |
| `any` | opt out (avoid!) |
| `unknown` | safe `any` |
| `void` | function returns nothing |
| `never` | function never returns |
| `null` / `undefined` | explicit absence |

### 2.2 Variables: `let`, `const`, `var`

- `let` — block-scoped, reassignable
- `const` — block-scoped, **no reassignment** (object contents can still mutate)
- `var` — function-scoped, hoisted — **avoid in modern code**

```ts
let counter = 0;
counter = 1;

const PI = 3.14159;
const user = { name: "Alice" };
user.name = "Bob"; // allowed
// user = { name: "Eve" }; // error

function varDemo() {
  if (true) {
    var leaked = "I escape the block!";
  }
  console.log(leaked);
}
```

### 2.3 Functions

Optional parameters `?`, default values, arrow functions, rest parameters,
function overloads, `this` typing.

```ts
function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}!` : `Hello, ${name}!`;
}

function createUser(name: string, role: string = "user") {
  return { name, role };
}

const multiply = (a: number, b: number): number => a * b;

function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
function format(value: string | number | boolean): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return value ? "YES" : "NO";
}
```

### 2.4 Objects & Custom Object Types

Object literals, `type` aliases, nested shapes, index signatures,
`readonly` properties, destructuring, spread.

```ts
type Book = {
  title: string;
  author: string;
  year?: number;
  readonly isbn: string;
};

const book: Book = { title: "1984", author: "Orwell", isbn: "123" };

type Dictionary = { [key: string]: number };
const scores: Dictionary = { alice: 90, bob: 85 };
```

### 2.5 Interfaces

Optional `?`, read-only `readonly`, extension via `extends`,
multiple inheritance, function-type interfaces, declaration merging.

```ts
interface User {
  id: number;
  name: string;
}

interface Profile {
  username: string;
  bio?: string;
}

interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
}

interface Animal { name: string; }
interface Dog extends Animal {
  breed: string;
  bark(): void;
}
```

### 2.6 Classes

Constructors, inheritance, `public` / `private` / `protected`,
parameter properties, `readonly`, getters/setters, abstract classes, `implements`.

```ts
class Person {
  constructor(public name: string, public age: number) {}
  greet(): string { return `Hi, I'm ${this.name}`; }
}

class BankAccount {
  private balance: number = 0;
  protected owner: string;
  public readonly accountId: string;

  constructor(owner: string, accountId: string) {
    this.owner = owner;
    this.accountId = accountId;
  }

  deposit(amount: number): void { this.balance += amount; }
  getBalance(): number { return this.balance; }
}

abstract class Shape {
  abstract area(): number;
  describe(): string { return `Area = ${this.area()}`; }
}
```

### 2.7 Modules

`export` / `import`, default vs named exports, namespace imports, dynamic imports.

```ts
// math.ts
export function add(a: number, b: number): number { return a + b; }
export const PI = Math.PI;
export default function square(n: number): number { return n * n; }

// main.ts
import square, { add, PI } from "./math";
import * as MathUtils from "./math";

console.log(add(2, 3), PI, square(6), MathUtils.add(10, 20));
```

### Code Examples

- [`02-basics/01-data-types.ts`](./02-basics/01-data-types.ts)
- [`02-basics/02-variables.ts`](./02-basics/02-variables.ts)
- [`02-basics/03-functions.ts`](./02-basics/03-functions.ts)
- [`02-basics/04-objects.ts`](./02-basics/04-objects.ts)
- [`02-basics/05-interfaces.ts`](./02-basics/05-interfaces.ts)
- [`02-basics/06-classes.ts`](./02-basics/06-classes.ts)
- [`02-basics/07-modules/`](./02-basics/07-modules/)

---

# 🟨 Part Two — Intermediate Concepts

---

## Chapter 3 — Advanced Types

### 3.1 Literal Types

Specific values as types: `"small" | "large"`, `42`, `true`.
Perfect for flags, options, and discriminated unions.

```ts
type Size = "small" | "medium" | "large";
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":    return Math.PI * shape.radius ** 2;
    case "square":    return shape.side ** 2;
    case "rectangle": return shape.width * shape.height;
  }
}
```

### 3.2 Union Types

`A | B` — value can be **one of** several types.
Combine with narrowing (`typeof`, `in`, discriminated unions).

```ts
function formatId(id: string | number): string {
  return typeof id === "number" ? `#${id}` : id.toUpperCase();
}

type Result<T> =
  | { status: "ok"; value: T }
  | { status: "error"; error: string };
```

### 3.3 Intersection Types

`A & B` — value must satisfy **all** types simultaneously.
Great for mixins and composing shapes.

```ts
type Employee = { id: number; department: string };
type Contact  = { email: string; phone: string };
type EmployeeContact = Employee & Contact;

const ec: EmployeeContact = {
  id: 1,
  department: "Engineering",
  email: "a@b.com",
  phone: "555-1234",
};
```

### 3.4 Conditional Types

`T extends U ? X : Y` — type-level if/else.
Used heavily in utility types (`Exclude`, `Extract`, `ReturnType`).

```ts
type IsString<T> = T extends string ? true : false;
type ElementType<T> = T extends (infer U)[] ? U : never;
type ReturnOf<T> = T extends (...args: any[]) => infer R ? R : never;

type OnlyStrings = Extract<"a" | "b" | 1 | 2, string>; // "a" | "b"
type NoStrings  = Exclude<"a" | "b" | 1 | 2, string>;  // 1 | 2
```

### 3.5 Mapped Types

`{ [K in keyof T]: ... }` — transform every property of a type.
Powers `Partial`, `Readonly`, `Record`, and `Required`.

```ts
type ReadonlyAll<T> = { readonly [K in keyof T]: T[K] };
type PartialAll<T>  = { [K in keyof T]?: T[K] };
type Nullable<T>    = { [K in keyof T]: T[K] | null };

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
```

### 3.6 Generics

`<T>` — write reusable, type-safe code that works for many types.
Combine with constraints (`extends`), defaults, and `keyof`.

```ts
function identity<T>(value: T): T { return value; }

function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

class Stack<T> {
  private items: T[] = [];
  push(item: T): void { this.items.push(item); }
  pop(): T | undefined { return this.items.pop(); }
}
```

### Code Examples

- [`03-advanced-types/01-literal-types.ts`](./03-advanced-types/01-literal-types.ts)
- [`03-advanced-types/02-union-types.ts`](./03-advanced-types/02-union-types.ts)
- [`03-advanced-types/03-intersection-types.ts`](./03-advanced-types/03-intersection-types.ts)
- [`03-advanced-types/04-conditional-types.ts`](./03-advanced-types/04-conditional-types.ts)
- [`03-advanced-types/05-mapped-types.ts`](./03-advanced-types/05-mapped-types.ts)
- [`03-advanced-types/06-generics.ts`](./03-advanced-types/06-generics.ts)

---

## Chapter 4 — Managing Large Projects

### 4.1 Organizing Files & Folders

A common scalable layout:

```text
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types.ts
│   │   └── index.ts
│   └── users/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── types/
├── config/
│   └── env.ts
├── app.ts
└── main.ts
```

Guidelines:

- Group by **feature**, not by file type.
- Keep shared code in `shared/`.
- Co-locate tests with source (`foo.spec.ts` next to `foo.ts`).
- Use **barrel exports** (`index.ts`) to simplify imports.
- Use **path aliases** in `tsconfig.json`.

```json
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@features/*": ["features/*"],
      "@shared/*": ["shared/*"]
    }
  }
}
```

Common pitfalls:

- Circular imports (use `madge` to detect)
- Deep relative paths (`../../../`)
- Mixing UI and business logic
- Large barrel files that hurt tree-shaking

Tools:

- **`madge`** — detect circular dependencies
- **`eslint-plugin-import`** — enforce import boundaries
- **`tsconfig-paths`** — resolve path aliases at runtime

### 4.2 `tsconfig.json` Deep Dive

See [`04-large-projects/02-tsconfig-example.json`](./04-large-projects/02-tsconfig-example.json).

Key options:

| Option | Purpose |
|---|---|
| `strict` | Enable all strict checks |
| `target` | JS output version (`ES2020`) |
| `module` | Module system (`commonjs`, `esnext`) |
| `moduleResolution` | `node`, `bundler` |
| `outDir` | Output folder |
| `rootDir` | Source root |
| `paths` | Path aliases (`@app/*`) |
| `esModuleInterop` | Better CJS/ESM interop |
| `skipLibCheck` | Skip `.d.ts` checks (faster) |
| `noUnusedLocals` | Error on unused vars |
| `noImplicitReturns` | Error on missing return |
| `declaration` | Emit `.d.ts` files |
| `sourceMap` | Emit source maps |

Example:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020", "DOM"],
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "declaration": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "baseUrl": "./src",
    "paths": {
      "@features/*": ["features/*"],
      "@shared/*": ["shared/*"]
    },
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "jsx": "react-jsx"
  },
  "include": ["src/**/*.ts", "src/**/*.tsx"],
  "exclude": ["node_modules", "dist", "**/*.spec.ts"]
}
```

### 4.3 Modules vs Namespaces

- **Modules** (ES modules) — standard, recommended.
- **Namespaces** — legacy, only for global scripts.

```ts
// Recommended: ES module
// math.ts
export function add(a: number, b: number) { return a + b; }

// app.ts
import { add } from "./math";

// Legacy: namespace
namespace Geometry {
  export interface Point { x: number; y: number; }

  export function distance(a: Point, b: Point): number {
    return Math.hypot(b.x - a.x, b.y - a.y);
  }
}
```

| Aspect | Module | Namespace |
|---|---|---|
| Scope | File-local | Global (unless nested) |
| Syntax | `import` / `export` | `namespace` keyword |
| Tree-shaking | ✅ yes | ❌ no |
| Recommended | ✅ always | only for legacy code |

### 4.4 Managing Dependencies Using npm or Yarn

```bash
npm init -y
npm install --save-dev typescript ts-node @types/node

# production dependency
npm install express
npm install --save-dev @types/express

# exact version
npm install --save-exact react
```

`package.json` scripts:

```json
{
  "scripts": {
    "build": "tsc",
    "dev": "ts-node src/index.ts",
    "typecheck": "tsc --noEmit",
    "test": "jest"
  }
}
```

Lock files:

- `package-lock.json` (npm) or `yarn.lock` — commit these.
- Guarantees the same dependency tree across machines.

`dependencies` vs `devDependencies`:

- `dependencies` — needed at runtime (`express`, `react`)
- `devDependencies` — needed at build/test time (`typescript`, `jest`)

Monorepos:

- **npm workspaces** — built into npm 7+
- **pnpm workspaces** — fast, disk-efficient
- **Turborepo** — high-performance build system

Best practices:

1. Pin major versions (`^` or `~` carefully).
2. Run `npm audit` regularly.
3. Don't commit `node_modules/`.
4. Use `npm ci` in CI for deterministic installs.
5. Keep `@types/*` in `devDependencies`.

### Code Examples

- [`04-large-projects/01-organizing.md`](./04-large-projects/01-organizing.md)
- [`04-large-projects/02-tsconfig-example.json`](./04-large-projects/02-tsconfig-example.json)
- [`04-large-projects/03-modules-namespaces.ts`](./04-large-projects/03-modules-namespaces.ts)
- [`04-large-projects/04-dependencies.md`](./04-large-projects/04-dependencies.md)

---

## Chapter 5 — Decorators

Decorators are a **meta-programming** feature: functions that modify
classes, methods, properties, or parameters at definition time.

> Enable in `tsconfig.json`:
> ```json
> "experimentalDecorators": true,
> "emitDecoratorMetadata": true
> ```

### Types of Decorators

| Type | Applied to | Signature |
|---|---|---|
| Class | class | `(target: Function) => void` |
| Property | property | `(target, key) => void` |
| Method | method | `(target, key, descriptor) => void` |
| Parameter | param | `(target, key, index) => void` |

### Decorator Factories

A function returning a decorator — lets you pass arguments:

```ts
function log(prefix: string) {
  return (target: any) => console.log(prefix, target.name);
}

@log("CONTROLLER")
class UserController {}
```

### Class Decorators

```ts
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class Greeter {
  greeting = "Hello";
  greet() { return this.greeting; }
}
```

### Property Decorators

```ts
function observable(target: any, key: string) {
  let value = target[key];
  Object.defineProperty(target, key, {
    get() { console.log(`Getting ${key}: ${value}`); return value; },
    set(v) { console.log(`Setting ${key}: ${v}`); value = v; }
  });
}

class Model {
  @observable
  name = "Alice";
}
```

### Method Decorators

```ts
function logMethod(target: any, key: string, descriptor: PropertyDescriptor) {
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
  @logMethod
  add(a: number, b: number): number { return a + b; }
}
```

### Parameter Decorators

```ts
function required(target: any, key: string, index: number) {
  console.log(`Parameter ${index} of ${key} is required`);
}

class Form {
  submit(@required name: string, @required email: string): void {
    console.log(name, email);
  }
}
```

### Evaluation Order

- Expressions evaluated **top-down**
- Decorators called **bottom-up**

```ts
function first(c: Function) { console.log("first"); }
function second(c: Function) { console.log("second"); }

@first
@second
class Multi {}
// Output: second, first
```

### Use Cases

- Angular `@Component`, `@Injectable`, `@Input`
- NestJS `@Controller`, `@Get`, `@Post`
- Validation (`class-validator`)
- Logging, caching, dependency injection, access control

### Code Examples

- [`05-decorators/01-introduction.ts`](./05-decorators/01-introduction.ts)
- [`05-decorators/02-class-decorators.ts`](./05-decorators/02-class-decorators.ts)
- [`05-decorators/03-property-decorators.ts`](./05-decorators/03-property-decorators.ts)
- [`05-decorators/04-method-decorators.ts`](./05-decorators/04-method-decorators.ts)
- [`05-decorators/05-parameter-decorators.ts`](./05-decorators/05-parameter-decorators.ts)

---

# 🟩 Part Three — TypeScript with Frontend

---

## Chapter 6 — TypeScript with React

### 6.1 Setting Up a React Project with TypeScript

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

Key files:

- `tsconfig.json` — `jsx: "react-jsx"`, `strict: true`
- `vite.config.ts` — build config
- `eslint.config.js` — linting

ESLint + Prettier:

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D prettier eslint-config-prettier
```

Example `.eslintrc.cjs`:

```js
module.exports = {
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ]
};
```

Useful scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx",
    "preview": "vite preview"
  }
}
```

### 6.2 Defining Components with TypeScript

- **Function components** — plain `(props: Props) => JSX` or `React.FC<Props>`
- **Typing props** — interfaces for component props
- **Typing events** — `React.ChangeEvent<HTMLInputElement>`, `React.FormEvent`
- **Typing refs** — `useRef<HTMLInputElement>(null)`
- **Typing context** — `createContext<ContextType | undefined>(undefined)`
- **Generic components** — `<T,>({ items }: ListProps<T>) => ...`

```tsx
interface GreetingProps {
  name: string;
  age?: number;
  onGreet?: (name: string) => void;
}

function Greeting({ name, age, onGreet }: GreetingProps) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age !== undefined && <p>Age: {age}</p>}
      <button onClick={() => onGreet?.(name)}>Greet</button>
    </div>
  );
}

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children
}) => (
  <div className="card">
    <h2>{title}</h2>
    {children}
  </div>
);
```

Typed events:

```tsx
function SearchBox() {
  const [query, setQuery] = React.useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Search:", query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={query} onChange={handleChange} />
      <button type="submit">Go</button>
    </form>
  );
}
```

Typed refs:

```tsx
function FocusInput() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const focus = () => inputRef.current?.focus();
  return (
    <div>
      <input ref={inputRef} />
      <button onClick={focus}>Focus</button>
    </div>
  );
}
```

Generic list component:

```tsx
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return <ul>{items.map(renderItem)}</ul>;
}
```

### 6.3 Managing State Using `useState` and `useReducer`

- `useState<T>(initial)` — explicitly type when inference is wrong
- `useReducer<Reducer<State, Action>>(reducer, initialState)`
- Discriminated unions for actions

```tsx
type Status = "idle" | "loading" | "success" | "error";

function AsyncButton() {
  const [status, setStatus] = useState<Status>("idle");

  const run = async () => {
    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 500));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <button onClick={run} disabled={status === "loading"}>
      {status === "loading" ? "Loading..." : "Run"}
    </button>
  );
}
```

Reducer with discriminated actions:

```tsx
interface State { count: number; }

type Action =
  | { type: "increment"; by: number }
  | { type: "decrement"; by: number }
  | { type: "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment": return { count: state.count + action.by };
    case "decrement": return { count: state.count - action.by };
    case "reset":     return { count: 0 };
  }
}

function ReducerCounter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment", by: 1 })}>+1</button>
      <button onClick={() => dispatch({ type: "decrement", by: 1 })}>-1</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
```

### 6.4 Using Context with TypeScript

- `createContext<T>(defaultValue)`
- Custom hooks for safe consumption
- Provider composition

```tsx
interface ThemeContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
```

### 6.5 Working with Hooks Like `useEffect` and `useCallback`

- `useEffect(() => { ... }, [])` — effects with cleanup
- `useCallback` — memoized callbacks with typed params
- `useMemo` — memoized values

```tsx
interface User { id: number; name: string; }

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data: User[] = await res.json();
        if (!cancelled) setUsers(data);
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

`useCallback`:

```tsx
interface Item { id: number; label: string; }

function ItemPicker({ onPick }: { onPick: (item: Item) => void }) {
  const [items] = useState<Item[]>([
    { id: 1, label: "One" },
    { id: 2, label: "Two" }
  ]);

  const handlePick = useCallback(
    (item: Item) => { onPick(item); },
    [onPick]
  );

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <button onClick={() => handlePick(item)}>{item.label}</button>
        </li>
      ))}
    </ul>
  );
}
```

### 6.6 Managing Forms and Validation

- Controlled inputs with typed state
- Validation with typed error maps
- React Hook Form + Zod (recommended for production)

```tsx
interface FormData {
  name: string;
  email: string;
  age: number | "";
}

interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Invalid email";
  if (data.age === "" || data.age < 18)
    errors.age = "Must be 18 or older";
  return errors;
}

function RegistrationForm() {
  const [data, setData] = useState<FormData>({ name: "", email: "", age: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        field === "age"
          ? e.target.value === "" ? "" : Number(e.target.value)
          : e.target.value;
      setData((prev) => ({ ...prev, [field]: value }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input value={data.name} onChange={handleChange("name")} />
      {errors.name && <span>{errors.name}</span>}

      <input value={data.email} onChange={handleChange("email")} />
      {errors.email && <span>{errors.email}</span>}

      <input type="number" value={data.age} onChange={handleChange("age")} />
      {errors.age && <span>{errors.age}</span>}

      <button type="submit">Register</button>
      {submitted && <p>Registered successfully!</p>}
    </form>
  );
}
```

### Code Examples

- [`06-react/01-setup.md`](./06-react/01-setup.md)
- [`06-react/02-components.tsx`](./06-react/02-components.tsx)
- [`06-react/03-state.tsx`](./06-react/03-state.tsx)
- [`06-react/04-context.tsx`](./06-react/04-context.tsx)
- [`06-react/05-hooks.tsx`](./06-react/05-hooks.tsx)
- [`06-react/06-forms.tsx`](./06-react/06-forms.tsx)

---

## Chapter 7 — TypeScript with Angular

Angular is **written in TypeScript** and relies heavily on decorators.
Understanding TypeScript deeply is essential to mastering Angular.

### 7.1 Setting Up an Angular Project with TypeScript

```bash
npm install -g @angular/cli
ng new my-app --strict --routing --style=scss
cd my-app
ng serve
```

- `--strict` enables the strictest TypeScript settings
- `experimentalDecorators` is enabled automatically
- Angular compiles `.ts` files via `@angular/compiler-cli`

Project structure:

```text
src/
├── app/
│   ├── app.component.ts
│   ├── app.module.ts
│   ├── app-routing.module.ts
│   ├── components/
│   └── services/
├── main.ts
└── styles.scss
```

Key files:

- `angular.json` — build configuration
- `tsconfig.json` — TypeScript compiler options
- `src/main.ts` — bootstrap entry

Running & building:

```bash
ng serve        # dev server with HMR
ng build        # production build
ng test         # unit tests
ng lint         # lint
```

Debugging:

- Use VS Code's built-in Chrome/Edge debugger
- Source maps are emitted by default in dev mode
- `debugger;` statements in `.ts` files map back correctly

### 7.2 Defining Components and Services

- **Components** — `@Component({ selector, template, styles })`
- **Services** — `@Injectable({ providedIn: "root" })`
- **Inputs/Outputs** — `@Input()`, `@Output() new EventEmitter<T>()`
- **Dependency Injection** — constructor injection with type-based tokens
- **Lifecycle hooks** — `OnInit`, `OnDestroy`, `OnChanges`, etc.

Service example:

```ts
import { Injectable } from "@angular/core";

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({ providedIn: "root" })
export class UserService {
  private users: User[] = [];

  getUsers(): User[] {
    return this.users;
  }

  addUser(user: User): void {
    this.users.push(user);
  }
}
```

Component example:

```ts
import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
  selector: "app-user-list",
  template: `
    <ul>
      <li *ngFor="let u of users">{{ u.name }} ({{ u.email }})</li>
    </ul>
  `
})
export class UserListComponent {
  users: User[] = [];

  constructor(private userService: UserService) {
    this.users = this.userService.getUsers();
  }
}
```

Input / Output:

```ts
@Component({
  selector: "app-user-form",
  template: `
    <form (ngSubmit)="submit()">
      <input [(ngModel)]="name" name="name" placeholder="Name" required />
      <input [(ngModel)]="email" name="email" placeholder="Email" required />
      <button type="submit">Add</button>
    </form>
  `
})
export class UserFormComponent {
  @Input() name = "";
  @Input() email = "";
  @Output() created = new EventEmitter<User>();

  private nextId = 1;

  submit(): void {
    if (!this.name || !this.email) return;
    this.created.emit({ id: this.nextId++, name: this.name, email: this.email });
    this.name = "";
    this.email = "";
  }
}
```

### 7.3 Using Routing and Dependency Injection

- `RouterModule.forRoot(routes)` for the root config
- `RouterOutlet`, `routerLink`, `Router.navigate()`
- Lazy loading with `loadChildren`
- Route guards: `CanActivate`, `CanDeactivate`
- **Hierarchical injectors** — module → component → element
- `@Injectable({ providedIn: 'root' })` — tree-shakable services

Routes:

```ts
import { Routes, RouterModule } from "@angular/router";

export const routes: Routes = [
  { path: "", redirectTo: "/home", pathMatch: "full" },
  { path: "home", component: HomeComponent },
  { path: "users/:id", component: UserDetailComponent },
  {
    path: "admin",
    loadChildren: () => import("./admin/admin.module").then((m) => m.AdminModule),
    canActivate: [AuthGuard]
  },
  { path: "**", component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
```

Auth service + guard:

```ts
@Injectable({ providedIn: "root" })
export class AuthService {
  private token: string | null = null;

  login(token: string): void { this.token = token; }
  logout(): void { this.token = null; }
  isAuthenticated(): boolean { return this.token !== null; }
}

@Injectable({ providedIn: "root" })
export class AuthGuard {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.isAuthenticated()) return true;
    this.router.navigate(["/login"]);
    return false;
  }
}
```

Component using DI and navigation:

```ts
@Component({
  selector: "app-login",
  template: `<button (click)="doLogin()">Login</button>`
})
export class LoginComponent {
  constructor(private auth: AuthService, private router: Router) {}

  doLogin(): void {
    this.auth.login("fake-jwt");
    this.router.navigate(["/home"]);
  }
}
```

### 7.4 Managing Forms and Validation

Two flavors:

| Type | Module | Use case |
|---|---|---|
| **Template-driven** | `FormsModule` | Simple forms, prototyping |
| **Reactive** | `ReactiveFormsModule` | Complex forms, dynamic validation |

Template-driven form:

```ts
@Component({
  selector: "app-template-form",
  template: `
    <form #f="ngForm" (ngSubmit)="submit(f)">
      <input name="name" ngModel required placeholder="Name" />
      <input name="email" ngModel required email placeholder="Email" />
      <button type="submit" [disabled]="f.invalid">Submit</button>
    </form>
  `
})
export class TemplateFormComponent {
  submit(form: any): void {
    if (form.valid) console.log("Template form data:", form.value);
  }
}
```

Reactive form:

```ts
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-reactive-form",
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <input formControlName="name" placeholder="Name" />
      <input formControlName="email" placeholder="Email" />
      <input formControlName="age" type="number" placeholder="Age" />
      <button type="submit" [disabled]="form.invalid">Submit</button>
    </form>
  `
})
export class ReactiveFormComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      age: [null, [Validators.required, Validators.min(18)]]
    });
  }

  submit(): void {
    if (this.form.valid) console.log("Reactive form data:", this.form.value);
  }
}
```

Custom validator:

```ts
import { AbstractControl, ValidationErrors } from "@angular/forms";

export function noSpaces(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  return value && value.includes(" ") ? { noSpaces: true } : null;
}
```

Typed reactive form (Angular 14+):

```ts
interface RegistrationForm {
  username: string;
  email: string;
}

@Component({
  selector: "app-typed-form",
  template: `<form [formGroup]="form"></form>`
})
export class TypedFormComponent {
  form = this.fb.group<RegistrationForm>({
    username: "",
    email: ""
  });

  constructor(private fb: FormBuilder) {}
}
```

### Code Examples

- [`07-angular/01-setup.md`](./07-angular/01-setup.md)
- [`07-angular/02-components-services.ts`](./07-angular/02-components-services.ts)
- [`07-angular/03-routing-di.ts`](./07-angular/03-routing-di.ts)
- [`07-angular/04-forms.ts`](./07-angular/04-forms.ts)

---

## 📚 Code Examples Index

### Part One

- [`01-introduction/01-what-is-typescript.ts`](./01-introduction/01-what-is-typescript.ts)
- [`01-introduction/02-ts-vs-js.ts`](./01-introduction/02-ts-vs-js.ts)
- [`01-introduction/03-advantages.ts`](./01-introduction/03-advantages.ts)
- [`01-introduction/04-history.ts`](./01-introduction/04-history.ts)
- [`01-introduction/05-setup.md`](./01-introduction/05-setup.md)
- [`02-basics/01-data-types.ts`](./02-basics/01-data-types.ts)
- [`02-basics/02-variables.ts`](./02-basics/02-variables.ts)
- [`02-basics/03-functions.ts`](./02-basics/03-functions.ts)
- [`02-basics/04-objects.ts`](./02-basics/04-objects.ts)
- [`02-basics/05-interfaces.ts`](./02-basics/05-interfaces.ts)
- [`02-basics/06-classes.ts`](./02-basics/06-classes.ts)
- [`02-basics/07-modules/math.ts`](./02-basics/07-modules/math.ts)
- [`02-basics/07-modules/main.ts`](./02-basics/07-modules/main.ts)

### Part Two

- [`03-advanced-types/01-literal-types.ts`](./03-advanced-types/01-literal-types.ts)
- [`03-advanced-types/02-union-types.ts`](./03-advanced-types/02-union-types.ts)
- [`03-advanced-types/03-intersection-types.ts`](./03-advanced-types/03-intersection-types.ts)
- [`03-advanced-types/04-conditional-types.ts`](./03-advanced-types/04-conditional-types.ts)
- [`03-advanced-types/05-mapped-types.ts`](./03-advanced-types/05-mapped-types.ts)
- [`03-advanced-types/06-generics.ts`](./03-advanced-types/06-generics.ts)
- [`04-large-projects/01-organizing.md`](./04-large-projects/01-organizing.md)
- [`04-large-projects/02-tsconfig-example.json`](./04-large-projects/02-tsconfig-example.json)
- [`04-large-projects/03-modules-namespaces.ts`](./04-large-projects/03-modules-namespaces.ts)
- [`04-large-projects/04-dependencies.md`](./04-large-projects/04-dependencies.md)
- [`05-decorators/01-introduction.ts`](./05-decorators/01-introduction.ts)
- [`05-decorators/02-class-decorators.ts`](./05-decorators/02-class-decorators.ts)
- [`05-decorators/03-property-decorators.ts`](./05-decorators/03-property-decorators.ts)
- [`05-decorators/04-method-decorators.ts`](./05-decorators/04-method-decorators.ts)
- [`05-decorators/05-parameter-decorators.ts`](./05-decorators/05-parameter-decorators.ts)

### Part Three

- [`06-react/01-setup.md`](./06-react/01-setup.md)
- [`06-react/02-components.tsx`](./06-react/02-components.tsx)
- [`06-react/03-state.tsx`](./06-react/03-state.tsx)
- [`06-react/04-context.tsx`](./06-react/04-context.tsx)
- [`06-react/05-hooks.tsx`](./06-react/05-hooks.tsx)
- [`06-react/06-forms.tsx`](./06-react/06-forms.tsx)
- [`07-angular/01-setup.md`](./07-angular/01-setup.md)
- [`07-angular/02-components-services.ts`](./07-angular/02-components-services.ts)
- [`07-angular/03-routing-di.ts`](./07-angular/03-routing-di.ts)
- [`07-angular/04-forms.ts`](./07-angular/04-forms.ts)

---

## ⚙️ Useful Commands

| Command | Description |
|---|---|
| `npx tsc` | Compile all `.ts` files per `tsconfig.json` |
| `npx tsc --noEmit` | Type-check only (no output) |
| `npx tsc --watch` | Recompile on save |
| `npx ts-node <file.ts>` | Run a TypeScript file directly |
| `npm run typecheck` | Run type checking |
| `npm run build` | Compile project |
| `npm run watch` | Watch mode |

---

## 🗺️ Learning Path

```text
01-introduction
      ↓
02-basics
      ↓
03-advanced-types
      ↓
04-large-projects
      ↓
05-decorators
      ↓
06-react  /  07-angular
```

Start at **Part One** and move sequentially.
Each chapter builds on the previous one, but every code example is self-contained
and heavily commented.

---
