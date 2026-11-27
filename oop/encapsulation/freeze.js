const obj = Object.freeze({
    balance: {
        mainBudget: 10000,
        secondanaryBudget: 10000000,
    },
    withdraw(amount) {
        this.balance -= amount;
    },
    deposit(amount) {
        console.log(123);
        this.balance += amount;
    },
});

obj.balance.mainBudget = -10000;
console.log(obj.deposit(3000000));
console.log(obj.balance.mainBudget);
