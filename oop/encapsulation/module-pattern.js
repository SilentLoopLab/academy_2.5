const obj = (function () {
    let balance = 0;
    function printBalance() {
        console.log(balance);
        return balance;
    }
    return {
        withdraw: function (amount) {
            if (amount > balance) {
                return;
            }
            balance -= amount;
        },
        deposit: function(amount) {
            if (amount < 1) {
                return;
            }
            this.balance += amount;
        },
        getBalance: function () {
            return printBalance();
        },
    };
})();

console.log(obj);