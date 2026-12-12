export type IconKey = 'hand' | 'bloom' | 'bud' | 'leaf' | 'drop' | 'cup';
export type ServiceGroup = 'pijat' | 'terapi' | 'perawatan';

export interface Branch {
	id: 'cabang-1' | 'cabang-2';
	code: '01' | '02';
	label: string;
	area: string;
	areaPending?: boolean;
	addressSummary: string;
	addressNote: string;
	hoursNote: string;
	/** Nomor format internasional tanpa tanda + atau angka 0 di depan, misal 628133257519. */
	whatsapp: string;
	phoneDisplay: string;
	mapsUrl: string;
}

export interface Service {
	id: string;
	name: string;
	icon: IconKey;
	group: ServiceGroup;
	summary: string;
	/** Estimasi durasi bila sudah ditetapkan cabang, null bila menyesuaikan sesi. */
	duration: string | null;
	/** Tarif rupiah penuh sesuai daftar harga klien, null bila menyesuaikan cabang. */
	price: number | null;
	featured?: boolean;
}

export interface GalleryItem {
	id: string;
	title: string;
	caption: string;
	alt: string;
	src: string;
	width: number;
	height: number;
	/** 'cover' untuk foto lanskap lebar, 'vignette' untuk foto detail di dalam mat passe-partout. */
	presentation: 'cover' | 'vignette';
}

export interface Testimonial {
	quote: string;
	name: string;
	branchLabel?: string;
}

export interface Reason {
	numeral: string;
	icon: IconKey;
	title: string;
	text: string;
}

export interface Step {
	numeral: string;
	title: string;
	text: string;
}

export const formatPrice = (n: number | null): string =>
	n === null ? 'Tanya admin' : `Rp${n.toLocaleString('id-ID')}`;

export const site = {
	name: 'Tiyan Massage',
	city: 'Semarang',
	title: 'Tiyan Massage Semarang | Pijetan Kenceng, Ora Njarem (2 Cabang)',
	description:
		'Terapi pijat tradisional Jawa, body massage, shiatsu, refleksi, bekam, kerokan, dan totok wajah di dua cabang Semarang. Tarif transparan dan reservasi via WhatsApp.',
	/** Isi dengan path PNG transparan resmi Semarang jika ingin mengganti emblem vektor teratai. */
	customLogoSrc: '' as string,
	nav: [
		{ label: 'Tentang Kami', href: '#tentang' },
		{ label: 'Menu & Tarif', href: '#layanan' },
		{ label: 'Suasana', href: '#galeri' },
		{ label: 'Cabang Semarang', href: '#cabang' },
	],
};

export const branches: Branch[] = [
	{
		id: 'cabang-1',
		code: '01',
		label: 'Cabang 1',
		area: 'Jatingaleh, Semarang',
		addressSummary: 'Kawasan Jatingaleh, Semarang',
		addressNote: 'Detail nomor jalan & titik tepat dikirim admin saat konfirmasi jadwal',
		hoursNote: 'Buka setiap hari (jam sesi dikonfirmasi admin via WhatsApp)',
		whatsapp: '628133257519',
		phoneDisplay: '0813-3257-519',
		mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tiyan+Massage+Jatingaleh+Semarang',
	},
	{
		id: 'cabang-2',
		code: '02',
		label: 'Cabang 2',
		area: 'Semarang (Cabang Kedua)',
		areaPending: true,
		addressSummary: 'Wilayah Semarang',
		addressNote: 'Nama area lengkap & detail jalan dikirim admin saat konfirmasi jadwal',
		hoursNote: 'Buka setiap hari (jam sesi dikonfirmasi admin via WhatsApp)',
		whatsapp: '6282241243959',
		phoneDisplay: '0822-4124-3959',
		mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tiyan+Massage+Semarang',
	},
];

export function waText(branch: Branch, serviceName?: string): string {
	const topic = serviceName ? `layanan ${serviceName}` : 'sesi pijat';
	return `Halo Admin Tiyan Massage (${branch.label}), saya ingin reservasi ${topic}. Apakah hari ini atau besok ada jadwal yang tersedia?`;
}

export function waLink(branch: Branch, serviceName?: string): string {
	return `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(waText(branch, serviceName))}`;
}

