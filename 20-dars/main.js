// let arr = ["olma", "anor", "behi", "uzum"];

// arr.push("xurmo"); arr ni oxiriga qo'shadi
// arr.unshift("1"); arr ni boshiga qo'shadi
// console.log(arr);

// arr.pop(); arr ni oxiridan olib tashlaydi

// console.log(arr);

// arr.shift(); arr ni boshidan olib tashlaydi

// console.log(arr);

// let arr = ["olma", "anor", "behi", "uzum"];

// let x = arr.concat("salom");
// let x = arr.includes("anor");
// let x = arr.slice(0, 1);
// let x = arr.splice(1, 3);

// console.log(x);
// console.log(arr);

// let arr = ["olma", "anor", "behi", "uzum"];

// arr.map(function (meva) {
//   console.log(`<li>${meva}</li>`);
// });
// =================================================
let users = [
  {
    firstName: "Ali",
    lastName: "Brown",
    parol: 111,
  },
  {
    firstName: "John",
    lastName: "Doe",
    parol: 222,
  },
  {
    firstName: "Izzatbek",
    lastName: "Hakimov",
    parol: 333,
  },
  {
    firstName: "Shohrux",
    lastName: "Teshaboyev",
    parol: 444,
  },
];

users.map(function (s) {
  if (s.parol === 333) {
    console.log(s.firstName);
  }
});

// prompt dan qaysi userni paroli terilsa shuni ismi va familyasi chiqsin
