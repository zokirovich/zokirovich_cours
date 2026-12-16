// Shartli operatorlar

// if else dan foydalanib sfetaforni chirog`idan mashinani qo`zgalishini tsiklini yozib chiqishim kerak boladi

// const trafficLight = prompt('Sfitaforning rangini kiriting!!!')
// if (trafficLight == 'red') {
// 	console.log('Stop!')
// } else if (trafficLight == 'yelllow') {
// 	console.log('Prepare!')
// } else if (trafficLight == 'green') {
// 	console.log('Goo!')
// } else {
// 	console.log('Bunaqa rang svetaforda mavjud emas!!!')
// }

// Shu yerda men +promt(' ',' ') nima ?

// + belgisi bu Number functionni ishlatyabsan degan ma`noni anglatadi
// (" ", " ") promt ni ichida gi ikkita kiritadigan ma`lumot joyi esa nimaligini ko`rib chiqamiza?
// " " 1-si bu savol tariqasida ishlatiladi
// " " 2-si esa default qiymatni kiritib ishlatishimiz uchun ishlatiladi.

// 18 yoshga teng va undan kattalar uchun ruxsat beradigan sikl yaratish masalasi

// const isAge = +prompt('Yoshingizni kiriting', '18')
// if (isAge < 18) {
// 	console.log('Sizga web saytga kirish taqiqlanadis!!!')
// } else if (isAge >= 18) {
// 	console.log('Web saytimizga hush kelibsiz.')
// }

// == bilan === taqqoslashning farqini ko`rib chiqamiz

// const age = '18'
// if (age == 18) {
// 	console.log(true)
// } else {
// 	console.log(false)
// }

// javob true bo`ladi

// const ageString = '18'
// if (age === 18) {
// 	console.log(true)
// } else {
// 	console.log(false)
// }
// Javob false

// Bu yerda ikkilik tenglik (==) va uchlik tenglik (===)ning farqi == tenglikda faqat qiymatlar solishtiradilar (===) uchlik tenglikda esa qiymat va ma`lumot turini ham solishtirishadi
// ======================================================================
// switch...case bitta o'zgaruvchining qiymatini bir nechta variant bilan solishtiradi va qaysi biriga teng chiqsa, o'shaning kodini bajaradi.

// Buni ko'p if...else if yozish o'rniga ishlatiladigan, tartibliroq usul deb tushunsangiz bo'ladi.

// const isAgeSwitch = 18
// switch (true) {
// 	case isAgeSwitch < 18:
// 		console.log('Siz bu saytga kirishingiz mumkin emas.')
// 		break
// 	case isAgeSwitch >= 18:
// 		console.log('Hush kelibsiz!!!')
// 		break
// 	default:
// 		console.log('Bunday sonni men tanimiman')
// }

// Bundan kelib chiqadi ki agar ma`lumot promt bilan kiritilgan bo`lsa switchni ichiga o`zgaruvchini beramiz, agar caseni ichiga tsikl yozish kerak bo`lsa switchni ichiga true beriladi

// const weekDays = +prompt('Haftan kunini son bilan kiritng(1-7)gacha', '1')
// switch (weekDays) {
// 	case 1:
// 		console.log('Dushanba')
// 		break
// 	case 2:
// 		console.log('Seshanba')
// 		break
// 	case 3:
// 		console.log('Chorshanba')
// 		break
// 	case 4:
// 		console.log('Payshanba')
// 		break
// 	case 5:
// 		console.log('Juma')
// 		break
// 	case 6:
// 		console.log('Shanba')
// 		break
// 	case 7:
// 		console.log('Yakshanba')
// 		break
// 	default:
// 		console.log('Bunday kun mavjud emas!!!')
// 		break
// }

// Tsikl  3 xil usuli mavjud

// 1. while tsikli
// 2. do...while tsikli
// 3. for tsikli

// let i = 0
// console.log(i + 1)
// i = 1
// console.log(i + 1)
// i = 2
// console.log(i + 1)
// i = 3
// console.log(i + 1)

// shuni biz avalgi darslilarimizda sonni birga oshirish uchun shunaqa ish bilan oshirganmiz hozr esa biz while tsikli yordamida uni korib chiqamiz

// let i = 0
// while (i < 5) {
// 	++i
// 	console.log(i)
// }

// while siklingin formulasi quyidagicha bo`lib chiqadi
// while(true) {
//   algortm
// }

// while ichidagi sharti true bo`lsa shart bajariladi agar while ichidagi shart false bo`lsa u shart bajarilmaydi

// let j = 5
// do {
// 	++j
// 	console.log(j)
// } while (j < 5)

// do while siklining while siklidan farqi eng kamida bir marotaba javob chiqarib berishida hisoblandadi

// while va do while siklini cheksiz aylantirish uchun shrti true bo`lsa kifoya hisoblanadi

// let i = 0
// while (true) {
// 	i++
// 	console.log(i)
// }

// let i = 0
// for (i = 1; i <= 6; i++) {
// 	console.log(i)
// }

// son ikkiga borganda break

// let j = 1

// for (j = 1; j <= 10; j++) {
// 	if (j <= 2) {
// 		console.log(j)
// 	}
// }