export const hero = {
	kicker: 'Pijat tradisional & perawatan tubuh · Dua cabang di Semarang',
	headlineMain: 'Pijetan kenceng,',
	headlineAccent: 'ora njarem.',
	gloss:
		'Tekanan tangan terapis terasa mantap saat mengurai otot yang kaku, tanpa menyisakan rasa nyeri atau memar keesokan harinya.',
	sub: 'Untuk badan yang pegal sehabis bekerja, perjalanan jauh, atau kurang istirahat. Pilih cabang Semarang terdekat, tentukan tekanan sesuai kenyamanan Anda, dan beristirahat di ruang terapi yang tenang serta tertutup.',
	primaryCta: { label: 'Reservasi via WhatsApp', href: '#cabang' },
	secondaryCta: { label: 'Lihat Menu & Tarif', href: '#layanan' },
	highlights: [
		{ label: 'Rentang tarif jelas', value: 'Rp50.000 s.d. Rp130.000' },
		{ label: 'Kehadiran lokal', value: '2 Cabang di Semarang' },
		{ label: 'Kenyamanan ruang', value: 'Tertutup & terjaga privasinya' },
	],
	mainPhoto: {
		src: '/photos/terapi-wajah-wide.jpg',
		alt: 'Terapis Tiyan Massage memijat pelipis dan kening tamu yang berbaring rileks',
		width: 723,
		height: 260,
		caption: 'Totok wajah & relaksasi kepala dengan tekanan jari bertahap.',
	},
	detailPhoto: {
		src: '/photos/terapi-bahu.jpg',
		alt: 'Tangan terapis mengurai otot bahu dan punggung dengan tekanan terukur',
		width: 166,
		height: 166,
		caption: 'Urut bahu & punggung: mantap di titik pegal, tetap nyaman setelah sesi.',
	},
};

export const about = {
	indexLabel: 'I · Pendekatan Kami',
	title: 'Tekanan terukur yang mendengarkan tubuh Anda',
	lead: 'Banyak orang ragu pijat karena khawatir terlalu keras sampai badan terasa sakit besoknya, atau justru terlalu mengambang hingga pegalnya tidak hilang.',
	paragraphs: [
		'Di Tiyan Massage, prinsip "pijetan kenceng, ora njarem" dijalankan lewat teknik urut yang mengikuti jalur otot, bukan sekadar menekan sekuat tenaga. Sebelum sesi dimulai, terapis menanyakan titik keluhan utama Anda, dan sepanjang sesi Anda bebas meminta tekanan ditambah atau dikurangi.',
		'Kami menggunakan minyak urut dan baluran hangat yang nyaman di kulit serta tidak lengket berlebihan. Bila kulit Anda sensitif terhadap bahan tertentu, cukup beri tahu terapis di awal. Setiap ruang terapi disiapkan bersih dan tertutup agar Anda bisa beristirahat dengan tenang.',
	],
	pillars: [
		{
			title: 'Dialog sebelum mulai',
			detail: 'Keluhan punggung, leher, atau kaki ditanyakan di awal agar fokus durasi tepat sasaran.',
		},
		{
			title: 'Minyak & baluran hangat',
			detail: 'Nyaman di kulit, membantu tangan terapis bergerak halus tanpa mengiritasi permukaan kulit.',
		},
		{
			title: 'Ruang tenang & privat',
			detail: 'Tirai dan ruang tertutup di kedua cabang Semarang menjaga ketenangan selama terapi.',
		},
	],
	/** Isi tahun berdiri atau riwayat cabang saat data resmi tersedia, kosongkan string bila belum ditampilkan. */
	archivePlaceholder: 'Catatan profil cabang (tahun berdiri & riwayat tim terapis) siap diperbarui sesuai arsip klien.',
	roomVignette: {
		src: '/photos/doc-ruang.jpg',
		alt: 'Terapis Tiyan Massage merapikan alas handuk bersih di ranjang terapi',
		width: 98,
		height: 98,
		caption: 'Persiapan ranjang & alas bersih sebelum tamu masuk',
	},
	oilVignette: {
		src: '/photos/doc-minyak.jpg',
		alt: 'Minyak urut herbal dan tungku aromaterapi di meja ruang terapi Tiyan Massage',
		width: 100,
		height: 100,
		caption: 'Minyak urut herbal & tungku hangat di ruang terapi',
	},
};

