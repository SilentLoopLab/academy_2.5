class User {
    static count = 0;
    constructor(name, age) {
        this.name = name;
        this.age = age;
        User.count++;
    }
}
User.print = function () {
    console.log(this);
};
const user1 = new User("Bob", 18);
const user2 = new User("Anna", 67);

console.log(User.count);
