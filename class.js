// in there three types of access modifiers by default is public
// when we want to make privete we use #keyword before the variable name
// when we want to make protected we use _keyword before the variable it is not work properly it assume that

// besic stuff about the class and object in js

// class Person {
//     constructor(name , age) {
//         this.name = name;
//         this.age = age;
//     };
//     method1() {
//         console.log(`class name is ${this.constructor.name } and its object person details : name is ${this.name} and age is ${this.age}`);
//     }

// };

// const person1 = new Person("sahil", 22);
// person1.method1();

// class BankAccount {

//     #accNo;
//     #balance;
//     #accHolerName;

//     constructor(accNo, balance, accHolerName){
//         this.#accNo = accNo;
//         this.#balance = balance;
//         this.#accHolerName = accHolerName;
//     }

//     getAccNo(){
//         return this.#accNo;
//     }

//     getBalance() {
//         return this.#balance;
//     }

//     getAccHolerName() {
//         return this.#accHolerName;
//     }

//     addBalance(amount) {
//         this.#balance += amount;
//     }

//     withdrawBalance(amount) {

//         if(amount >= this.#balance) {
//             console.log("insufficient balance");
//         } else {
//             this.#balance -= amount;
//             console.log(`withdraw successfuly and current balance is ${this.#balance}`);
//         }
//     }

// }

// const account1 = new BankAccount("1234567890", 5000, "sahil");

// console.log(account1.getAccNo());
// console.log(account1.getBalance());
// console.log(account1.getAccHolerName());
// account1.addBalance(2000);
// console.log(account1.getBalance());
// account1.withdrawBalance(3000);

// inheritance in js
// we can inherit another call using the extends keyword
// without using this must be use super() run in the constructor
// we can also override the method of parent class in child class by using the same method name in child class
// without super keyword we cannot use the this keyword in the child class except the parent class has no constructor written

// types of inheritance in js
// single inheritance
// multilevel inheritance
// hierarchical inheritance a and b inherit from c

// important is multiple inheritance

// in there above code work properly but when we want to extends both class B and C in class D i not inherit
// multiple inheritance is not supported in js

// class D extends B, C { // give me there error
//     constructor(x, y, c) {
//         super(x);
//         this.y = y;
//         this.c = c;
//     }
//     methodD() {
//         return this.x + this.y + this.c;
//     }
// }

// for enabling multiple inheritance we can use mixin in js
// first we know about the constructor function in js
// constructor function is a special function that is used to create objects in js
// it is a function that is used to initialize the object and it is called when we create an object using the new keyword

// function King(name){
//     this.name = name;

//     // this is wrong way to create method in constructor function
//     // this.method1 = function(){
//     //     console.log(`king name is ${this.name}`);
//     // }
// }

// // this is right way to create method in constructor function
// King.prototype.method1 = function(){
//     console.log(`king name is ${this.name}`);
// }

// const king1 = new King("sahil");
// king1.method1();

// const parent = {
//    x : 10,
//    greet(){
//       return "hello form parent";
//    }
// }

// const king = {
//     y : 20,
//     greets(){
//         return "hello king"
//     }
// }

// const pk = Object.create(parent, king); this is not possible because a object has only one [[prototype]]

// const child = Object.create(parent) // this create a child {} and in there prototype in set person prototype

// const child = {y : 20};
// child.__proto__ = parent; // this is prototype chaining

// console.log(child.x);

// mixing

// const canEat = {
//   x : 10,
//   eat() {
//     console.log("Eating");
//   }
// };

// const canWalk = {
//     x: 20,
//   walk() {
//     console.log("Walking");
//   }
// };

// const person = Object.assign({}, canEat, canWalk);

// // if the match property then end of the object is overwrite the propertis of the object and last is inherite
// // it is work as a shallow copy

// person.eat();   // Eating
// person.walk();  // Walking

// console.log(person.x);

// const canEat = {
//   eat() {
//     console.log("Eating");
//   }
// };

// const canWalk = {
//     y: 30,
//     c: {
//         y: 30
//     },
//   walk() {
//     console.log("Walking");
//   }
// };

// const person = Object.assign({}, canEat, canWalk);

// person.c.y = 50;

// person.eat();  // Eating
// person.walk(); // Walking

// console.log(person.c.y); // thats why say is a shallow copy
// console.log(canWalk.c.y);

// const object = {
//     king: "hello",
//     date: new Date()
// }

// // the object not convert into object when undefined, symbol, bigint, date, function
// console.log(JSON.stringify(object))

// for (var i = 0; i < 5; i++) {

//   (function (i) {
//     setTimeout(() => {
//       console.log(i); // 5, 5, 5, 5, 5
//     }, 0); // IIFE to create a new scope for each iteration
//   })(i);
// }


// for(var i = 0; i < 5; i++){

//     (function(i){
//         console.log(i); 
//     })(i); // this is self incoce function in there work closer properties  that is remember it reference and use the variable 
// };


