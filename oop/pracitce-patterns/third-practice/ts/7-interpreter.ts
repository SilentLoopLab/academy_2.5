export {}; // makes this file a module

type Context = Record<string, number>;

// every part of the "language" is a class with interpret()
interface Expression {
  interpret(context: Context): number;
  toString(): string;
}

class NumberExpr implements Expression {
  constructor(private value: number) {}

  interpret(): number {
    return this.value;
  }

  toString(): string {
    return String(this.value);
  }
}

class VariableExpr implements Expression {
  constructor(private name: string) {}

  interpret(context: Context): number {
    throw new Error("TODO");
  }

  toString(): string {
    throw new Error("TODO");
  }
}

class AddExpr implements Expression {
  constructor(private left: Expression, private right: Expression) {}

  interpret(context: Context): number {
    throw new Error("TODO");
  }

  toString(): string {
    throw new Error("TODO");
  }
}

class MultiplyExpr implements Expression {
  constructor(private left: Expression, private right: Expression) {}

  interpret(context: Context): number {
    throw new Error("TODO");
  }

  toString(): string {
    throw new Error("TODO");
  }
}

// (2 + 3) * 4
const simple = new MultiplyExpr(new AddExpr(new NumberExpr(2), new NumberExpr(3)), new NumberExpr(4));
console.log(simple.toString());     // ((2 + 3) * 4)
console.log(simple.interpret({}));  // 20

// price * count + delivery
const order = new AddExpr(
  new MultiplyExpr(new VariableExpr("price"), new VariableExpr("count")),
  new VariableExpr("delivery"),
);
console.log(order.toString());                                     // ((price * count) + delivery)
console.log(order.interpret({ price: 500, count: 3, delivery: 1000 })); // 2500
console.log(order.interpret({ price: 200, count: 10, delivery: 0 }));   // 2000

try {
  order.interpret({ price: 1 });
} catch (e) {
  console.log((e as Error).message); // unknown variable count
}
