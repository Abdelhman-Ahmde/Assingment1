// Q1 
// function convertToNum(str){
//     let toNum = Number(str) + 7
//     return toNum
// } 
// console.log(convertToNum("567"));
//================================
//Q2
// function checkValue(value) {
//   if (!value) {
//     return "Invalid";
//   }
//   else{
//     return "Valid";
//   }
// }
// console.log(checkValue(null));

//================================
//Q3
// for (let i = 0; i <= 10 ; i++) {
// if(i % 2 === 0){
//     continue;
// }
// console.log(i);
// }
//================================
//Q4
//  function filter(arr){
//     let evenNum = arr.filter(function(N){
//         return N % 2 == 0
//     })
//     return evenNum
//  }
// console.log(filter([1,2,3,4,5,6,7,8,9,10]));
//================================
//Q5
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];

// const merged = [...arr1, ...arr2];

// console.log(merged); 
//================================
//Q6
// function whatDay(num) {
//   switch (num) {
//     case 1:
//       return "Sunday";
//     case 2:
//       return "Monday";
//     case 3:
//       return "Tuesday";
//     case 4:
//       return "Wednesday";
//     case 5:
//       return "Thursday";
//     case 6:
//       return "Friday";
//     case 7:
//       return "Saturday";
//     default:
//       return "Invalid num";
//   }
// }

// console.log(whatDay(2));
//================================
//Q7
//  function lengthOfString(arr){
//     let length = arr.map(function(str){
//         return str.length;
//     })
//     return length
//  }
// console.log(lengthOfString(["a","ab","abc","abcefd"]));
//================================
//Q8
// function checkDivisible(num) {
//   if (num % 3 === 0 && num % 5 === 0) {
//     return "Divisible by both";
//   }
//   else {
//     return "Not divisible by both ";
//   }
// }

// console.log(checkDivisible(30));
//================================
//Q9
// const square = (num) => num * num;

// console.log(square(5));
//================================
//Q10
// function personalData(data){
//     const {name , age} = data;
//   return `${name} is ${age} years old`;
// }
// const person = {name:"Abdelrhman",age:22}
// console.log(personalData(person));

//================================
//Q11
// function sumNums(...num){
//     let sum = 0
//     for (let i = 0; i < num.length; i++) {
//         sum+=num[i]
//     }
//     return sum
// }
// console.log(sumNums(1,2,3,4,10));
//================================
//Q12
// function message() {
//   return new Promise((resolve)=>{
//         setTimeout(() => {
//             resolve("Success");
//         }, 3000);
//   })
// }

// message().then((message) => {
//   console.log(message); 
// });
//حل تاني
    // setTimeout(() => {
    //     const message = Promise.resolve("Success")
    //     Promise.all([message]).then((message)=>console.log(message))
    // }, 3000);
//================================
//Q13
// function findLargest(arr) {
//     let max = Math.max(...arr)
//   return max;
// }

// console.log(findLargest([1, 3, 7, 15, 4])); 
//================================
//Q14
// function getKeys(obj) {
//   return Object.keys(obj);
// }

// const user = { name: "John", age: 30 };

// console.log(getKeys(user));
//================================
//Q15
// function splitToWords(words) {
//   return words.split(" ");
// }

// const str = "The quick brown fox";

// console.log(splitToWords(str)); 
//================================
