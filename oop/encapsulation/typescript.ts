class A {
    private balance: number = 0;
    getBalance(): number {
        return this.balance;
    }
    setBalance(amount: number) {
        this.balance = amount;
    }
}

const obj: A = new A();
console.log(obj);
let a: string = "";
let b: number = 6;

console.log(Number(a) > 6);
