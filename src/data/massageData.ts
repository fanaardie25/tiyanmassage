/**
 * Semua teks, layanan, harga, cabang, galeri, dan testimoni ada di file ini.
 * Ganti isinya tanpa menyentuh komponen. Nilai berformat [KURUNG SIKU]
 * adalah placeholder yang harus diganti dengan data asli klien.
 */

// ---------------------------------------------------------------- Tipe

export type IconKey = 'hand' | 'bloom' | 'bud' | 'leaf' | 'drop' | 'cup';
export type ServiceGroup = 'pijat' | 'terapi' | 'perawatan';

export interface Branch {
	id: 'cabang-1' | 'cabang-2';
	label: string;
	area: string;
	address: string;
	landmark?: string;
	hours: { days: string; time: string }[];
	/** Format internasional tanpa + atau 0 di depan, contoh: 6281234567890 */
	whatsapp: string;
	/** Tampilan nomor untuk dibaca orang */
	phoneDisplay: string;
	mapsUrl: string;
}

export interface Service {
	id: string;
	name: string;
	icon: IconKey;
	group: ServiceGroup;
	summary: string;
	/** Rupiah penuh, contoh 100000. null = tampil "Tanya admin". */
	price: number | null;
	featured?: boolean;
}

export interface GalleryItem {
	id: string;
	caption: string;
	alt: string;
	/** Path foto asli, mis. "/gallery/ruang-terapi.jpg". Kosong = bingkai placeholder. */
	src?: string;
	width: number;
	height: number;
}

export interface Testimonial {
	quote: string;
	name: string;
	detail?: string;
}

export interface Reason {
	icon: IconKey;
	title: string;
	text: string;
}

export interface Step {
	title: string;
	text: string;
}

export const formatPrice = (n: number | null): string =>
	n === null ? 'Tanya admin' : `Rp${n.toLocaleString('id-ID')}`;

// ---------------------------------------------------------------- Brand

export const site = {
	name: 'Tiyan Massage',
	city: 'Semarang',
	title: 'Tiyan Massage Semarang | Pijetan Kenceng, Ora Njarem | 2 Cabang',
	description:
		'Body massage, shiatsu, refleksi, bekam, kerik, dan totok wajah di dua cabang Semarang. Lihat daftar harga dan booking lewat WhatsApp admin cabang.',
	logo: { src: '/brand/logo-tiyan.png', alt: 'Logo Tiyan Massage: lingkaran kuas hijau dengan daun', width: 480, height: 480 },
	nav: [
		{ label: 'Tentang Kami', href: '#tentang' },
		{ label: 'Layanan', href: '#layanan' },
		{ label: 'Galeri', href: '#galeri' },
		{ label: 'Cabang & Lokasi', href: '#cabang' },
	],
};

// ---------------------------------------------------------------- Cabang

export const branches: Branch[] = [
	{
		id: 'cabang-1',
		label: 'Cabang 1',
		area: 'Jatingaleh',
		address: '[Alamat lengkap Cabang 1: nama jalan, nomor, kelurahan], Jatingaleh, Semarang',
		landmark: '[Patokan terdekat, contoh: sebelah minimarket]',
		hours: [{ days: '[Hari buka]', time: '[Jam buka] sampai [Jam tutup]' }],
		whatsapp: '628133257519',
		phoneDisplay: '0813 3257 519',
		// TODO: ganti dengan link Google Maps asli cabang (tombol Bagikan > Salin link).
		mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tiyan+Massage+Jatingaleh+Semarang',
	},
	{
		id: 'cabang-2',
		label: 'Cabang 2',
		// Flyer terpotong di kata "graf...". TODO: konfirmasi nama area cabang 2.
		area: '[Area Cabang 2]',
		address: '[Alamat lengkap Cabang 2: nama jalan, nomor, kelurahan], Semarang',
		landmark: '[Patokan terdekat]',
		hours: [{ days: '[Hari buka]', time: '[Jam buka] sampai [Jam tutup]' }],
		whatsapp: '6282241243959',
		phoneDisplay: '0822 4124 3959',
		// TODO: ganti dengan link Google Maps asli cabang.
		mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tiyan+Massage+Semarang',
	},
];

/** Link wa.me dengan pesan otomatis per cabang (dan per layanan, jika diberikan). */
export function waLink(branch: Branch, serviceName?: string): string {
	const need = serviceName ? serviceName : 'pijat';
	const text = `Halo Tiyan Massage ${branch.label}, saya mau booking ${need}. Apakah hari ini atau besok masih ada jadwal kosong?`;
	return `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(text)}`;
}

// ---------------------------------------------------------------- Hero

