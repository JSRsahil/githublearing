


const obj = {
    name: "sahil",
    age: 22,
    city: "delhi"
}

console.log(JSON.stringify(obj));  // to convert object to josn string
console.log(JSON.parse(JSON.stringify(obj))); // first convet object to josn then convert it back to object

// deep copy and shallow copy

const obj1 = structuredClone(obj); //  thi