export const servicesIntro = {
	indexLabel: 'II · Menu Terapi & Daftar Harga',
	title: 'Daftar layanan dengan tarif transparan',
	text: 'Seluruh tarif di bawah berasal dari daftar harga resmi Tiyan Massage. Klik tombol pesan pada layanan mana pun untuk langsung menghubungi admin Cabang 1 atau Cabang 2.',
	note: 'Catatan kenyamanan: seluruh layanan ditujukan untuk kebugaran dan relaksasi tubuh, bukan tindakan medis. Bila Anda sedang hamil, baru menjalani operasi, atau memiliki kondisi kesehatan khusus, mohon sampaikan kepada admin sebelum reservasi.',
	groups: {
		pijat: {
			title: 'Pijat & Urut Badan',
			subtitle: 'Untuk melepas pegal otot punggung, bahu, pinggang, dan tungkai kaki.',
		},
		terapi: {
			title: 'Terapi Tradisional',
			subtitle: 'Perawatan khas Nusantara saat badan terasa masuk angin, berat, atau mata lelah.',
		},
		perawatan: {
			title: 'Perawatan Tubuh & Wajah',
			subtitle: 'Membersihkan dan menyegarkan kulit di ruang yang tenang, cocok dipadukan setelah pijat.',
		},
	} satisfies Record<ServiceGroup, { title: string; subtitle: string }>,
	otherTitle: 'Terapi tambahan berdasarkan jadwal cabang',
	otherText: 'Enam pilihan terapi berikut tersedia menyesuaikan kesiapan perlengkapan di masing-masing cabang. Hubungi admin untuk mengecek jadwal dan tarifnya.',
};

export const services: Service[] = [
	{
		id: 'body-massage',
		name: 'Body Massage',
		icon: 'hand',
		group: 'pijat',
		summary:
			'Urut seluruh badan dari punggung, bahu, lengan, hingga tungkai kaki dengan tekanan mantap yang disesuaikan kenyamanan Anda. Pilihan utama setelah pekan kerja yang padat.',
		duration: null,
		price: 100000,
		featured: true,
	},
	{
		id: 'shiatsu',
		name: 'Pijat Shiatsu',
		icon: 'bloom',
		group: 'pijat',
		summary:
			'Penekanan ibu jari dan telapak tangan secara ritmis pada jalur otot yang kaku. Cocok bagi tamu yang menyukai pijatan dalam dan terfokus tanpa banyak minyak.',
		duration: null,
		price: 130000,
	},
	{
		id: 'refleksi',
		name: 'Refleksi Kaki',
		icon: 'leaf',
		group: 'pijat',
		summary:
			'Pijat titik-titik telapak kaki, tumit, hingga betis bawah untuk meredakan pegal setelah seharian berdiri, menyetir, atau banyak berjalan.',
		duration: null,
		price: 80000,
	},
	{
		id: 'bekam',
		name: 'Bekam',
		icon: 'cup',
		group: 'terapi',
		summary:
			'Terapi kop bekam di area punggung dan pundak oleh terapis terlatih. Konsultasikan ke admin cabang terlebih dahulu untuk memastikan kecocokan kondisi tubuh Anda.',
		duration: null,
		price: 75000,
	},
	{
		id: 'kerik',
		name: 'Kerik (Kerokan)',
		icon: 'drop',
		group: 'terapi',
		summary:
			'Kerokan tradisional yang rapi mengikuti arah tulang rusuk menggunakan baluran minyak hangat, pilihan akrab ketika badan mulai terasa meriang atau masuk angin.',
		duration: null,
		price: 50000,
	},
	{
		id: 'totok-wajah',
		name: 'Totok Wajah',
		icon: 'bud',
		group: 'terapi',
		summary:
			'Tekanan lembut ujung jari di titik kening, alis, pelipis, dan pipi untuk mengendurkan ketegangan wajah serta mata yang lelah menatap layar.',
		duration: null,
		price: 50000,
	},
	{
		id: 'body-scrub',
		name: 'Body Scrub',
		icon: 'leaf',
		group: 'perawatan',
		summary:
			'Lulur gosok lembut di seluruh tubuh untuk mengangkat daki serta sel kulit kusam sehingga kulit terasa bersih dan segar. Nyaman diambil setelah sesi Body Massage.',
		duration: null,
		price: 70000,
	},
	{
		id: 'facial-spa',
		name: 'Facial Spa',
		icon: 'bloom',
		group: 'perawatan',
		summary:
			'Rangkaian pembersihan wajah, pijat relaksasi ringan di area wajah-leher, dan aplikasi masker di ruang yang tenang.',
		duration: null,
		price: 70000,
	},
	{
		id: 'ear-candle',
		name: 'Ear Candle',
		icon: 'drop',
		group: 'perawatan',
		summary:
			'Perawatan relaksasi area sekitar telinga menggunakan lilin khusus ear candle dengan pendampingan penuh dari terapis.',
		duration: null,
		price: 50000,
	},
];

export const otherServices: string[] = [
	'Hot Stone Therapy',
	'Aromatherapy Massage',
	'Deep Tissue Massage',
	'Swedish Massage',
	'Herbal Compress Therapy',
	"Couple's Massage",
];

