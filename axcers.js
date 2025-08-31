// შექმენით ცარიელი ობიექტი user.
// დაამატეთ თვისება nameმნიშვნელობით John.
// დაამატეთ თვისება surnameმნიშვნელობით Smith.
// nameშეცვალეთ -ის მნიშვნელობა Pete.
// nameობიექტიდან ქონების ამოღება .

// const objerct1={}
// objerct1.name= "John"
// objerct1["surname"]='Smith'
// objerct1.name="Pete"
// delete objerct1.name

// console.log(objerct1)




// დაწერეთ ფუნქცია isEmpty(obj), რომელიც დააბრუნებს true, თუ ობიექტს არ აქვს თვისებები, falseწინააღმდეგ შემთხვევაში
// const obj ={}

// function isEmpty(obj){
//     for( let key in obj){
//         return false
//     }
//     return true


// }

// console.log(isEmpty(obj))






// დაწერეთ კოდი ყველა ხელფასის შესაჯამებლად და შეინახეთ ცვლადში sum. ეს კოდი 390ზემოთ მოცემულ მაგალითში უნდა იყოს.

// თუ salariesცარიელია, მაშინ შედეგი უნდა იყოს 0.
// let salaries = {
//   John: 100,
//   Ann: 160,
//   Pete: 130
// }

// let sum=0;
// function sum1(salaries){
//     for(let key in salaries){
//         sum += salaries[key]
//     }
// return sum

// }

// console.log(sum1(salaries))




// let obj = {
//   width: 200,
//   height: 300,
//   title: "My menu"
// };

// გთხოვთ გაითვალისწინოთ, რომ multiplyNumericარაფრის დაბრუნება საჭირო არ არის. მან ობიექტი ადგილზე უნდა შეცვალოს.

// P.S. გამოიყენეთ typeofაქ რიცხვის შესამოწმებლად.


// function multiplyNumeric(obj) {
//   for (let key in obj) {
//     if (typeof obj[key] == 'number') {
//       obj[key] *= 2;
//     }
//     return obj
//   }
// }
// console.log(multiplyNumeric(obj))




const obj={
    name:"mari"
}
let s=obj.name
let x=s
console.log(x==s)

