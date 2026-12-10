// Task 6. Decorator — coffee
// Coffee is given. Each decorator wraps another coffee and adds to it.
// Prices: milk +0.5, sugar +0.2, syrup +1

class Coffee {
    cost() { return 2; }
    description() { return "Coffee"; }
}

class MilkDecorator {
    // TODO: constructor(inner), cost(), description()
}

class SugarDecorator {
    // TODO
}

class SyrupDecorator {
    // TODO: constructor(inner, flavor)
}

const plain = new Coffee();
console.log(plain.description(), plain.cost());   // Coffee 2

const latte = new MilkDecorator(new Coffee());
console.log(latte.description(), latte.cost());   // Coffee, milk 2.5

const sweet = new SugarDecorator(new SugarDecorator(new MilkDecorator(new Coffee())));
console.log(sweet.description(), sweet.cost());   // Coffee, milk, sugar, sugar 2.9

const fancy = new SyrupDecorator(new MilkDecorator(new Coffee()), "vanilla");
console.log(fancy.description(), fancy.cost());   // Coffee, milk, vanilla syrup 3.5
