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
	/** URL embed Google Maps (otomatis dari alamat; ganti dengan embed pin resmi bila tersedia). */
	mapEmbedUrl: string;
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
	stage: string;
	title: string;
	text: string;
}

export interface FaqItem {
	question: string;
	answer: string;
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
		{ label: 'Tanya Jawab', href: '#faq' },
	],
};

// ---------------------------------------------------------------- Cabang

export const branches: Branch[] = [
	{
		id: 'cabang-1',
		label: 'Cabang 1',
		area: 'Grafika Barat',
		address: 'Jl. Grafika Barat 3, Banyumanik, Kota Semarang, Jawa Tengah',
		hours: [{ days: '[Hari buka]', time: '[Jam buka] sampai [Jam tutup]' }],
		whatsapp: '6282241243959',
		phoneDisplay: '0822 4124 3959',
		// TODO: ganti dengan link Google Maps asli cabang (tombol Bagikan > Salin link).
		mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl+Grafika+Barat+3+Banyumanik+Semarang',
		mapEmbedUrl:
			'https://maps.google.com/maps?q=Jl.+Grafika+Barat+3,+Banyumanik,+Semarang&t=&z=16&ie=UTF8&iwloc=&output=embed',
	},
	{
		id: 'cabang-2',
		label: 'Cabang 2',
		area: 'Jatingaleh',
		address: 'Jl. Jatingaleh 2 No. 298, Ngesrep Tengah 50621, Kec. Banyumanik, Kota Semarang, Jawa Tengah',
		hours: [{ days: '[Hari buka]', time: '[Jam buka] sampai [Jam tutup]' }],
		whatsapp: '628133257519',
		phoneDisplay: '0813 3257 519',
		// TODO: ganti dengan link Google Maps asli cabang (tombol Bagikan > Salin link).
		mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jl+Jatingaleh+2+No+298+Ngesrep+Banyumanik+Semarang',
		mapEmbedUrl:
			'https://maps.google.com/maps?q=Jl.+Jatingaleh+2+No.+298,+Ngesrep,+Banyumanik,+Semarang&t=&z=16&ie=UTF8&iwloc=&output=embed',
	},
];

/** Pesan awal WhatsApp per cabang, opsional dengan nama layanan dan waktu yang diinginkan. */
export function waMessage(branch: Branch, serviceName?: string, preferredTime?: string): string {
	const branchText = branch.area.startsWith('[') ? branch.label : `${branch.label} (${branch.area})`;
	const need = serviceName ? serviceName : 'pijat';
	const timeNote = preferredTime?.trim();
	if (timeNote) {
		return `Halo Tiyan Massage ${branchText}, saya mau booking ${need} untuk ${timeNote}. Apakah jadwalnya masih tersedia?`;
	}
	return `Halo Tiyan Massage ${branchText}, saya mau booking ${need}. Apakah hari ini atau besok masih ada jadwal kosong?`;
}

/** Link wa.me dengan pesan otomatis per cabang (dan per layanan, jika diberikan). */
export function waLink(branch: Branch, serviceName?: string, preferredTime?: string): string {
	const text = waMessage(branch, serviceName, preferredTime);
	return `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(text)}`;
}

// ---------------------------------------------------------------- Hero

export const hero = {
	tagline: 'Pijetan kenceng, ora njarem.',
	taglineGloss: 'Artinya: pijatan yang terasa tegas, tapi badan tidak nyeri sesudahnya.',
	sub: 'Untuk badan yang pegal dan lelah. Tiyan Massage punya dua cabang di Semarang, dengan tekanan tangan yang disesuaikan kenyamanan Anda di ruang yang tenang dan tertutup.',
	primaryCta: { label: 'Booking lewat WhatsApp', href: '#cara-pesan' },
	secondaryCta: { label: 'Lihat daftar layanan', href: '#layanan' },
	priceTitle: 'Daftar harga',
	priceNote: 'Harga per sesi, sesuai daftar harga Tiyan Massage.',
	/** Ilustrasi suasana ruang terapi modern sementara (1344x756) sampai foto asli cabang tersedia. */
	image: {
		src: '/photos/hero-terapi.jpg',
		alt: 'Terapis memijat bahu tamu yang berbaring rileks di ruang terapi modern dengan pencahayaan hangat dan tenang',
		caption: 'Ilustrasi suasana ruang terapi tertutup',
		width: 1344,
		height: 756,
	},
};

