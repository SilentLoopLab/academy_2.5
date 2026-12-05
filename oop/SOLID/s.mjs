// ===== Example 1. S — bad: one class, three reasons to change =====
// class Report {
//     constructor(items) { this.items = items; }
//     total() { return this.items.reduce((s, i) => s + i.price, 0); }
//     toText() {
//         return this.items.map((i) => i.name + ": " + i.price).join("\n")
//             + "\nTotal: " + this.total();
//     }
//     print() { console.log(this.toText()); }
// }
//
// new Report([{ name: "pen", price: 2 }, { name: "book", price: 15 }]).print();

// ===== Example 2. S — good: split into separate classes =====
// class Report {
//     constructor(items) { this.items = items; }
//     total() { return this.items.reduce((s, i) => s + i.price, 0); }
// }
// class TextFormatter {
//     format(report) {
//         return report.items.map((i) => i.name + ": " + i.price).join("\n")
//             + "\nTotal: " + report.total();
//     }
// }
// class JsonFormatter {
//     static format(report) {
//         return JSON.stringify({ items: report.items, total: report.total() });
//     }
// }
// class ConsolePrinter {
//     print(text) { console.log(text); }
// }

// const report = new Report([{ name: "pen", price: 2 }, { name: "book", price: 15 }]);
// const printer = new ConsolePrinter();
// printer.print(new TextFormatter().format(report));
// printer.print(new JsonFormatter().format(report));
