class UserApi {
    calls = 0;
    getUser(id) {
        this.calls++;
        return { id, name: "User" + id };
    }
}
class CachedUserApi {
    api;
    cache = new Map();
    constructor(api) {
        this.api = api;
    }
    getUser(id) {
        const isExists = this.cache.get(id);
        if (isExists) {
            return isExists;
        }
        const res = this.api.getUser(id);
        this.cache.set(id, res);
        return res;
    }
    clear() {
        this.cache.clear();
    }
}
const api = new UserApi();
const proxy = new CachedUserApi(api);
console.log(proxy.getUser(1)); // { id: 1, name: 'User1' }
console.log(proxy.getUser(1)); // { id: 1, name: 'User1' }
console.log(proxy.getUser(2)); // { id: 2, name: 'User2' }
console.log(api.calls); // 2
proxy.clear();
proxy.getUser(1);
console.log(api.calls); // 3
console.log(proxy.getUser(2) === proxy.getUser(2)); // true
export {};
