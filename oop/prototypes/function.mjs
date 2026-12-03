function Animal(name) {
    this.name = name;
}

Animal.prototype.greet = function () {
    console.log(this.name);
};
Animal.age = 18;
function Dog(name) {
    Animal.call(this, name);
}

Dog.prototype.eat = function () {
    console.log(`${this.name} eating...`);
};
Object.setPrototypeOf(Dog.prototype, Animal.prototype)
Object.setPrototypeOf(Dog, Animal);

function myNew(constructor, ...args) {
    const newObj = Object.create(constructor.prototype);
    const res = constructor.call(newObj, ...args);
    if (res !== null && typeof res === 'object') {
        return res;
    }
    return newObj;
}

const dog = myNew(Dog, "Bob");

console.log(Dog.age)
