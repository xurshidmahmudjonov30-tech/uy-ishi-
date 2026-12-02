// // console.log("salom");
// // console.log("salom");
// // console.log("salom");
// // console.log("salom");
// // console.log("salom");

// // for (let i = 0; i <= 6; i++) {
// //   console.log(i);
// // }

// // let cars = ["tiko", "nexia", "matiz", "damas", "jiguli"];

// // for (let i = 0; i < cars.length; i++) {
// //   console.log(cars[i] + ` ${i + 1} - mashina`);
// // }

// let numbers = [10, 20, 15, 13, 17, 101, 100]; //[100, 400, 225, 169,]

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] % 2 === 0) {
//     console.log(numbers[i] + " - juft son");
//   } else {
//     console.log(numbers[i] + " - toq son");
//   }
// }



// let pupils = [
//   {
//     firstName: "Ali",
//     age: 20,
//   },
//   {
//     firstName: "Vali",
//     age: 10,
//   },
//   {
//     firstName: "Salim",
//     age: 18,
//   },
//   {
//     firstName: "G'ani",
//     age: 16,
//   },
//   {
//     firstName: "Toshmat",
//     age: 15,
//   },
// ];



// let yangiIsimlar = []

// let ismlar = ["Ziyod", "Firdavs", "Xurshid", "Gulchapchap"];

// for (let i = 0; i < ismlar.length; i++) {
//   console.log(ismlar[i] + "jon");
//   yangiIsimlar.push(ismlar[i] + "jon")
// }

// console.log(yangiIsimlar)

// // 1 - mashina tiko
// // 2 - mashina nexia
// // 3-mashina matiz



let pupils = [
    { firstname: "Ali", age: 20 },
    { firstname: "Vali", age: 17 },
    { firstname: "Salim", age: 18 },
    { firstname: "G'ani", age: 15 },
    { firstname: "Toshmat", age: 22 }
];

let katta = []; // 18 va undan kattalar
let kichik = []; // 18 dan kichiklar

for (let i = 0; i < pupils.length; i++) {
    if (pupils[i].age >= 18) {
        katta.push(pupils[i]);
    } else {
        kichik.push(pupils[i]);
    }
}

console.log("18 va kattalar:", katta);
console.log("18 dan kichiklar:", kichik);