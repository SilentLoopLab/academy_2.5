class Food {
    public name: string;
    public taste: string;
    constructor() {
        this.name = "Corn";
        this.taste = "Yummy";
    }
}

class Dog {
    eat(food: Food) {
        console.log(`I'm eating ${food.name} and it's very ${food.taste}`);
    }
}
const dog = new Dog();
const food = new Food();
dog.eat(food);
