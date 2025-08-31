//** ობჯეცტ */
//obieqtSi დამატება  დასახელების
// const object1={
//     name: "mari",
//     age: 35,
// }

// object1.muxiz="pop"
// console.log(object1)



//wწაშლა

// const object1={
//     name: "mari",
//     age: 35,
// }

// delete object1.age
// console.log(object1)


// const object1={
//     name: "mari",
//     age: 35,
// }

// delete object1.age
// console.log(object1)


// let user = {};
// user.name="mako"
// user["mari mari"]=6
// let beqa="mariii"
// user[beqa]=8


// console.log(user)




// აქ, ცვლადი keyშეიძლება გამოითვალოს შესრულების დროს ან დამოკიდებული იყოს მომხმარებლის მიერ შეყვანილ მონაცემებზე. შემდეგ კი მას ვიყენებთ თვისებაზე წვდომისთვის. ეს დიდ მოქნილობას გვაძლევს.

// მაგალითად: aq wertilovani gmaoTvla არ მუშაობს user.k

// let k =prompt("ჩაწერე რომელ თვისებაზე გინდა წვდომა")
// let user = {
//   name: "John",
//   age: 30
// };

// alert(user[k])




// let f=prompt("Csfdf")

// let bag = {
//     [f]:5
  
// };

// alert(bag.c ); // 5 if fruit="apple"



//სახელი შემოკელბა
// function makeUser(name, age) {
//   return {
//     name, // same as name: name
//     age,  // same as age: age
//     // ...
//   };
// }

// თვისებებიის სახელზბზე შეზღუდვა არ გვაქვს, მაგ let, return სხვა ტიპები ავტომატურად გარდაიქმნება სტრიქონებად.


// let user = { name: "John", age: 30 };

// alert( "age" in user ); // true, user.age exists
// alert( "blabla" in user ); // false, user.blabla doesn't exist


// obieqts rom gadavuaroT
// let user = {
//   name: "John",
//   age: 30,
//   isAdmin: true
// };

// for (let key in user) {
//   // keys
//   alert( key );  // name, age, isAdmin
//   // values for the keys
//   alert( user[key] ); // John, 30, true
// }