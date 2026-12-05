abstract class DataBase {
    abstract save(order: Order): string;
}

type Order = { id: string };

class MySQLDataBase extends DataBase{
    constructor() {
        super();
    }
    save(order: Order) {
        return "Saved in MySQL: " + order.id;
    }
}

class MongoDataBase extends DataBase{
    constructor() {
        super();
    }
    save(order: Order) {
        return "Saved in MySQL: " + order.id;
    }
}

class PostgresDataBase extends DataBase{
    constructor() {
        super();
    }
    save(order: Order) {
        return "Saved in MySQL: " + order.id;
    }
}

class OrderService {
    db: DataBase;
    constructor(db: DataBase) {
        this.db = db;
    }
    place(order: Order) {
        return this.db.save(order);
    }
}

const order = new OrderService(new MongoDataBase());

order.place({id: '16'});