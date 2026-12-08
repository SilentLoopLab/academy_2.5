export {}; // makes this file a module (its names do not clash with other files)

// Task 6. Decorator — coffee
// Coffee is given. Each decorator wraps another beverage and adds to it.
// Prices: milk +200, sugar +100, syrup +300

interface Beverage {
    cost(): number;
    description(): string;
}

class Coffee implements Beverage {
    cost(): number { return 800; }
    description(): string { return "Coffee"; }
}

abstract class BeverageDecorator implements Beverage {
    constructor(protected inner: Beverage) {}
    abstract cost(): number;
    abstract description(): string;
}

class MilkDecorator extends BeverageDecorator {
    // TODO: cost(), description() → "..., milk"
}

class SugarDecorator extends BeverageDecorator {
    // TODO: "..., sugar"
}

class SyrupDecorator extends BeverageDecorator {
    // TODO: constructor(inner, flavor) — call super(inner); description → "..., vanilla syrup"
}

const plain = new Coffee();
console.log(plain.description(), plain.cost());   // Coffee 800

const latte = new MilkDecorator(new Coffee());
console.log(latte.description(), latte.cost());   // Coffee, milk 1000

const sweet = new SugarDecorator(new SugarDecorator(new MilkDecorator(new Coffee())));
console.log(sweet.description(), sweet.cost());   // Coffee, milk, sugar, sugar 1200

const fancy = new SyrupDecorator(new MilkDecorator(new Coffee()), "vanilla");
console.log(fancy.description(), fancy.cost());   // Coffee, milk, vanilla syrup 1300
