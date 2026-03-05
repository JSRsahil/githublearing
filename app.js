


// const obj = {
//     name: "sahil",
//     age: 22,
//     city: "delhi"
// }

// console.log(JSON.stringify(obj));  // to convert object to josn string
// console.log(JSON.parse(JSON.stringify(obj))); // first convet object to josn then convert it back to object

// // deep copy and shallow copy

// const obj1 = structuredClone(obj); // this is deep copy of obj in these method the provide totaly different location of all things its nested object also not he shared meomy
// const obj2 = obj; // this is copy of obj that is shared memory allocation
// const obj3 = {...obj} // this is work on the only one level second level is also referenced to the copy object that is called shallow copy



// // object property 

// // freez
// Object.freeze(obj); // nothing can be change in this object only read
// // seal 
// Object.seal(obj) // means we can change and updata but we can not add aneything in this


call();


let p = function (){
    let x = 10;

    console.log(x);

    console.log("hello");
}
