class BankAccount {
    constructor(status = "user") {
        this._balance = 0;
        this.status = status;
    }
    get balance() {
        return this.status === "admin" ? this._balance : undefined;
    }
    set balance(amount) {
        this._balance = amount;
    }
    withdraw(amount) {
        if (amount > balance) {
            return;
        }
        this.setBalance((this.balance -= amount));
    }
    deposit(amount) {
        if (amount < 1) {
            return;
        }
        this.setBalance((this.balance += amount));
    }
}
const obj = new BankAccount("admin");
obj.balance = 10000;
console.log(obj.balance);
console.log(obj._balance)
console.log(obj, '\n', Object.getOwnPropertyNames(BankAccount.prototype));
