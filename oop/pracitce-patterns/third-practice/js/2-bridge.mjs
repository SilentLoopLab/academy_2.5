// Bridge: split WHAT (shapes) from HOW (renderers), connect them by composition.
// Renderer interface: renderCircle(radius), renderSquare(side)

class SvgRenderer {
  renderCircle(radius) {
    return `svg: <circle r="${radius}">`;
  }

  renderSquare(side) {
    return `svg: <rect width="${side}">`;
  }
}

class CanvasRenderer {
  renderCircle(radius) {
    throw new Error("TODO");
  }

  renderSquare(side) {
    throw new Error("TODO");
  }
}

// abstraction side: holds a renderer (the bridge)
class Shape {
  constructor(renderer) {
    if (new.target === Shape) throw new Error("Shape is abstract");
    this.renderer = renderer;
  }

  draw() {
    throw new Error("draw() must be implemented");
  }
}

class Circle extends Shape {
  #radius;

  constructor(renderer, radius) {
    super(renderer);
    this.#radius = radius;
  }

  draw() {
    throw new Error("TODO");
  }
}

class Square extends Shape {
  #side;

  constructor(renderer, side) {
    super(renderer);
    this.#side = side;
  }

  draw() {
    throw new Error("TODO");
  }
}

// 2 shapes x 2 renderers = 4 combinations, but only 2 + 2 classes
const svg = new SvgRenderer();
const canvas = new CanvasRenderer();

console.log(new Circle(svg, 5).draw());    // svg: <circle r="5">
console.log(new Circle(canvas, 5).draw()); // canvas: arc(0, 0, 5)
console.log(new Square(svg, 10).draw());   // svg: <rect width="10">
console.log(new Square(canvas, 10).draw()); // canvas: fillRect(0, 0, 10, 10)
