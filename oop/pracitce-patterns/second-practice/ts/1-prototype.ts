export {}; // makes this file a module, so names don't clash with other files

interface Prototype<T> {
    clone(): T;
}

class Shape implements Prototype<Shape> {
    constructor(
        public type: string,
        public color: string,
        public tags: string[],
    ) {}

    clone(): Shape {
        return new Shape(this.type, this.color, [...this.tags]);
    }

    describe(): string {
        return `${this.color} ${this.type} [${this.tags.join(", ")}]`;
    }
}

const original = new Shape("circle", "red", ["ui"]);
const copy = original.clone();
copy.color = "blue";
copy.tags.push("button");

console.log(original.describe()); // red circle [ui]
console.log(copy.describe()); // blue circle [ui, button]
console.log(original === copy); // false
console.log(original, copy)
