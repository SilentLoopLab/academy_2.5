interface Shape {
    getArea: () => number;
}

class Rectangle implements Shape {
    height: number;
    width: number;
    constructor(height: number, width: number) {
        this.width = width;
        this.height = height;
    }
    getArea() {
        return this.height * this.width;
    }
}
class Circle implements Shape {
    r: number;
    constructor(r: number) {
        this.r = r;
    }
    getArea() {
        return Math.PI * this.r ** 2;
    }
}
class Square implements Shape {
    side: number;
    constructor(side: number) {
        this.side = side;
    }
    getArea() {
        return this.side ** 2;
    }
}

const circle = new Circle(4);
const square = new Square(6);
const rect = new Rectangle(4, 5);

function reduce(...shapes: Shape[]) {
    for (const el of shapes) {
        console.log(el.getArea()); // [[GET]]
    }
}
reduce(circle, square, rect);

