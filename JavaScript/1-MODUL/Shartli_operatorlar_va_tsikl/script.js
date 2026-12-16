// Window ko`rinishi

// alert()
// alert('Error') // ogohlantirish uchun ishlatiladi
// prompt()
// const isAge = +prompt('Siznign yoshingiz nechida','18')
// console.log(typeof isAge)

// if (isAge < 18) {
// 	console.log('Sizga bu web saytga kirish taqiqlanadi!!!')
// } else if (isAge >= 18) {
// 	console.log('Hush kelibsiz!!!')
// }

// prompt('Savol berish uchun ishlatiladi', 'default qiymat uchun ishlatildi')

// promptga kiritilagan xar qanday number ya`ni raqam kiritilsa string ko`rinishiga o`tib qoladi
// Number function bor uning qiskartma qilib yozish uchun (+) belgisidan foydalanamiz

// confirm() - tastiqlash

// const messeges = confirm('Cursera saytidan siz sertifikatga ogamisz')
// console.log(messeges)
// // confirm -> true, false qiymat olib bilaman
// if (messeges == true) {
// 	alert(
// 		'Siz ushbu web saytga courseraddan olgan ssertifikatlaringizni kiritishingiz mumkun!',
// 	)
// } else {
// 	alert('Siz courseradan sertifikat olib keling!')
// }

// Operatorlar
// Interpretatorlar

let x = 6
// let y = 7

// postfix
// x++
// console.log(x++) // 6
// console.log(x) // 7
// console.log(x) // 7

// console.log(x) // 7
// y++
// console.log('postfix:', y++) //6
// console.log(x)
// profix
// ++x
// ++y

// console.log('profix:', ++y) //7

console.log(++x) // 7
