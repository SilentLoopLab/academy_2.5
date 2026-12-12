// Interpreter: every part of a small "language" is a class with interpret(context).
// Expressions form a tree; interpret() walks it.
// Expression interface: interpret(context) -> number, toString()

class NumberExpr {
  #value;

  constructor(value) {
    this.#value = value;
  }

  interpret() {
    return this.#value;
  }

  toString() {
    return String(this.#value);
  }
}

class VariableExpr {
  #name;

  constructor(name) {
    this.#name = name;
  }

  interpret(context) {
    throw new Error("TODO");
  }

  toString() {
    throw new Error("TODO");
  }
}

class AddExpr {
  #left;
  #right;

  constructor(left, right) {
    this.#left = left;
    this.#right = right;
  }

  interpret(context) {
    throw new Error("TODO");
  }

  toString() {
    throw new Error("TODO");
  }
}

class MultiplyExpr {
  #left;
  #right;

  constructor(left, right) {
    this.#left = left;
    this.#right = right;
  }

  interpret(context) {
    throw new Error("TODO");
  }

  toString() {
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
  console.log(e.message); // unknown variable count
}
