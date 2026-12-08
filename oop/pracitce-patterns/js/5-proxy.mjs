// Task 5. Proxy — cache
// UserApi is "slow" and counts its calls. Do not change it.
// CachedUserApi has the same interface and calls the real API only once per id.

class UserApi {
    calls = 0;
    getUser(id) {
        this.calls++;
        return { id, name: "User" + id };
    }
}

class CachedUserApi {
    // TODO: private fields for the real api and the cache (Map)

    constructor(api) {
        // TODO
    }

    getUser(id) {
        // TODO: return from cache, or call the real api and remember the result
    }

    clear() {
        // TODO
    }
}

const api = new UserApi();
const proxy = new CachedUserApi(api);

console.log(proxy.getUser(1)); // { id: 1, name: 'User1' }
console.log(proxy.getUser(1)); // { id: 1, name: 'User1' }
console.log(proxy.getUser(2)); // { id: 2, name: 'User2' }
console.log(api.calls);        // 2

proxy.clear();
proxy.getUser(1);
console.log(api.calls);        // 3

console.log(proxy.getUser(2) === proxy.getUser(2)); // true
