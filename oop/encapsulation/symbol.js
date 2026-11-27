const obj = {
    [Symbol('balance')]: 0,
}

const [sym] = Object.getOwnPropertySymbols(obj);
console.log(obj[sym])