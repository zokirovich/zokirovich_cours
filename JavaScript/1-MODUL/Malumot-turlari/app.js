// Ma`lumot turlari

// Ma`lummot turinin aniqlash uchun typeof operatoridan foydalanamiz
// #typeof
let a = 15
console.log(typeof a) // number
// #Number - ma`lumot turi
let age = 25
console.log('Age:', age)

// #String - ma`lumot turi
// String ma`lumot turi qo`shtirnoq ("") bilan ishlatiladi.
let names = 'John'
console.log('Name:', names)

// #boolean
// Boolean ma`lumot turini qiymatlari true va false dan tashkil topadigan ma`lumot turi hisoblanadi

let isStudent = true
let value
if (isStudent) {
	value = 'Ha, bu talaba'
} else {
	value = 'Yo`q, bu talaba emas'
}
console.log('Bu ta`laba studentmi:', value)

// #Null va Undefined ma`lumot turlari
// NUll ma`lumot turi qiymati yo`qligini bildiradi. Null qiymatni o`zgaruvchiga berish orqali o`zgaruvchi qiymatga ega bo`lmaydi.
let myVar = null
console.log('myVar:', myVar) // null

// #Undefined ma`lumot turi qiymatga ega bo`lmagan o`zgaruvchini bildiradi. O`zgaruvchi e`lon qilingan, lekin unga qiymat berilmagan bo`lsa, u undefined qiymatga ega bo`ladi.
let myVar2
console.log('myVar2:', myVar2) // undefined

// #Object ma`lumot turi
// Object ma`lumot turi bir nechta qiymatlarni bitta o`zgaruvchida saqlash imkonini beradi. Object ma`lumot turi kalit-qiymat juftliklaridan tashkil topgan.

// Object ichiga nimalar kiradi
//  1. Array - massiv
//  2. Function - funksiya
//  3. Object - ob`ekt
// 	4. Date - sana
//  5. RegExp - regulyar ifoda
//  6. Error - xatolik

// Object ma`lumot turini yaratish uchun quyidagi sintaksisdan foydalanamiz
// let objectName = {
// 	key1: value1,
// 	key2: value2,
// 	key3: value3
// }

let objectName = {
	key1: 'value1',
	key2: 'value2',
	key3: 'value3',
}
console.log('Object:', objectName.key1) // value1
console.log('Object:', objectName.key2) // value2

// Object bu biror bir insonni tasvirlab beradigan ma`lumot turi hisoblanadi. Masalan, insonning ismi, yoshi, jinsi, manzili va boshqa ma`lumotlar ob`ekt sifatida saqlanishi mumkin.

// Objectni formulasi
// proporty: value (xsusiyat: qiymat)

const personSasha = {
	name: 'Sasha',
	age: 25,
	gender: 'male',
	hobby: ['reading', 'traveling', 'swimming'],
	myLiveSport: {
		sport: 'football',
		team: 'Real Madrid',
		age: 10,
	},
}

console.log('Person: ', personSasha.name) // Sasha
console.log('Person: ', personSasha.age) // 25
console.log('Person: ', personSasha.gender) // male
console.log('Person: ', personSasha.hobby) // ['reading', 'traveling', 'swimming']
console.log('Person: ', personSasha.myLiveSport.sport) // football
console.log('Person: ', personSasha.myLiveSport.team) // Real Madrid
console.log('Person: ', personSasha.myLiveSport.age) // 10

// Array ma`lumot turi
// Array ma`lumot turi bir nechta qiymatlarni bitta o`zgaruvchida saqlash imkonini beradi. Array ma`lumot turi indekslar orqali qiymatlarni saqlaydi.

const myArray = ['apple', 'banana', 'cherry', 'date', 'elderberry']
console.log('Array:', myArray[0]) // apple
console.log('Array:', myArray[1]) // banana
console.log('Array:', myArray[2]) // cherry
console.log('Array:', myArray[3]) // date
console.log('Array:', myArray[4]) // elderberry

console.log('Array type:', typeof myArray) // object

// sybol ma`lumot turi
// Symbol ma`lumot turi yagona va o`zgarmas qiymatlarni yaratish uchun ishlatiladi. Symbol ma`lumot turi yangi qiymat yaratish uchun ishlatiladi va har bir symbol yagona bo`ladi.

// Dasturlashda son 0 dan boshlanadi. Shuning uchun sonlar 0 dan boshlanadi. Masalan, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 sonlari mavjud.

// Symbol ma`lumot turini

// Symbol ma`lumot turini solishtirib ko`ramiz uchlik operator yordamida (===)

const symbol1 = Symbol('id')
const symbol2 = Symbol('id')

console.log(symbol1 === symbol2) // false

// Nega bunaqa bo`lishini tushuntirib beramiz. Symbol ma`lumot turi har bir yangi qiymat yaratishda yangi va yagona qiymat yaratadi. Shuning uchun symbol1 va symbol2 qiymatlari bir xil bo`lsa ham, ular turli qiymatlar hisoblanadi.
// Masalan: Ikkita erkak odamning ismi Vali bo`lsa ularni qayerdan ajratishimiz mumkin bo`ladi ularning JSHIR dan ajratishimiz mumkin bo`ladi. Shuning uchun shu ma`lumotlarini symbol ma`lumot turida saqlashimiz mumkin bo`ladi.

// Array bu object ma`lumot turiga kiradigan ma`lumot turi hisoblanadi. Array ma`lumot turi indekslar orqali qiymatlarni saqlaydi. Array ma`lumot turini yaratish uchun quyidagi sintaksisdan foydalanamiz.

const maArray = ['apple', 'banana', 'cherry', 'date', 'elderberry']
console.log(myArray[0]) // apple

// chunki dasturlashda sonlar 0 dan boshlanishi uchun shunaqa javob chiqarib beradi bizgaz,Massivlar (to`tburchak [] ) orqali ishlatiladi.