export const hero = {
	tagline: 'Pijetan kenceng, ora njarem.',
	taglineGloss: 'Artinya: pijatan yang terasa tegas, tapi badan tidak nyeri sesudahnya.',
	sub: 'Untuk badan yang pegal dan lelah. Tiyan Massage punya dua cabang di Semarang, dengan tekanan tangan yang disesuaikan kenyamanan Anda di ruang yang tenang dan tertutup.',
	primaryCta: { label: 'Booking lewat WhatsApp', href: '#cabang' },
	secondaryCta: { label: 'Lihat daftar layanan', href: '#layanan' },
	priceTitle: 'Daftar harga',
	priceNote: 'Harga per sesi, sesuai daftar harga Tiyan Massage.',
	/** Ganti dengan foto asli cabang (sebaiknya lebar minimal 1000px). Sementara dari flyer. */
	image: {
		src: '/photos/hero-facial.jpg',
		alt: 'Terapis memijat kening tamu yang berbaring dengan mata terpejam',
		width: 290,
		height: 262,
	},
};

// ---------------------------------------------------------------- Tentang

export const about = {
	title: 'Tekanan tangan mengikuti kenyamanan Anda',
	paragraphs: [
		'Tiyan Massage mengerjakan pijat tradisional. Sebelum mulai, terapis menanyakan bagian mana yang paling pegal dan seberapa kuat tekanan yang Anda suka. Selama pijat, Anda boleh minta lebih pelan atau lebih dalam kapan saja.',
		'Minyak dan ramuan herbal yang kami pakai dipilih yang nyaman di kulit. Kalau kulit Anda sensitif atau punya alergi, sampaikan sebelum mulai supaya terapis bisa menggantinya.',
		'Ruang terapi tertutup dan tenang, jadi Anda bisa benar-benar berbaring dan beristirahat tanpa merasa diperhatikan.',
	],
	facts: [
		{ label: 'Berdiri sejak', value: '[Tahun berdiri]' },
		{ label: 'Pengalaman terapis', value: '[Lama pengalaman, isi dengan data asli]' },
	],
	photo: {
		caption: 'Foto terapis dan ruang terapi',
		alt: 'Terapis Tiyan Massage sedang menyiapkan ruang terapi',
		src: undefined as string | undefined,
	},
};

// ---------------------------------------------------------------- Layanan

export const servicesIntro = {
	title: 'Daftar layanan dan harga',
	text: 'Pilih layanan, lalu kirim pesan ke admin cabang untuk menanyakan jam yang kosong.',
	note: 'Pijat di sini untuk kebugaran dan relaksasi, bukan pengganti perawatan medis. Jika sedang hamil, punya penyakit tertentu, atau baru operasi, beri tahu admin sebelum booking.',
	groups: {
		pijat: 'Pijat',
		terapi: 'Terapi tradisional',
		perawatan: 'Perawatan',
	} satisfies Record<ServiceGroup, string>,
	otherTitle: 'Layanan lain',
	otherText: 'Tersedia sesuai jadwal cabang. Tanya admin untuk ketersediaan dan harganya.',
};

export const services: Service[] = [
	{
		id: 'body-massage',
		name: 'Body Massage',
		icon: 'hand',
		group: 'pijat',
		summary: 'Pijat seluruh badan dengan tekanan yang bisa diatur, untuk badan yang capek dan pegal. Pilihan yang paling sering diminta.',
		price: 100000,
		featured: true,
	},
	{
		id: 'shiatsu',
		name: 'Pijat Shiatsu',
		icon: 'bloom',
		group: 'pijat',
		summary: 'Tekanan jari pada titik-titik tertentu di badan. Rasanya lebih tegas dibanding body massage biasa.',
		price: 130000,
	},
	{
		id: 'refleksi',
		name: 'Refleksi',
		icon: 'leaf',
		group: 'pijat',
		summary: 'Pijat telapak kaki dan betis bawah dengan tekanan titik. Enak untuk kaki yang seharian berdiri atau berjalan.',
		price: 80000,
	},
	{
		id: 'bekam',
		name: 'Bekam',
		icon: 'cup',
		group: 'terapi',
		summary: 'Terapi bekam di punggung oleh terapis. Tanyakan ke admin cabang apakah cocok untuk kondisi Anda.',
		price: 75000,
	},
	{
		id: 'kerik',
		name: 'Kerik (Kerokan)',
		icon: 'drop',
		group: 'terapi',
		summary: 'Kerokan dengan minyak hangat di punggung dan bahu, cara lama yang masih banyak dipilih saat badan terasa masuk angin.',
		price: 50000,
	},
	{
		id: 'totok-wajah',
		name: 'Totok Wajah',
		icon: 'bud',
		group: 'terapi',
		summary: 'Penekanan titik di wajah, kening, dan pelipis dengan jari. Pelan dan ringan, pas untuk mata yang lelah menatap layar.',
		price: 50000,
	},
	{
		id: 'body-scrub',
		name: 'Body Scrub',
		icon: 'leaf',
		group: 'perawatan',
		summary: 'Scrub di badan untuk membersihkan kulit, lalu dibilas. Biasanya dipadukan dengan pijat.',
		price: 70000,
	},
	{
		id: 'facial-spa',
		name: 'Facial Spa',
		icon: 'bloom',
		group: 'perawatan',
		summary: 'Perawatan wajah di ruang terapi: dibersihkan, dipijat ringan, dan diberi masker.',
		price: 70000,
	},
	{
		id: 'ear-candle',
		name: 'Ear Candle',
		icon: 'drop',
		group: 'perawatan',
		summary: 'Terapi lilin telinga yang dikerjakan terapis dengan lilin khusus. Tanyakan ke admin jika ada keluhan telinga.',
		price: 50000,
	},
];

