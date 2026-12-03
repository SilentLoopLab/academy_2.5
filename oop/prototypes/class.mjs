class Animal {
    constructor(name) {
        this.name = name;
    }
    greet() {
        console.log(this.name);
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    eat() {
        console.log(`${this.name} eating...`);
    }
}
