function BackAccount() {
    let      = 500;
    this.withdraw = function (amount) {
        if (amount > balance) {
            return;
        }
        balance -= amount;
    };
    this.getBalance = function() {
        return balance;
    }
}

BackAccount.prototype.deposit = function (amount) {
    if (amount < 1) {
        return;
    }
    this.balance += amount;
}

const account = new BackAccount();

console.log(account.deposit(100000));
console.log(account.withdraw(300));
console.log(account)
console.log(account.getBalance());