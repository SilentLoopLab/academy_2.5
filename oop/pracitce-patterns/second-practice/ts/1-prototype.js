class Shape {
    type;
    color;
    tags;
    constructor(type, color, tags) {
        this.type = type;
        this.color = color;
        this.tags = tags;
    }
    clone() {
        return new Shape(this.type, this.color, [...this.tags]);
    }
    describe() {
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
console.log(original, copy);
export {};
