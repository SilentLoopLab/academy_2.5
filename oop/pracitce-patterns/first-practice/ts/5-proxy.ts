export {}; // makes this file a module (its names do not clash with other files)

// Task 5. Proxy — cache
// UserApi is "slow" and counts its calls. Do not change it.
// CachedUserApi implements the same interface and calls the real API only once per id.

interface User {
    id: number;
    name: string;
}

interface UserService {
    getUser(id: number): User;
}

class UserApi implements UserService {
    calls = 0;
    getUser(id: number): User {
        this.calls++;
        return { id, name: "User" + id };
    }
}

class CachedUserApi implements UserService {
    private api: UserService;
    private cache: Map<number, User> = new Map();
    constructor(api: UserService) {
        this.api = api;
    }

    getUser(id: number): User {
        const isExists = this.cache.get(id);
        if (isExists) {
            return isExists;
        }
        const res = this.api.getUser(id);
        this.cache.set(id, res);
        return res;
    }

    clear(): void {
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
