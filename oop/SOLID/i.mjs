// ===== Example 7. I — bad: fat interface =====
// class OfficeMachine {
//     print(doc) { throw new Error("not implemented"); }
//     scan(doc) { throw new Error("not implemented"); }
//     fax(doc) { throw new Error("not implemented"); }
// }
// class OldPrinter extends OfficeMachine {
//     print(doc) { return "printing " + doc; }
//     scan() { throw new Error("OldPrinter can't scan"); }
//     fax() { throw new Error("OldPrinter can't fax"); }
// }

// const p = new OldPrinter();
// console.log(p.print("cv.pdf"));
// p.scan("photo");

// ===== Example 8. I — good: small abilities =====
// const canPrint = {
//     print(doc) {
//         return this.name + " prints " + doc;
//     },
// };
// const canScan = {
//     scan(doc) {
//         return this.name + " scans " + doc;
//     },
// };

// class Device {
//     constructor(name, ...abilities) {
//         this.name = name;
//         Object.assign(this, ...abilities);
//     }
// }

// const oldPrinter = new Device("OldPrinter", canPrint);
// const mfp = new Device("MFP", canPrint, canScan);

// console.log(oldPrinter.print("cv.pdf"));
// console.log(mfp.scan("photo"));
// console.log(typeof oldPrinter.scan);

// function scanAll(devices, doc) {
//     return devices
//         .filter((d) => typeof d.scan === "function")
//         .map((d) => d.scan(doc));
// }
// console.log(scanAll([oldPrinter, mfp], "passport"));