export const galleryIntro = {
	indexLabel: 'III · Suasana & Detail Terapi',
	title: 'Sekilas ruang dan sentuhan terapi',
	text: 'Dokumentasi dari materi Tiyan Massage. Klik gambar mana pun untuk melihat detail keterangan, dan ganti path foto di file data saat dokumentasi kamera terbaru siap.',
};

export const gallery: GalleryItem[] = [
	{
		id: 'totok-relaksasi',
		title: 'Totok Wajah & Pelipis',
		caption: 'Sentuhan terukur di area kening dan pelipis untuk meredakan tegang kepala.',
		alt: 'Terapis memijat pelipis tamu yang berbaring tenang dengan mata terpejam',
		src: '/photos/terapi-wajah-wide.jpg',
		width: 723,
		height: 260,
		presentation: 'cover',
	},
	{
		id: 'urut-bahu',
		title: 'Urut Bahu & Punggung',
		caption: 'Pijatan mantap pada simpul otot bahu yang kaku, selaras prinsip kenceng ora njarem.',
		alt: 'Tangan terapis memijat otot bahu tamu dengan pencahayaan hangat',
		src: '/photos/terapi-bahu.jpg',
		width: 166,
		height: 166,
		presentation: 'vignette',
	},
	{
		id: 'ruang-bersih',
		title: 'Persiapan Ruang Terapi',
		caption: 'Terapis menyiapkan alas handuk bersih sebelum setiap sesi dimulai.',
		alt: 'Terapis Tiyan Massage merapikan handuk hijau bersih di atas tempat tidur pijat',
		src: '/photos/doc-ruang.jpg',
		width: 98,
		height: 98,
		presentation: 'vignette',
	},
	{
		id: 'minyak-herbal',
		title: 'Minyak Urut & Tungku Hangat',
		caption: 'Perlengkapan minyak urut herbal dan aromaterapi hangat di meja terapi.',
		alt: 'Botol minyak urut herbal berdampingan dengan tungku aromaterapi di ruang Tiyan Massage',
		src: '/photos/doc-minyak.jpg',
		width: 100,
		height: 100,
		presentation: 'vignette',
	},
	{
		id: 'refleksi-bekam',
		title: 'Refleksi Kaki & Terapi Bekam',
		caption: 'Pijat titik telapak kaki untuk kelelahan berdiri dan opsi terapi bekam tradisional.',
		alt: 'Tangan terapis melakukan pijat refleksi pada telapak dan punggung kaki tamu',
		src: '/photos/terapi-refleksi.jpg',
		width: 450,
		height: 108,
		presentation: 'cover',
	},
];

export const whyIntro = {
	indexLabel: 'IV · Kenapa Tiyan Massage',
	title: 'Empat hal praktis yang membuat tamu kembali lagi',
	text: 'Tanpa janji muluk: fokus kami adalah pijatan yang benar-benar terasa mengurai pegal, ruang yang bersih, harga jelas sejak awal, dan jadwal yang mudah dipesan.',
};

export const reasons: Reason[] = [
	{
		numeral: '01',
		icon: 'hand',
		title: 'Pijatan mantap, tidak asal keras',
		text: 'Terapis memahami beda antara tekanan yang mengurai kaku otot dan tekanan yang menyakiti jaringan. Anda memegang kendali atas kuat-ringannya pijatan.',
	},
	{
		numeral: '02',
		icon: 'drop',
		title: 'Ruang bersih & privasi terjaga',
		text: 'Alas handuk dan perlengkapan dirapikan sebelum tamu masuk. Ruang tertutup memberi ketenangan penuh tanpa lalu-lalang orang luar.',
	},
	{
		numeral: '03',
		icon: 'bud',
		title: 'Dua cabang aktif di Semarang',
		text: 'Tersedia di Jatingaleh serta cabang kedua di Semarang, masing-masing dengan admin WhatsApp tersendiri agar respons jadwal lebih cepat.',
	},
	{
		numeral: '04',
		icon: 'leaf',
		title: 'Tarif jelas sebelum berangkat',
		text: 'Daftar harga terbuka dari Rp50.000 hingga Rp130.000. Anda tahu persis biaya layanan dan ketersediaan jam sebelum datang ke lokasi.',
	},
];

export const stepsIntro = {
	indexLabel: 'Cara Reservasi',
	title: 'Tulis pesannya di sini, kirim ke admin cabang',
	text: 'Pilih cabang dan layanan, lihat pesan yang akan terkirim, lalu buka WhatsApp. Tidak perlu daftar atau membayar di muka untuk menanyakan jadwal.',
};

