// Uyga vazifa

// 1-) Serial haqida bergan savollarimizni kodini optimillashtirish.

// 2-) Foydalanuvchi bizni savollarimizni bo’sh qoldirmasligi kerak va cancel
// tugamni bosgan taqdirda ham biz savollarni qayta qayta berishimiz kerak, javob bermagunga qadar. Ushbu vazifa tsikl yordamida qilinadi.

// 3-) Shartli operator yordamida foydalanuvchi ko’rgan seriallar sonin tekshirib agar u 5 dan kam serial ko’rgan bo’lsa unga consolega “Kam serial ko’ripsiz” xabarni ko’rsatishimiz kerak, agarda 5 va 10 oralig’ida ko’rgan bo’lsa “Siz classik tamoshabin ekansiz” deyishimiz kerak, agarda 10 dan ziyod ko’rgan bo’lsa “Siz serialchi zvezda ekansiz” yozuv chiqarishimiz kerak.

const numberOfSeries = +prompt('Nechta serial ko’rdingiz?')

const seriesDB = {
	count: numberOfSeries,
	series: {},
	actors: {},
	genres: [],
	privat: false,
}

for (let i = 0; i < count; i++) {
	const userA = prompt(`Oxirgi ko’rgan serialingiz? ${i}`)
	const userB = prompt(`Nechi baxo berasiz? ${i}`)

	if (userA != null && userB != null && userA !== '' && userB !== '') {
		seriesDB[userA] = userB
	} else {
		i--
	}
}

if (seriesDB.count < 5) {
	console.log('Siz kam seryal ko`ribsiz')
} else if (seriesDB.count > 5 && seriesDB.count <= 10) {
	console.log('Siz klassik  tamoshabin ekansiz!')
} else {
	console.log('Siz serialchi zvezda ekansiz')
}
console.log(seriesDB)
// const userC = prompt('Oxirgi ko’rgan serialingiz?')
// const userD = prompt('Nechi baxo berasiz?')

// seriesDB.series[userA] = userB
// seriesDB.series[userC] = userD

// console.log(seriesDB)
