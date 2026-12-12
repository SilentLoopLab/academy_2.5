export {}; // makes this file a module

// a new operation = a new visitor class; the shapes do not change
interface ShapeVisitor<R> {
  visitRectangle(shape: Rectangle): R;
  visitTriangle(shape: Triangle): R;
}

interface Shape {
  accept<R>(visitor: ShapeVisitor<R>): R;
}

class Rectangle implements Shape {
  constructor(public readonly width: number, public readonly height: number) {}

  accept<R>(visitor: ShapeVisitor<R>): R {
    throw new Error("TODO");
  }
}

class Triangle implements Shape {
  constructor(public readonly base: number, public readonly height: number) {}

  accept<R>(visitor: ShapeVisitor<R>): R {
    throw new Error("TODO");
  }
}

class AreaVisitor implements ShapeVisitor<number> {
  visitRectangle(shape: Rectangle): number {
    throw new Error("TODO");
  }

  visitTriangle(shape: Triangle): number {
    throw new Error("TODO");
  }
}

class DescribeVisitor implements ShapeVisitor<string> {
  visitRectangle(shape: Rectangle): string {
    throw new Error("TODO");
  }

  visitTriangle(shape: Triangle): string {
    throw new Error("TODO");
  }
}

const shapes: Shape[] = [new Rectangle(4, 5), new Triangle(6, 4), new Rectangle(2, 3)];

const area = new AreaVisitor();
console.log(shapes.map((s) => s.accept(area))); // [ 20, 12, 6 ]

const describe = new DescribeVisitor();
console.log(shapes.map((s) => s.accept(describe)));
// [ 'rectangle 4x5', 'triangle base=6 height=4', 'rectangle 2x3' ]

const total = shapes.reduce((sum, s) => sum + s.accept(area), 0);
console.log(total); // 38
