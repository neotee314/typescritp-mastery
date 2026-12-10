// ============================================================
// 02.6 — Classes: inheritance & access modifiers
// ============================================================

// ---------- Basic class ----------
class Person {
  // Parameter properties: declare + assign in one line
  constructor(
    public name: string,
    public age: number,
  ) {}

  greet(): string {
    return `Hi, I'm ${this.name}`;
  }
}

const alice = new Person("Alice", 30);
console.log(alice.greet());

// ---------- Access modifiers ----------
class BankAccount {
  private balance: number = 0;      // only inside this class
  protected owner: string;          // this class + subclasses
  public readonly accountId: string; // anyone, never reassigned

  constructor(owner: string, accountId: string) {
    this.owner = owner;
    this.accountId = accountId;
  }

  deposit(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount("Alice", "ACC-001");
acc.deposit(100);
console.log(acc.getBalance()); // 100
// acc.balance;  // ❌ private
// acc.owner;    // ❌ protected

// ---------- Inheritance ----------
class SavingsAccount extends BankAccount {
  private interestRate: number;

  constructor(owner: string, accountId: string, rate: number) {
    super(owner, accountId);
    this.interestRate = rate;
  }

  addInterest(): void {
    // can access `owner` because it's protected
    const interest = this.getBalance() * this.interestRate;
    this.deposit(interest);
    console.log(`Interest added for ${this.owner}`);
  }
}

const savings = new SavingsAccount("Bob", "ACC-002", 0.05);
savings.deposit(1000);
savings.addInterest();
console.log(savings.getBalance()); // 1050

// ---------- Getters & setters ----------
class Temperature {
  private _celsius = 0;

  get celsius(): number { return this._celsius; }
  set celsius(v: number) {
    if (v < -273.15) throw new Error("Below absolute zero");
    this._celsius = v;
  }
  get fahrenheit(): number { return this._celsius * 9 / 5 + 32; }
}
const temp = new Temperature();
temp.celsius = 25;
console.log(temp.fahrenheit); // 77

// ---------- Abstract classes ----------
abstract class Shape {
  abstract area(): number;               // must be implemented
  describe(): string { return `Area = ${this.area()}`; }
}
class Circle extends Shape {
  constructor(private radius: number) { super(); }
  area(): number { return Math.PI * this.radius ** 2; }
}
console.log(new Circle(5).describe());

// ---------- Implementing an interface ----------
interface Printable { print(): void; }
class Document implements Printable {
  constructor(private content: string) {}
  print(): void { console.log(this.content); }
}
new Document("Hello, world").print();

export {};