// ---------------------------------------------------------------- Tentang

export const about = {
	eyebrow: 'Tentang Kami',
	title: 'Tekanan tangan mengikuti kenyamanan Anda',
	summary:
		'Tiyan Massage mengerjakan pijat tradisional Jawa di dua cabang Semarang. Sebelum mulai, terapis menanyakan titik pegal dan tingkat tekanan yang Anda suka, lalu bekerja di ruang tertutup dengan minyak herbal yang nyaman di kulit.',
	points: [
		'Tekanan pijat terukur, bisa diatur saat sesi',
		'Minyak dan ramuan herbal nyaman di kulit',
		'Ruang terapi tertutup, bersih, dan privat',
	],
	primaryCta: { label: 'Lihat Layanan', href: '#layanan' },
	secondaryCta: { label: 'Susun Pesan WA', href: '#cara-pesan' },
	sealHref: '#cabang',
	sealAriaLabel: 'Hubungi admin dan lihat lokasi 2 cabang Semarang',
	highlightCard: {
		value: '2',
		label: 'Cabang Semarang',
		sub: '9 Layanan Utama',
	},
	facts: [
		{ label: 'Berdiri sejak', value: '[Tahun berdiri]' },
		{ label: 'Pengalaman terapis', value: '[Lama pengalaman, isi dengan data asli]' },
	],
	photos: {
		primary: {
			caption: 'Area resepsionis dan buku menu layanan',
			alt: 'Meja resepsionis Tiyan Massage dengan buku menu layanan, botol minyak herbal, dan dinding kayu hangat',
			src: '/photos/resepsionis.jpg' as string | undefined,
			width: 864,
			height: 1152,
		},
		secondary: {
			caption: 'Minyak urut herbal dan aromaterapi hangat',
			alt: 'Botol Minyak Urut Dayak herbal khas Kalimantan bersama diffuser aromaterapi dan lampu meja hangat di Tiyan Massage',
			src: '/photos/minyak-herbal.jpg' as string | undefined,
			width: 1152,
			height: 864,
		},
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
	title: 'Ruang, sertifikasi, dan perlengkapan terapi',
	text: 'Dokumentasi asli area resepsionis, ruang terapi tertutup, minyak herbal, dan sertifikasi pelatihan terapis. Klik foto untuk memperbesar.',
};

export const gallery: GalleryItem[] = [
	{
		id: 'resepsionis',
		caption: 'Area resepsionis dan buku menu layanan',
		alt: 'Meja resepsionis Tiyan Massage dengan buku menu layanan, botol minyak herbal, dan dinding kayu hangat',
		src: '/photos/resepsionis.jpg',
		width: 864,
		height: 1152,
	},
	{
		id: 'sertifikat',
		caption: 'Sertifikasi pelatihan pijat dan penanganan cedera terapis',
		alt: 'Tiga sertifikat resmi pelatihan body massage, pijat tradisional, dan penanganan cedera atas nama terapis Triyanti',
		src: '/photos/sertifikat-terapis.jpg',
		width: 1392,
		height: 564,
	},
	{
		id: 'ruang',
		caption: 'Ruang terapi tertutup dengan pencahayaan tenang',
		alt: 'Ruang terapi tertutup Tiyan Massage dengan ranjang pijat kayu, tirai privasi cokelat, dan lampu dinding hangat',
		src: '/photos/ruang-terapi.jpg',
		width: 1152,
		height: 864,
	},
	{
		id: 'minyak',
		caption: 'Minyak Urut Dayak herbal dan aromaterapi',
		alt: 'Botol Minyak Urut Dayak herbal khas Kalimantan bersama diffuser aromaterapi dan lampu meja hangat',
		src: '/photos/minyak-herbal.jpg',
		width: 1152,
		height: 864,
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

export const stepsIntro = {
	title: 'Cara memesan',
	lead: 'Setiap cabang punya admin dan jadwal sendiri. Siapkan pesan di samping supaya jadwal Anda dikonfirmasi sebelum berangkat.',
	note: 'Tidak perlu daftar akun. Setelah admin membalas jam yang kosong, Anda tinggal datang sesuai jadwal.',
	slipTitle: 'Siapkan pesan WhatsApp',
	slipLead: 'Pilih cabang dan layanan, pesan langsung siap dikirim ke admin cabang terkait.',
};

export const steps: Step[] = [
	{
		stage: 'Sebelum berangkat',
		title: 'Tentukan cabang dan layanan',
		text: 'Pilih cabang Semarang yang paling dekat dari lokasi Anda beserta pijat atau terapi yang dibutuhkan.',
	},
	{
		stage: 'Konfirmasi admin',
		title: 'Kirim pesan ke WhatsApp cabang',
		text: 'Kirim pesan yang sudah tersusun ke admin cabang. Admin akan mengabarkan jam yang kosong sebelum Anda keluar rumah.',
	},
	{
		stage: 'Saat tiba di ruang terapi',
		title: 'Sampaikan keluhan sebelum mulai',
		text: 'Setelah ganti pakaian di ruang tertutup, terapis menanyakan bagian badan yang paling pegal dan tekanan yang Anda nyaman.',
	},
];

export const faqIntro = {
	title: 'Pertanyaan yang sering ditanyakan',
	lead: 'Hal-hal praktis seputar tekanan pijat, minyak herbal, privasi ruangan, dan cara booking di dua cabang kami.',
	helpTitle: 'Masih ada hal lain yang ingin dipastikan?',
	helpText: 'Tanyakan langsung ke admin cabang sebelum berangkat, termasuk untuk kondisi khusus atau ketersediaan layanan lain.',
	helpCta: 'Siapkan pesan WhatsApp',
};

export const faqs: FaqItem[] = [
	{
		question: 'Apakah pijatannya sakit atau bikin badan nyeri sesudahnya?',
		answer:
			'Tiyan Massage mengusung pijatan yang terasa tegas tanpa membuat badan nyeri setelahnya (ora njarem). Sebelum sesi dimulai, terapis menanyakan bagian mana yang paling pegal dan seberapa kuat tekanan yang Anda suka. Selama pijat berjalan, Anda bebas meminta lebih pelan atau lebih dalam kapan saja.',
	},
	{
		question: 'Apa beda Body Massage dengan Pijat Shiatsu?',
		answer:
			'Body Massage (Rp100.000) memijat seluruh badan dengan tekanan yang disesuaikan untuk meredakan lelah dan pegal. Pijat Shiatsu (Rp130.000) memakai tekanan jari pada titik-titik tertentu di badan sehingga rasanya lebih tegas dibanding body massage biasa.',
	},
	{
		question: 'Bagaimana jika kulit saya sensitif terhadap minyak pijat?',
		answer:
			'Kami memilih minyak dan ramuan herbal yang nyaman di kulit. Jika Anda punya kulit sensitif atau alergi terhadap bahan tertentu, sampaikan kepada terapis sebelum sesi dimulai agar minyaknya bisa diganti.',
	},
	{
		question: 'Apakah aman untuk ibu hamil atau orang dengan kondisi kesehatan tertentu?',
		answer:
			'Layanan di Tiyan Massage ditujukan untuk kebugaran dan relaksasi, bukan pengganti perawatan medis. Jika Anda sedang hamil, memiliki penyakit tertentu, baru menjalani operasi, atau ingin mengambil layanan bekam dan ear candle, beri tahu admin cabang sebelum booking.',
	},
	{
		question: 'Seperti apa ruang terapinya, apakah tertutup?',
		answer:
			'Ruang terapi kami tertutup dan tenang sehingga Anda bisa berbaring dan beristirahat tanpa merasa diperhatikan. Handuk dan perlengkapan disiapkan bersih sebelum setiap tamu masuk.',
	},
	{
		question: 'Apakah harus booking dulu, dan bagaimana tarif layanan lain seperti Hot Stone?',
		answer:
			'Kami sarankan booking lewat WhatsApp admin cabang yang Anda tuju terlebih dahulu agar jadwal dipastikan sebelum Anda berangkat. Untuk layanan tambahan seperti Hot Stone Therapy, Aromatherapy Massage, Deep Tissue Massage, Swedish Massage, Herbal Compress Therapy, dan Couple\'s Massage, ketersediaan serta harganya mengikuti jadwal masing-masing cabang dan bisa ditanyakan langsung ke admin.',
	},
];

// ---------------------------------------------------------------- Cabang & testimoni

export const locationsIntro = {
	eyebrow: 'Lokasi & Reservasi',
	title: 'Dua cabang aktif di Banyumanik, Semarang',
	text: 'Pilih cabang terdekat untuk melihat peta lokasi, menyalin alamat, atau langsung menghubungi admin WhatsApp masing-masing cabang.',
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
