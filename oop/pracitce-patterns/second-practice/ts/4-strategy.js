class NoDiscount {
    apply(price) {
        return price;
    }
}
class PercentDiscount {
    percent;
    constructor(percent) {
        this.percent = percent;
        this.percent = percent;
    }
    apply(price) {
        return price - Math.floor((price * this.percent) / 100);
    }
}
class FixedDiscount {
    amount;
    constructor(amount) {
        this.amount = amount;
        this.amount = amount;
    }
    apply(price) {
        return price - this.amount < 0 ? 0 : price - this.amount;
    }
}
class Cart {
    discount;
    items = [];
    constructor(discount = new NoDiscount()) {
        this.discount = discount;
        this.discount = discount;
    }
    add(price) {
        this.items.push(price);
    }
    setDiscount(discount) {
        this.discount = discount;
    }
    total() {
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
export {};
