// ===== Example 9. D — bad: new inside the class =====
// class MySqlDatabase {
//     save(order) { return "saved to MySQL: " + order.id; }
// }
// class OrderService {
//     constructor() {
//         this.db = new MySqlDatabase();
//     }
//     place(order) { return this.db.save(order); }
// }
//
// console.log(new OrderService().place({ id: 1 }));

// ===== Example 10. D — good: dependency injection =====
// class OrderService {
//     constructor(db) {
//         this.db = db;
//     }
//     place(order) {
//         if (!order.id) throw new Error("Order must have id");
//         return this.db.save(order);
//     }
// }
//
// class MySqlDatabase {
//     save(order) { return "saved to MySQL: " + order.id; }
// }
// class PostgresDatabase {
//     save(order) { return "saved to Postgres: " + order.id; }
// }
// class InMemoryDatabase {
//     constructor() { this.orders = []; }
//     save(order) {
//         this.orders.push(order);
//         return "saved in memory: " + order.id;
//     }
// }
//
// console.log(new OrderService(new MySqlDatabase()).place({ id: 1 }));
// console.log(new OrderService(new PostgresDatabase()).place({ id: 2 }));
//
// const mem = new InMemoryDatabase();
// console.log(new OrderService(mem).place({ id: 3 }), mem.orders.length);