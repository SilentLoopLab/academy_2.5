// ===== Example 3. O — bad: if-chain by type =====
// function finalPrice(price, customer) {
//     if (customer === "regular") return price;
//     if (customer === "vip") return price * 0.8;
//     if (customer === "student") return price * 0.9;
//     return price;
// }
//
// console.log(finalPrice(100, "vip"), finalPrice(100, "student"));

// ===== Example 4. O — good: discount classes =====
// class NoDiscount      { apply(price) { return price; } }
// class VipDiscount     { apply(price) { return price * 0.8; } }
// class StudentDiscount { apply(price) { return price * 0.9; } }
//
// function finalPrice(price, discount) {
//     return discount.apply(price);
// }
//
// console.log(finalPrice(100, new NoDiscount()));
// console.log(finalPrice(100, new VipDiscount()));
// console.log(finalPrice(100, new StudentDiscount()));
//
// class BlackFridayDiscount { apply(price) { return price * 0.5; } }
// console.log(finalPrice(100, new BlackFridayDiscount()));
