export {}; // makes this file a module

// implementation side: HOW to draw
interface Renderer {
  renderCircle(radius: number): string;
  renderSquare(side: number): string;
}

class SvgRenderer implements Renderer {
  renderCircle(radius: number): string {
    return `svg: <circle r="${radius}">`;
  }

  renderSquare(side: number): string {
    return `svg: <rect width="${side}">`;
  }
}

class CanvasRenderer implements Renderer {
  renderCircle(radius: number): string {
    throw new Error("TODO");
  }

  renderSquare(side: number): string {
    throw new Error("TODO");
  }
}

// abstraction side: WHAT to draw; it holds a renderer (the bridge)
abstract class Shape {
  constructor(protected renderer: Renderer) {}

  abstract draw(): string;
}

class Circle extends Shape {
  constructor(renderer: Renderer, private radius: number) {
    super(renderer);
  }

  draw(): string {
    throw new Error("TODO");
  }
}

class Square extends Shape {
  constructor(renderer: Renderer, private side: number) {
    super(renderer);
  }

  draw(): string {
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
