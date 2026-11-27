class BankAccount {
    #balance = 0;
    constructor() {}
    set method(amount) {
        this.#balance = amount;
        return this.#balance - 400;
    }
    getMethod() {
        return this.#balance;
    }
}

const obj = new BankAccount();
console.log(obj.method = 2000000);
console.log(obj.getMethod());

