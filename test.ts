
// function getName(): string {
//     return "Sahil Sharma";
// }

// let add = (a: number, b: number) : number => {
//     return a + b;
// }

// interface king {
//     name: string,
//     class: string
// }


// function getData () : king {
//     return {
//         name: "Sahil Sharma",
//         class: "CSE"
//     }
// }


// console.log(getData());


// function getDefault(b: string = "prem") : string {
//     return b;
// }

// console.log(getDefault())


// function getOptional(name?: string) : string { //we must secure that the optional paramater put in the last and same default v
//     return "Hello " + (name || "Guest")
// }

// console.log(getOptional());


// function getRestParameter(...arr: number[]) : number {
//     return arr.reduce((acc, cur) => acc + cur, 0);
// }

// console.log(getRestParameter(1,2,8,99))



// Required parameters
// Default parameters
// Optional parameters
// Rest parameter (must be last)




// callbacks

// function Callback(a: number, add: (n: number) => number) : number {
//     return add(a)
// }

// console.log(Callback(5, (a) => a))



// let promise : Promise<string> = new Promise((resolve, reject) => {
//     resolve("ShivJi")
// })

// // When the promise resolves, it will return a string.  Promise<string>

// promise.then((res: string) => console.log(res)) // TypeScript automatically infers value as number.



// async function getFetchApi() : Promise<string> {
//     return "Hello TypeScript";
// }

// getFetchApi().then(res => console.log(res))



// Promise with Reject ErrorHandling


// function Divide(a: number, b: number) : Promise<number> {

//     return new Promise((resolve, reject) => {
//         if(b === 0){
//             reject(new Error("Division by zero"))
//         } else {
//             resolve(a/b)
//         }
//     })
// }

// async function Check() : Promise<void> {
//     try {
//         const res = await Divide(10, 0);
//         console.log(res);
//     } catch (error) {
//         console.log(error);
//     }
// }

// Check();



// function ThenCatch() : Promise<string> {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Data reveived")
//         },2000)
//     })
// }


// ThenCatch().then((data) => {
//     console.log(data)
// }).catch((error) => {
//     console.log(error);
// })



// console.log("run")





// how real api work in there


// type User = {
//     id: number;
//     name: string;
//     username: string;
//     email: string;
// }


// async function getUsers() : Promise<User[]> {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");

//     if(!res.ok){
//         throw new Error("Failed to fetch users");
//     }

//     console.log("chalraha hai");

//     const data: User[] = await res.json();

//     return data;
// }


// async function main(): Promise<void> {
//     try {
//         const users: User[] = await getUsers();

//         users.forEach(user => {
//             console.log(`${user.id} - ${user.name} - ${user.email}`)
//         })


//     } catch (error) {
//         if(error instanceof Error){
//             console.log(error);
//         }
//     }
// }


// main();








// GENIRIS IN DETAILS

// function getGeneric<T> (param: T) : T {
//     return param;
// }

// console.log(getGeneric<string>("Radha Krishna")) // T enferred as stirng








// OOPs Concept in ts


// typescript procides: public, private, protected, readonly


// class Person {

//     readonly  name: string;
//     private age: number;


//     constructor(name: string, age: number){
//         this.name = name;
//         this.age = age;
//     }


//     public getAge(): number {
//         return this.age;
//     }
// }


// const p1 = new Person("John", 20);

// p1.name = "king" // this is occuere error 

// console.log(p1.name);
// // console.log(p1.age); // this is occure erro if age is private
// console.log(p1.getAge());




// we create a abstract class using 


// abstract class Vehicle {
//     constructor(public: brand: string) {}

//     abstract start(): void; // Must be implemented in Derived Class

//     stop() : void {
//         console.log("Vehicle stopped");
//     }
// }


// class Car extends Vehicle {
//     constructor(public brand: string){
//         super(brand); // must be call super beacuse this is enable to this opern
//     }
//     start() : void {
//         console.log(`${this.brand} car started`);
//     }
// }

// const c1 = new Car("Farari");

// c1.start();
// c1.stop();


// Interface 

// interface Shape { // we can add number but all is used in the derived call ok
//     area() : number ;
// }


// class Circle implements Shape {
//     constructor(private radius: number) {}

//     area() : number {
//         return Math.Pi * this.radius * this.radius;
//     }
// }



// let x: string = "hellow world";
// let num : number = (x as string).length;

// console.log(x, num);


// const k :  {name: string} = {
//     name: "Radha"
// }


// let arr: number[] = [1,2,3,4,5];
// console.log(Array.isArray(arr));
// console.log(typeof k)


// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }

// console.log(typeof Direction[0]) // reverse algo


// let a: any = 10;
// a = "hello";

// console.log(typeof a);

// if(typeof a === "string"){
//     console.log("string");
// } else {
//     console.log("number")
// }

let k: unknown = "strings";

k = 20;


console.log(k.toFixed(2));


