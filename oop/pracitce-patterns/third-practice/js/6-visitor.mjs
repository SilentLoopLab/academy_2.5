// Visitor: a new operation = a new visitor class; the shapes do not change.
// Shape interface: accept(visitor)
// Visitor interface: visitRectangle(shape), visitTriangle(shape)

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  accept(visitor) {
    throw new Error("TODO");
  }
}

class Triangle {
  constructor(base, height) {
    this.base = base;
    this.height = height;
  }

  accept(visitor) {
    throw new Error("TODO");
  }
}

class AreaVisitor {
  visitRectangle(shape) {
    throw new Error("TODO");
  }

  visitTriangle(shape) {
    throw new Error("TODO");
  }
}

class DescribeVisitor {
  visitRectangle(shape) {
    throw new Error("TODO");
  }

  visitTriangle(shape) {
    throw new Error("TODO");
  }
}

const shapes = [new Rectangle(4, 5), new Triangle(6, 4), new Rectangle(2, 3)];

const area = new AreaVisitor();
console.log(shapes.map((s) => s.accept(area))); // [ 20, 12, 6 ]

const describe = new DescribeVisitor();
console.log(shapes.map((s) => s.accept(describe)));
// [ 'rectangle 4x5', 'triangle base=6 height=4', 'rectangle 2x3' ]

const total = shapes.reduce((sum, s) => sum + s.accept(area), 0);
console.log(total); // 38
