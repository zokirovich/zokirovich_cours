// FUNKSIYA TURLARI VA FUNCTION EXPRESSION
// Bu faylni brauzerda ochib, natijalarni Developer Tools > Console bo'limida ko'ring.

// "Hello, world!" - dasturlashni o'rganishda ko'p ishlatiladigan eng sodda salomlashuv.
// Bu maxsus JavaScript buyrug'i emas: oddiy matn (string) bo'lib, console.log orqali chiqariladi.
// console.log('Hello, world!')

// FUNKSIYA NIMA?
// Funksiya - ma'lum vazifani bajaradigan, qayta chaqirish mumkin bo'lgan kod bo'lagi.
// Funksiyani e'lon qilish uni yaratadi; chaqirish esa uning ichidagi kodni bajaradi.

// 1. FUNCTION DECLARATION (funksiya deklaratsiyasi)
// function             - funksiya yaratish uchun kalit so'z.
// sayHello             - funksiya nomi (identifier).
// ()                   - parametrlar yoziladigan qavslar; hozircha parametr yo'q.
// // {}                   - funksiya tanasi (body); bajariladigan kod shu yerda.
// function sayHello() {
// 	console.log('Salom!')
// }

// sayHello() // Funksiyani chaqirish (call/invocation); () kodni bajaradi.

// 2. FUNCTION EXPRESSION (funksiya ifodasi)
// Function expression - funksiya qiymatini hosil qiladigan ifoda.
// Bu yerda function ifodasi const bilan e'lon qilingan o'zgaruvchiga berilyapti.
// const greet = function (name) {
// 	// name - parametr (parameter): funksiya qabul qiladigan kirish qiymati.
// 	return `Salom, ${name}!`
// 	// return qiymatni funksiya tashqarisiga qaytaradi va funksiyani shu yerda tugatadi.
// }

// greet - funksiyani saqlayotgan o'zgaruvchi nomi.
// "Aziza" - argument (argument): chaqirish paytida parametrga berilgan haqiqiy qiymat.
// // greet("Aziza") chaqiruvi "Salom, Aziza!" qiymatini qaytaradi.
// const greeting = greet('Aziza')
// console.log(greeting)

// Yuqoridagi function expression anonim (anonymous), chunki function kalit so'zidan
// keyin alohida funksiya nomi yozilmagan. Unga greet o'zgaruvchisi orqali murojaat qilamiz.
// const sababli greet o'zgaruvchisiga keyin boshqa qiymatni qayta biriktirib bo'lmaydi.

// PARAMETR, ARGUMENT VA RETURN MISOLI
// const add = function (firstNumber, secondNumber) {
// 	// firstNumber va secondNumber - parametrlar.
// 	return firstNumber + secondNumber
// }

// const sum = add(3, 5) // 3 va 5 - argumentlar; qaytgan qiymat 8 bo'ladi.
// console.log("Yig'indi:", sum)

// Agar funksiya ichida return yozilmasa, funksiya odatda undefined qaytaradi.
// // console.log qiymatni konsolga chiqaradi, lekin o'zi natijani qaytarish uchun ishlatilmaydi.
// const showMessage = function () {
// 	return console.log('Bu xabar konsolga chiqarildi.')
// }
// const result = showMessage()
// console.log('showMessage qaytargan qiymat:', result) // showMessage qaytargan qiymat: undefined

// FUNCTION EXPRESSION CALLBACK SIFATIDA
// Callback - boshqa funksiyaga argument qilib uzatiladigan funksiya.
// const printName = function (name) {
// 	console.log(`Ism: ${name}`)
// }

// ;['Ali', 'Vali'].forEach(printName)
// // forEach massivning har bir elementi uchun printName callback funksiyasini chaqiradi.

// FUNCTION DECLARATION, FUNCTION EXPRESSION VA ARROW FUNCTION FARQI
// Function declaration:
// function multiplyByTwo(number) {
// 	return number * 2
// }

// Function expression:
// const multiplyByThree = function (number) {
// 	return number * 3
// }

// Arrow function (strelkali funksiya) - function expression yozishning qisqa sintaksisi:
// const multiplyByFour = number => {
// 	return number * 4
// }

// console.log(multiplyByTwo(2)) // 4
// console.log(multiplyByThree(2)) // 6
// console.log(multiplyByFour(2)) // 8

// Bir parametr bo'lsa, arrow functionda parametr qavslarini tashlab ketish mumkin.
// Bitta ifodani qaytaradigan arrow functionda {} va return ham qisqartiriladi.
// const square = number => number * number
// console.log(square(4)) // 16

// HOISTING (ko'tarilish) HAQIDA
// Function declaration nomi e'lon qilingan joyidan oldin ham chaqirilishi mumkin.
// Function expression esa const/let o'zgaruvchisi qiymat olgandan keyin chaqiriladi.
// const/let e'lonidan oldin murojaat qilish xatoga olib keladi.

// QISQA LUG'AT
// function       - funksiya yaratishga oid kalit so'z.
// expression     - qiymat hosil qiladigan ifoda.
// declaration    - nomli funksiya e'lon qilish usuli.
// identifier     - o'zgaruvchi yoki funksiya nomi.
// parameter      - funksiya ta'rifidagi kirish o'zgaruvchisi.
// argument       - funksiya chaqirilganda uzatiladigan qiymat.
// call/invocation- funksiyani nomi va () bilan ishga tushirish.
// body           - {} ichidagi funksiya kodi.
// return value   - return orqali tashqariga qaytarilgan natija.
// callback       - boshqa funksiyaga argument sifatida uzatilgan funksiya.
// anonymous      - function kalit so'zidan keyin o'z nomi yozilmagan funksiya.
// string         - matn qiymati; masalan, 'Hello, world!'.
// console.log    - qiymatni brauzer konsoliga chiqarish metodi.

// function
// Function declaration

// function sayHelloOne() {
// 	console.log('Birinchi functions')
// }
// sayHello() functionni chaqiryabmiz

// function sayHelloName(name) {
// 	console.log(`Salom, ${name}`)
// }

// sayHelloName('Shoxruh')
// sayHelloName('Shokirjon')
// sayHelloName('Saiakbar')

// return

// function sayReturn(a, b) {
// 	return a + b
// }
// return ni vazifa bu argumentlarni global qilib beradi functionda
// return bo`lmasa shu yerda menda undifined chiqadi
// const sayOut = sayReturn(1, 3)

// console.log(sayOut)
// Function Expression

// const sayHelloFunc = function (name, firstName) {
// 	return `Mening ismim ${name},Familyam ${firstName}`
// }
// const sayHelloFuncOut = sayHelloFunc('Shokirjon', 'Samandarov')
// console.log(sayHelloFuncOut)

// function exprationda function declarationni argument sifatida biror bir o`zgaruvchiga yuklab olib ishlatamiz

// Arrow Function

// const funcCalc = (a, b) => {
// 	return a + b
// }
// console.log(funcCalc) bunaqa yozsang argumentlarni yozib chiqazadi  = (a, b) => {
// 	return a + b
// } buni tug`ri ishlatish uchun biror bir o`zgaruvchiga yuklab shuni ishlatishimiz mumkin buladi

// const funcCalcOut = funcCalc(2, 3)
// console.log(funcCalcOut)

// arrow functionni figurali scope siz yozishni imkoni bor qachon unaqa yozsak bo`ladi.Arrow functionda figurali scopeni bir qatorli algaritm yozilgan bo`lsa ishlatishimiz mumkin bo`ladi
// Masalan:

const clcFunc = (a, b) => a + b
const clcFuncOut = clcFunc(1, 5)
console.log(clcFuncOut) // 6
