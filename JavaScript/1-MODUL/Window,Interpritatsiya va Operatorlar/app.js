// Bugungi o`tiladigan darslarimiz JS ES6 da bular
// Window open
// Interpalatsiya
// Operatorlar

// Window open

// alert() ogohlantirish

// const isAccess = confirm('Are you abou 18 age?')
// console.log(isAccess)

// const isName = prompt('What is your name?')

// if (isName == 'Shokir') {
// 	console.log(true)
// } else {
// 	console.log(false)
// }

// prompt() dan kirgan ma`lumotlar string ma`lumot turi hisoblanadi. Unga number ma`lunmot turini berish uchun Number() funksiyasidan foydalanishimiz mumkin.

// prontga yoshingizni kiriting, agar yoshingiz 18+  dan katta bo`lsa bu sayt sizga kirishga ruhsat bersin, agae yoshingiz 18 va undan kichkina bo`lsa bu saytga kirishga ruxsat yo`q deb habar chiqarilsin.

// const isAge = Number(prompt('Siz nechi yoshdasiz?', ''))

// if (isAge > 18) {
// 	console.log('Siz bu saytda foydalanishingiz mumkun!')
// } else {
// 	console.log(
// 		'Siz bu saytdan foydalanishingiz uchun yoshingiz to`g`ri kelmaydi.',
// 	)
// }

// Nan ->

// Interpalatsiya

// CamelCase usli hisoblanadi

// const firstName = 'Shokir'
// const lastName = 'Samandarov'
// const age = 18

// console.log(`Mening ismim ${firstName} ${lastName} va men ${age} yoshdaman.`)
// // $ bu belgi bilan biz o`zgaruvchilarni string ichida ishlata olamiz. Bu usulga interpalatsiya deyiladi.

// console.log(
// 	'Mening ismim ' +
// 		firstName +
// 		' ' +
// 		lastName +
// 		' va men ' +
// 		age +
// 		' yoshdaman.',
// ) // Mening ismim Shokir Samandarov va men 18 yoshdaman.
// Bu usulga esa konkatinatsiya deyiladi.

// Operatorlar

// +,-,*,/,%,++,--,=,==,===,!=,!==,>,<,>=,<=,&&,||,!,?:

// const birthday = '2000'
// const currentYear = '2018'
// console.log(currentYear - birthday) // 18
// console.log(currentYear + birthday) // 20002018

// console.log(birthday + null) // 2000null
// console.log(birthday + undefined) // 2000undefined

// null bilan undifined ma`lumot turini string ma`lumot turiga qo`shilsa u qo`shilib ketadi
// const x = 5
// const y = 6
// decrement bu har sonni bittaga kamaytiradi
// Increment bu har sonni bittaga oshiradi\

// postfix

// x++
// y++
// console.log(x) // 5
// console.log(y) // 6

// Prefix

// ++x
// --y

// console.log(x) // 6
// console.log(y) // 7

// && va degan manoni bildiradi.Bu znak qachonki barcha qiymatlar true bo`lsa true deb qiymat qaytaradi

// const isMarried = true
// const isHaveChilds = true
// console.log(isMarried && isHaveChilds) // true

// || yoki degan ma`nono bildiradi. Bu znakda eng kamida bitta qiymat true qaytarsa javobni true deb qaytaradi

// const isMarried = true
// const isHaveChilds = false
// console.log(isMarried || isHaveChilds) // true

//					 Uyga vazifa:
// 1-) numberOfSeries nomli o’zgaruvchi yarating va unga “Nechta serial ko’rdingiz?” degan javobini qo’ying.

// 2-) seriesDB nomli object yasang va unga quydagi xususiyatlarni yozib chiqing:
// - count - bu yerga birinchi savoldagi javob qo’yilish kerak.
// - series- bu yerga bo’sh object yozing.
// - actors - bosh object joylang.
// - genres - bu yerga bo’sh massiv joylang
// - privat - bu yerda boolean ma’lumot turi bo’lishi kerak, boshlang’ich qiymat false bo’lsin.

// 3-) Foydalanuvchiga ushbu savolni ikki marotaba bering:
// - “Oxirgi ko’rgan serialingiz?”
// - “Nechi baxo berasiz?”
// Ushbu savollardagi javobni o’zgaruvchilarga joylashtirishingiz kerak.
// Javoblarni series objectga quyidagi formatda joylang:
// series: {
// 	“Ahmad ibn Hanbal”: “10”,
// 	“Umar ibn Hattob”: “10”
// }

// const names = 'Ali'
// const age = 18
// // " " + shularni qatnashtirgan holda log ishlatish
// // console.log('Meing ismim ' + names + ', mening yoshim ' + age)

// console.log(`Mening ismim ${names}, mening yoshim ${age}`)

// Operators

// +,-,*,/,--,++,=,==,===,||,&&
