// switch case usuli

// switch (shart) {
//   case (qiymati) : chiqadigan
//   } shrt -> true

// const num = +prompt('Hafta kunini son orqali kiriting: ')

// switch (num) {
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
// 		console.log('Bunday hafta kuni mavjud emas')
// }

// 18 yoshdan katta bo`lsa u balog`ot yoshiga yetgan hisoblanadi, 18 yoshdan kichik bo`lsa u balog`ot yoshiga yetmagan hisoblanadi.

const age = +prompt('Yoshingizni kiriting: ')

switch (true) {
	case age >= 18 && age <= 100:
		console.log('Siz bolag`ot yoshiga yetkansiz')
		break
	case age >= 0 && age < 18:
		console.log('voyaga yetmagansiz ')
		break
	default:
		console.log('Bunday yosh mavjud emas!!!')
}
