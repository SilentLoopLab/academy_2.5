// Strategy: several interchangeable algorithms behind one interface.
// The context gets a strategy and calls it, without if/else on the type.
// Shared interface: apply(price) -> number

class NoDiscount {
  apply(price) {
    throw new Error("TODO");
  }
}

class PercentDiscount {
  #percent;

  constructor(percent) {
    this.#percent = percent;
  }

  apply(price) {
    throw new Error("TODO");
  }
}

class FixedDiscount {
  #amount;

  constructor(amount) {
    this.#amount = amount;
  }

  apply(price) {
    throw new Error("TODO");
  }
}

// context
class Cart {
  #items = [];
  #discount;

  constructor(discount = new NoDiscount()) {
    this.#discount = discount;
  }

  add(price) {
    throw new Error("TODO");
  }

  setDiscount(discount) {
    throw new Error("TODO");
  }

  total() {
    throw new Error("TODO");
  }
}

const cart = new Cart();
cart.add(3000);
cart.add(2000);
console.log(cart.total()); // 5000

cart.setDiscount(new PercentDiscount(10));
console.log(cart.total()); // 4500

cart.setDiscount(new FixedDiscount(1000));
console.log(cart.total()); // 4000

cart.setDiscount(new FixedDiscount(9999));
console.log(cart.total()); // 0
