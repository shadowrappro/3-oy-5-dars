//   --1-masala--

// function getUserInfo (user ){
//     return `Foydalanuvchi ismi: ${user.name}, Age: ${user.age}`
// }
// const user = ({name:'ali', age:25})
// console.log(getUserInfo(user));

//   --2-masala--

// function addTax(product) {
//   product.priceWithTax = product.price * 1.12;
//   return product;
// }

// const tel = { name: "Telefon", price: 1000 };
// console.log(addTax(tel));

//   --3-masala--

//  const car = {
//     model: "Cobolt,", year: "2022",color: "oq"
// };

// function carInfo(car){
//     return `Bu ${car.color} rangli ${car.model} ${car.year}-yil`;
// };
// console.log(carInfo(car));

//   --4-masala--

// const user = {name:"Muhammad Ali", email:'Muhammadali991@gmail.com'};
// const user1 = {name:"Muhammad Ali"};

// function hasEmail(user){
//     return !!user.email
// }
// console.log(hasEmail(user));
// console.log(hasEmail(user1));


//   --5-masala--

// const user1 = {name:'Ali', salary:1000}
// const user2 = {name:'Vali', salary:1500}

// function getTotalSalary (user1,user2) {
//     return user1.salary + user2.salary;
// }
// console.log(getTotalSalary(user1,user2));

//   --6-masala--

// const car2 = {
//   model: "Cobalt",
//   distance: 150,
//   time: 3
// };

// function calculateSpeed(car2) {
//   car2.speed = car2.distance / car2.time;
//   return car2;
// }

// console.log(calculateSpeed(car2));

//   --7-masala--
// const user1 = {name:'Ali', start:'9', end:'18'}

// function calculateWorkTime (worked) {
//     worked.hoursWorked = worked.end - worked.start;
//     return worked;
// }
// console.log(calculateWorkTime(user1));

// --8-masala--
//  function calculateVolume (cube) {
//     cube.volume = Math.pow(cube.side,3);
//     return cube;
//  }
//  const result = calculateVolume ({side: 5})
//   console.log(result);

//   --9-masala--
// const user = {username:'test',password:'12345678'}
 
// let uzunlik = user.password.length;
// function isPasswordStrong (user) {
//     if (uzunlik <8 ) {
//         user.isStrong = false
//         return user
//     }else {
//         user.isStrong = true
//         return user
//     }

// }
// console.log(isPasswordStrong(user));

//   --10-masala--
// const joriy_yil = 2025;

// const person = {
//     name: "Laylo",
//     age: 20,
// }

// function calculateBirthYear(person){
//     person.birthYear = joriy_yil - person.age;
//     return person;
// };

// console.log(calculateBirthYear(person));

//   --11-masala--
// const user = Object.freeze({
//     name: "Ulug'bek",
//     age: 20,
// })

// const notFrozenUser = {
//     name: "Botirjon",
//     age: 18,
// }

// function updateUser(user){
//     if (Object.isFrozen(user)) {
//         return "Object is frozen"
//     }else{
//         return "Object is not frozen"
//     }
// }

// console.log(updateUser(user));
// console.log(updateUser(notFrozenUser));

//   --12-masala--
// const car = Object.freeze({
//     model: "Malibu",
// })

// function updateUser(user){
//     if (Object.isFrozen(user)) {
//         return "Frozen"
//     }else{
//         return "Not frozen"
//     }
// }

// console.log(updateUser(car));

//   --13-masala--
// const person = {name:"Ali"};
// Object.seal(person);

// function addProperty(obj, key,value){
//     if (Object.isSealed(obj)) {
//         return "Cannot add new property"
//     } else {
//         obj[key] = value;

//         return obj;
//     }
// };

// console.log(addProperty(person,"age", 25));

//   --14-masala--
// const phone = Object.seal({
//     brand: "iPhone",
// });

// const notSealPhone = {
//     brand: "Samsung",
// };

// function isItSealed(obj) {
//     if (Object.isSealed(obj)) {
//         return "Sealed";
//     } else {
//         return "Not sealed";
//     }
// };

// console.log(isItSealed(phone));
// console.log(isItSealed(notSealPhone));

//   --15-masala--

// const book = { title: "Js Fundamentals", author:"Mirzo Aka"}

// function checkProperty (obj, key) {
//     return key in obj;
// }

// const result = checkProperty (book, "author");
// console.log(result);
