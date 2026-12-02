// O`zgaruvchilar

// O`zgaruvchilar js da uchta bo`ladi bular
// var bu eski o`zgaruvchi hisoblanadi - buni o`zgaruvchan o`zgaruvchi deb atashadi
// let bu yangi o`zgaruvchi hisoblanadi - buni o`zgaruvchan o`zgaruvchi deb atashadi
// const bu esa o`zgarmas o`zgaruvchi hisoblanadi - buni o`zgarmas o`zgaruvchi deb atashadi

// Masalan:
var ism = 'Ali'
ism = 'Vali'
// Bunda ism o`zgaruvchisiga yuklangan ism = "Ali" bu yozilishdan keyin ism o`zgaruvchisiga yangi qiymat berildi va ism = "Vali" deb o`zgardi.
console.log(ism)

// var o`zgaruvchisi global scope da ishlaydi va uni qayta e`lon qilish mumkin. let o`zgaruvchisi esa block scope da ishlaydi va uni qayta e`lon qilish mumkin emas. const o`zgaruvchisi ham block scope da ishlaydi va uni qayta e`lon qilish mumkin emas, shuningdek uning qiymati ham o`zgarmas bo`ladi.
// TDZ muhiti bilan qaraganda
// var TDZ (o`lik muhit deb ataladi) ga kirmaydi, let va const esa TDZ ga kiradi. TDZ ga kirgan o`zgaruvchilarni ishlatish mumkin emas, chunki ular hali e`lon qilinmagan hisoblanadi.

// var bilan let farqini scope orqali ko`rib chiqamiz

let a = 10
console.log(a) // 10

console.log(b) // Undefined, chunki b o`zgaruvchisi var bilan e`lon qilingan va hoisting qilinadi, lekin uning qiymati hali berilmagan.
var b = 20

// scope bilan farqini ko`rish uchun quyidagi misolni ko`rib chiqamiz:

{
	const name = 'Shokir'
}

console.log(name) // ReferenceError: name is not defined, chunki name o`zgaruvchisi block scope da e`lon qilingan va tashqarida ishlatilishi mumkin emas.

{
	var fullName = 'Shokirjon'
}
console.log(fullName) // 'Shokirjon' bunda var o`zgaruvchisi block scope da e`lon qilingan bo`lsa ham, u global scope da ishlaydi va tashqarida ishlatilishi mumkin.