/** Layanan yang ada di daftar Tiyan Massage tetapi belum punya harga tetap. */
export const otherServices: string[] = [
	'Hot Stone Therapy',
	'Aromatherapy Massage',
	'Deep Tissue Massage',
	'Swedish Massage',
	'Herbal Compress Therapy',
	"Couple's Massage",
];

// ---------------------------------------------------------------- Galeri

export const galleryIntro = {
	title: 'Ruang dan perlengkapan terapi',
	text: 'Foto asli kedua cabang akan menggantikan bingkai kosong di bawah ini.',
};

export const gallery: GalleryItem[] = [
	{
		id: 'ruang',
		caption: 'Ruang terapi tenang dan bersih',
		alt: 'Ruang terapi Tiyan Massage dengan tempat tidur pijat dan lampu redup',
		width: 1200,
		height: 1500,
	},
	{
		id: 'minyak',
		caption: 'Minyak pijat herbal',
		alt: 'Botol minyak pijat herbal di atas meja terapi',
		width: 1200,
		height: 900,
	},
	{
		id: 'handuk',
		caption: 'Persiapan handuk hangat',
		alt: 'Handuk hangat yang disiapkan sebelum terapi',
		width: 1200,
		height: 900,
	},
	{
		id: 'terapis',
		caption: 'Pijat punggung oleh terapis',
		alt: 'Tangan terapis memijat punggung tamu',
		width: 1200,
		height: 1200,
	},
	{
		id: 'bekam',
		caption: 'Perlengkapan bekam yang tersusun rapi',
		alt: 'Cup bekam tersusun rapi di nampan',
		width: 1600,
		height: 900,
	},
];

// ---------------------------------------------------------------- Keunggulan

export const whyIntro = {
	title: 'Hal yang biasanya dicari orang sebelum memilih tempat pijat',
};

export const reasons: Reason[] = [
	{
		icon: 'hand',
		title: 'Terapis yang bertanya dulu',
		text: 'Terapis berpengalaman menanyakan keluhan Anda, lalu bekerja sesuai jawaban itu. Tekanan bisa diubah sepanjang sesi.',
	},
	{
		icon: 'drop',
		title: 'Ruang higienis dan privat',
		text: 'Ruang terapi tertutup. Handuk dan perlengkapan disiapkan bersih sebelum tamu masuk.',
	},
	{
		icon: 'bud',
		title: 'Dua cabang di Semarang',
		text: 'Pilih cabang yang paling dekat dari rumah atau kantor Anda.',
	},
	{
		icon: 'leaf',
		title: 'Pesan tanpa antre lama',
		text: 'Booking lewat WhatsApp admin cabang. Jadwal dikonfirmasi sebelum Anda berangkat.',
	},
];

// ---------------------------------------------------------------- Alur pesan

export const stepsIntro = { title: 'Cara memesan' };

export const steps: Step[] = [
	{ title: 'Pilih layanan dan cabang', text: 'Tentukan jenis pijat dan cabang yang paling dekat dengan Anda.' },
	{ title: 'Chat admin cabang di WhatsApp', text: 'Tombol booking sudah berisi pesan awal. Tinggal kirim, lalu admin menyebutkan jam yang kosong.' },
	{ title: 'Datang sesuai jadwal', text: 'Sampai di cabang, ganti pakaian, dan terapis mulai setelah menanyakan keluhan Anda.' },
];

// ---------------------------------------------------------------- Cabang & testimoni

export const locationsIntro = {
	title: 'Dua cabang di Semarang',
	text: 'Setiap cabang punya admin dan jadwal sendiri. Booking lewat tombol WhatsApp di cabang yang Anda pilih.',
};

/** Kosong = tampil keterangan placeholder. Isi hanya dengan ulasan asli yang diizinkan pelanggan. */
export const testimonials: Testimonial[] = [];

export const testimonialsIntro = {
	title: 'Kata tamu',
	empty: '[DATA ASLI] Ulasan tamu akan ditampilkan di sini setelah ada izin dari pelanggan yang bersangkutan.',
};

// ---------------------------------------------------------------- Footer

export const footer = {
	tagline: 'Pijat tradisional di Semarang.',
};
