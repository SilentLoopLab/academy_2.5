// // class Animal {
// //     constructor(name) {
// //         this.name = name;
// //     }
// //     greet() {
// //         console.log(this.name);
// //     }
// //     static print() {
// //         console.log("I am Animal");
// //     }
// // }

// // class Bird extends Animal {
// //     constructor(name) {
// //         super(name);
// //     }
// // }

// // class Hearth {
// //     constructor(animalType) {
// //         this.name = `${animalType}'s hearth`
// //     }
// // }

// // class Dog {
// //     constructor() {
// //         this.myHearth = new Hearth("Dog")
// //     }
// // }

// // let dog = new Dog();
// // console.log(dog);
// // dog = null;

// class FootballTeam {
//     constructor(players) {
//         this.players = players;
//     }
// }

// class Player {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }

// const players:  = [];

// for (let i = 0; i < 11; ++i) {
//     players.push(new Player("Zlatan", i + 18));
// }

// const team = new FootballTeam(players);
// console.log(team);