export const steps: Step[] = [
	{
		numeral: 'Satu',
		title: 'Pilih cabang dan layanan',
		text: 'Cabang mana yang searah dengan Anda, dan terapi apa yang dicari. Belum tahu? Biarkan pilihan layanan "Belum tentu", admin akan membantu memilihkan.',
	},
	{
		numeral: 'Dua',
		title: 'Kirim pesan yang sudah tertulis',
		text: 'Pesan awal sudah disiapkan. Admin cabang membalas dengan jam yang masih kosong, lalu Anda memilih.',
	},
	{
		numeral: 'Tiga',
		title: 'Datang, lalu sebutkan pegalnya',
		text: 'Sampai di cabang, sampaikan bagian yang pegal dan tekanan yang Anda suka sebelum terapis mulai.',
	},
];

export const composer = {
	branchLegend: 'Cabang tujuan',
	serviceLabel: 'Layanan yang dicari',
	serviceAny: 'Belum tentu, tanya admin',
	previewLabel: 'Pesan yang akan terkirim',
	sendPrefix: 'Kirim ke WhatsApp',
	note: 'WhatsApp terbuka di aplikasi Anda. Pesan bisa diubah dulu sebelum dikirim.',
};

export interface FaqItem {
	q: string;
	a: string;
}

export const faqIntro = {
	indexLabel: 'Tanya Jawab',
	title: 'Hal yang sering ditanyakan sebelum datang',
	text: 'Belum ketemu jawabannya? Tulis langsung ke admin cabang lewat WhatsApp.',
};

export const faq: FaqItem[] = [
	{
		q: 'Pijatannya kenceng, tapi apakah badan tidak nyeri besoknya?',
		a: 'Itu yang kami usahakan lewat teknik urut yang mengikuti jalur otot, bukan sekadar menekan keras. Tekanan bisa diubah kapan saja selama sesi. Kalau terasa terlalu kuat atau terlalu ringan, sebut saja ke terapis.',
	},
	{
		q: 'Bagaimana cara booking, dan apa harus datang dulu untuk daftar?',
		a: 'Tidak perlu daftar. Pilih cabang, kirim pesan WhatsApp ke admin cabang tersebut, lalu admin menyebutkan jam yang masih kosong. Tombol di bagian Cara Reservasi sudah menyiapkan pesan awalnya.',
	},
	{
		q: 'Harga di daftar sudah pasti, atau bisa berubah?',
		a: 'Harga di daftar adalah tarif per sesi dari daftar harga Tiyan Massage. Untuk terapi tambahan seperti Hot Stone atau Couple\'s Massage, tarif dan ketersediaannya ditanyakan ke admin cabang.',
	},
	{
		q: 'Kulit saya sensitif atau mudah alergi, apakah aman?',
		a: 'Beri tahu terapis sebelum mulai bila Anda punya alergi atau kulit sensitif. Minyak dan baluran yang dipakai bisa disesuaikan atau diganti.',
	},
	{
		q: 'Saya sedang hamil, baru operasi, atau punya penyakit tertentu. Boleh dipijat?',
		a: 'Sampaikan kondisi Anda ke admin sebelum booking. Layanan di sini untuk kebugaran dan relaksasi, bukan tindakan medis, dan beberapa terapi seperti bekam perlu dipastikan dulu kecocokannya.',
	},
	{
		q: 'Jam buka dan alamat lengkapnya di mana?',
		a: 'Cabang 1 ada di kawasan Jatingaleh, Semarang. Cabang 2 juga di Semarang. Jam buka dan titik lokasi lengkap dikonfirmasi admin cabang lewat WhatsApp, atau lihat tombol Google Maps di bagian Cabang.',
	},
];
export const locationsIntro = {
	indexLabel: 'V · Lokasi & Reservasi',
	title: 'Dua cabang Tiyan Massage di Semarang',
	text: 'Masing-masing cabang dikelola admin tersendiri. Pilih cabang terdekat Anda untuk menanyakan jam kosong hari ini atau meminta titik lokasi Google Maps.',
};

/**
 * Kosong secara default agar tidak menampilkan testimoni karangan (R-18).
 * Saat ulasan asli dari pelanggan sudah ada dan diizinkan tampil, tambahkan objek
 * { quote, name, branchLabel } ke dalam array ini; komponen akan otomatis merendernya.
 */
export const testimonials: Testimonial[] = [];

export const testimonialsIntro = {
	indexLabel: 'Kesan Pelanggan',
	title: 'Cerita tamu setelah sesi terapi',
};

export const footer = {
	tagline: 'Pijetan kenceng, ora njarem. Terapi pijat tradisional & perawatan kebugaran di dua cabang Semarang.',
};
