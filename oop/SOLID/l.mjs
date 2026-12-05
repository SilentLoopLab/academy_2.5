// ===== Example 5. L — bad: Square extends Rectangle =====
// class Rectangle {
//     constructor(w, h) { this.w = w; this.h = h; }
//     setWidth(w) { this.w = w; }
//     setHeight(h) { this.h = h; }
//     area() { return this.w * this.h; }
// }
// class Square extends Rectangle {
//     constructor(side) { super(side, side); }
//     setWidth(w) { this.w = w; this.h = w; }
//     setHeight(h) { this.w = h; this.h = h; }
// }

// function resize(rect) {
//     rect.setWidth(5);
//     rect.setHeight(4);
//     return rect.area();
// }

// console.log(resize(new Rectangle(1, 1)));
// console.log(resize(new Square(1)));

// ===== Example 6. L — good: common Shape abstraction =====
// class Shape {
//     area() {
//         throw new Error("abstract");
//     }
// }
// class Rect extends Shape {
//     constructor(w, h) {
//         super();
//         this.w = w;
//         this.h = h;
//     }
//     area() {
//         return this.w * this.h;
//     }
// }
// class Square extends Shape {
//     constructor(s) {
//         super();
//         this.s = s;
//     }
//     area() {
//         return this.s * this.s;
//     }
// }

// const shapes = [new Rect(5, 4), new Square(4)];
// console.log(shapes.map((s) => s.area()));
