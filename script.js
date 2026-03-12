// ---------------------------- DataTypes --------------------------------

// ...Task-1...

let name1 = "Sridhar"
console.log(name1)

// ...Task-2...

let language = "Javascript"
console.log(typeof(language));

// ...Task-3...

let age1 = 22;
console.log(typeof(age1));

// ...Task-4...

const isStudent = true;
console.log(typeof(isStudent));

// ...Task-5...

let salary
console.log(salary);

// ---------------------------- Array Tasks --------------------------------

// ...Task-6...

let fruits = ["apple","orange","grapes","banana","guva"]

// ...Task-7...

console.log(fruits[0])

// ...Task-8...

console.log(fruits[2])

// ...Task-9...

console.log(fruits[fruits.length-1])

// ...Task-10...

let numbers = [10,20,30,40,50]
console.log(numbers[1],numbers[3])

// ---------------------------- Object Tasks --------------------------------

// ...Task-11...

const person = {
    name : "Sridhar",
    age : 22,
    city : "Tiruchengode"
}
console.log(person);

// ...Task-12...

console.log(person.name)

// ...Task-13...

// person = {
//     name : "Sridhar",
//     age : 22,
//     city : "Tiruchengode",
//     skills : ["javascript","react js","HTML","CSS"]
// }

person.skills = ["javascript","react js","HTML","CSS"]

console.log(person.skills[1]);

// ...Task-14...

let bikeDetails = {
    brand : "BMW",
    model : "s1000rr",
    price : 2400000
}
console.log(bikeDetails.brand);

// ...Task-15...

let fruitCategory = {
    red:["apple","cherry"],
    yellow:["banana","mango"],
    green:["kiwi","grapes"]
}
console.log(fruitCategory.yellow[0])

// ---------------------------- Arithmetic Operator --------------------------------

// ...Task-16...

let a = 8
let b = 4
console.log(a+b);

// ...Task-17...

console.log(a-b)

// ...Task-18...

console.log(a*b);

// ...Task-19...

console.log(a/b);

// ...Task-20...

console.log(a%b);

// ---------------------------- Exponential Operator --------------------------------

// ...Task-21...

let c = 3;
let d = 2;
console.log(c**d);

// ...Task-22...

let e = 4;
let f = 5;
console.log(e**f);

// ---------------------------- Exponential Operator --------------------------------

// ...Task-23...

let num = 5
num++
console.log(num);

// ...Task-24...

let num2 = 10;
num--
console.log(num2);

// ...Task-25...

let x = 6;
let y = x++;
console.log(x,y);

// ...Task-26...

let num3 = 4;
let num4 = ++num3;
console.log(num3,num4);

// ---------------------------- Assignment Operator --------------------------------

// ...Task-27...

let l = 10;
    l += 5 
console.log(l);

// ...Task-28...

let v = 20;
    v -= 3;
console.log(v);

// ...Task-29...

let m = 6;
    m *= 2;
console.log(m);

// ...Task-30...

let n = 20;
    n %= 3;
console.log(n);

// ---------------------------- Assignment Operator --------------------------------

// ...Task-31...

console.log(10=="10");

// ...Task-32...

console.log(10==="10");

// ...Task-33...

console.log(15>20);

// ...Task-34...

console.log(5<=5);

// ---------------------------- Assignment Operator --------------------------------

// ...Task-35...

console.log(10>5&&5>2);

// ...Task-36...

console.log(10<5||8>2);

// ...Task-37...

console.log(!(5==="5"));

// ---------------------------- Ternary Operator --------------------------------

// ...Task-38...

let age3 = 20;
let valid = age3? "Adult" : "Minor" ;
console.log(valid);

// ...Task-39...

let password = 1;
console.log(password? "Login Success" : "Wrong Password");

// ---------------------------- String Operations --------------------------------

// ...Task-40...

let firstName = "Spider";
let lastName = "Man";
console.log(firstName + " " + lastName);
console.log(`${firstName} ${lastName}`);









