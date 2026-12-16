// Methods
//  Methods vs Propoty bularning nima farqi boladi
// Methods bu function deyiladi yani orqasida() scope ochilib yopiladi
// Quyidagi methodlar mavjud JS ES6 tida
//
// String methods
// 1. charAt() - berilgan indexdagi harfni qaytaradi
// 2. charCodeAt() - berilgan indexdagi harfning unicode qiymatini qaytaradi
// unicode qiymati harfning raqamli ekvivalentini beradi Masalan: "A" harfining unicode qiymati 65 ga teng
// 3. concat() - berilgan stringlarni birlashtiradi
// 4. endsWith() - berilgan stringning oxiri berilgan substring bilan tugashini tekshiradi
// 5. includes() - berilgan stringning ichida berilgan substring mavjudligini tekshiradi
// 6. indexOf() - berilgan substringning stringdagi birinchi indexini qaytaradi
// substring nima? Substring bu stringning ichidagi kichikroq stringni anglatadi

// Methodslarni ko`rib chiqamiz
// const str = 'Hello, World!'

// console.log(str.charAt(0)) // H
// console.log(str.charCodeAt(0)) // 72
// console.log(str.concat(' How are you?')) // Hello, World! How are you?
// console.log(str.endsWith('!')) // true
// console.log(str.includes('World')) // true
// console.log(str.indexOf('World')) // 7

// courseni ichida o`rgatadigan methodslar

const worldText = 'HelloWorld'

// Proporty bilan Method
// length bu proporty hisoblanadi

console.log(worldText.length)

// Methods
console.log(worldText.charAt(0))
console.log(worldText[0])
// charAt() - methodida indexsni 0 dan hisoblab ketadi shuning uchun 0 ni kiritsam H belgisi chiqadi.

// charAtCodeAt() -> bu ACII dagi codeni chiqazib beradi menga shu harfni ichida turgani uchun

// console.log((worldText[1] = 'A'))
// console.log(worldText)

// harflarni kotta harfllar bilan ishlash
console.log(worldText.toUpperCase())
console.log(worldText.toLowerCase())

// kesish methodi
console.log(worldText.slice(0, 4)) // Hell
console.log(worldText.slice(0, -4)) // HelloW
// slice da ma`lumot quyidagicha bo`ladi slice(0, 4) 0 chi indexdan 3-gacha oladi ya`ni Hell ni oladi javob ta`riqasida
// passworda ishlash

// trim -> methods bu bo`shliqlarni olib tashlash methodi hisoblanadi
const password = '             sjndvjsdvlksmdv               '
console.log(password.trim()) // trim bu boshliqlarni olib tashlash uchun ishlatiladi

console.log(password.trimStart()) // trimStart() - boshidagi boshliqlarni olib tashlash uchun ishlatiladi

console.log(password.trimEnd()) // trimEnd() - bunda esa ohiridagi boshliqlarni olib tashlash uchun ishlatiladi

// Number methods

const numbers = 12.2

console.log(Math.round(numbers)) // bu sonni yaxlitlab eng yaqin songa aylantirb beradi

console.log(Math.floor(numbers)) // bu sonni butun qilib beradi

const textPixsel = '245.25px'
console.log(
	'String ma`lumot turining butun ma`lumot turiga o`girib beradi',
	parseInt(textPixsel),
)
console.log(
	'String ma`lumot turidagi sonni son ko`rinishiga olib kelib beradi:',
	parseFloat(textPixsel),
)
