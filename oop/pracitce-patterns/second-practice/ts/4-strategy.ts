export {}; // makes this file a module

interface DiscountStrategy {
  apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
  apply(price: number): number {
    throw new Error("TODO");
  }
}

class PercentDiscount implements DiscountStrategy {
  constructor(private percent: number) {}

  apply(price: number): number {
    throw new Error("TODO");
  }
}

class FixedDiscount implements DiscountStrategy {
  constructor(private amount: number) {}

  apply(price: number): number {
    throw new Error("TODO");
  }
}

class Cart {
  private items: number[] = [];

  constructor(private discount: DiscountStrategy = new NoDiscount()) {}

  add(price: number): void {
    throw new Error("TODO");
  }

  setDiscount(discount: DiscountStrategy): void {
    throw new Error("TODO");
  }

  total(): number {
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
