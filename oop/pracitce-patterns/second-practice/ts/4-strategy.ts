export {}; // makes this file a module

interface DiscountStrategy {
    apply(price: number): number;
}

class NoDiscount implements DiscountStrategy {
    apply(price: number): number {
        return price;
    }
}

class PercentDiscount implements DiscountStrategy {
    constructor(private percent: number) {
        this.percent = percent;
    }

    apply(price: number): number {
        return price - Math.floor((price * this.percent) / 100);
    }
}

class FixedDiscount implements DiscountStrategy {
    constructor(private amount: number) {
        this.amount = amount;
    }

    apply(price: number): number {
        return (price - this.amount) < 0 ? 0 : price - this.amount;
    }
}

class Cart {
    private items: number[] = [];

    constructor(private discount: DiscountStrategy = new NoDiscount()) {
        this.discount = discount;
    }

    add(price: number): void {
        this.items.push(price);
    }

    setDiscount(discount: DiscountStrategy): void {
        this.discount = discount;
    }

    total(): number {
        const total = this.items.reduce((acc, el) => acc + el, 0);
        return this.discount.apply(total);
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
