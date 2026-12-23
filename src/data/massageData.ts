/**
 * Semua teks, layanan, harga, cabang, galeri, dan testimoni ada di file ini.
 * Ganti isinya tanpa menyentuh komponen. Nilai berformat [KURUNG SIKU]
 * adalah placeholder yang harus diganti dengan data asli klien.
 */

// ---------------------------------------------------------------- Tipe

export type IconKey = 'hand' | 'bloom' | 'bud' | 'leaf' | 'drop' | 'cup' | 'room' | 'ac' | 'shower' | 'tea';
export type ServiceGroup = 'pijat' | 'terapi' | 'perawatan';

export interface BranchPhoto {
	src: string;
	alt: string;
	caption: string;
	note: string;
	width: number;
	height: number;
}

export interface Branch {
	id: 'cabang-1' | 'cabang-2';
	label: string;
	area: string;
	address: string;
	streetAddress: string;
	postalCode: string;
	geo: { lat: number; lng: number };
	landmark?: string;
	hours: { days: string; time: string }[];
	/** Format internasional tanpa + atau 0 di depan, contoh: 6281234567890 */
	whatsapp: string;
	/** Tampilan nomor untuk dibaca orang */
	phoneDisplay: string;
	mapsUrl: string;
	/** URL embed Google Maps (otomatis dari alamat; ganti dengan embed pin resmi bila tersedia). */
	mapEmbedUrl: string;
	/** Foto tampak depan cabang untuk membantu tamu mengenali lokasi saat datang. */
	photo: BranchPhoto;
}

export interface Service {
	id: string;
	name: string;
	icon: IconKey;
	group: ServiceGroup;
	summary: string;
	benefit: string;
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

export interface GoogleReview {
	id: string;
	branchId: Branch['id'];
	branchLabel: string;
	author: string;
	rating: number;
	quote: string;
	sourceUrl: string;
}

export interface GoogleReviewBranchSummary {
	branchId: Branch['id'];
	label: string;
	area: string;
	rating: string;
	count: number;
	url: string;
}

export interface Reason {
	icon: IconKey;
	title: string;
	text: string;
}

export interface Facility {
	icon: IconKey;
	title: string;
	detail: string;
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

export interface HeroTagline {
	id: string;
	lead: string;
	accent: string;
	gloss: string;
	label: string;
}

export const formatPrice = (n: number | null): string =>
	n === null ? 'Tanya admin' : `Rp${n.toLocaleString('id-ID')}`;

export const toWebp = (src: string): string => src.replace(/\.(jpe?g|png)$/i, '.webp');

// ---------------------------------------------------------------- Brand

export const site = {
	name: 'Tiyan Massage',
	city: 'Semarang',
	url: 'https://tiyanmassage.com',
	title: 'Tiyan Massage Semarang | Pijat Tradisional & Refleksi Banyumanik',
	description:
		'Layanan body massage, shiatsu, refleksi, bekam, kerik, dan perawatan wajah di dua cabang banyumanik, yaitu grafika barat dan jatingaleh. Cek daftar harga dan booking lewat WhatsApp admin cabang.',
	logo: { src: '/brand/logo-tiyan.png', alt: 'Logo Tiyan Massage: lingkaran kuas hijau dengan daun', width: 192, height: 192 },
	ogImage: {
		src: '/og-image.jpg?v=2',
		alt: 'Suasana ruang pijat Tiyan Massage Semarang yang hangat dan tenang',
		width: 1200,
		height: 630,
	},
	/** Audio relaksasi resmi Tiyan Massage. */
	ambientAudio: {
		src: '/audio/musik-relaksasi.mp3',
		volume: 0.42,
		playLabel: 'Putar musik relaksasi',
		pauseLabel: 'Jeda musik relaksasi',
		idleText: 'Musik',
		playingText: 'Jeda',
		errorText: 'Audio belum dapat diputar di perangkat ini.',
	},
	floatingWhatsapp: {
		buttonText: 'WhatsApp',
		openLabel: 'Buka pilihan cabang WhatsApp Tiyan Massage',
		closeLabel: 'Tutup pilihan cabang WhatsApp',
		panelTitle: 'Chat WhatsApp Admin',
		panelLead: 'Pilih cabang terdekat untuk cek jadwal atau booking hari ini (09:00 - 21:00 WIB).',
		composerCta: 'Susun pesan dengan pilihan layanan',
	},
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
		streetAddress: 'Jl. Grafika Barat 3, Banyumanik',
		postalCode: '50264',
		geo: { lat: -7.0799328, lng: 110.4202386 },
		hours: [{ days: 'Setiap hari', time: '09:00 - 21:00 WIB' }],
		whatsapp: '6282241243959',
		phoneDisplay: '0822 4124 3959',
		mapsUrl:
			'https://www.google.com/maps/place/TIYAN+MASSAGE+BANYUMANIK/@-7.0799328,110.4176637,17z/data=!4m6!3m5!1s0x2e7089003d33a783:0xabbc12b61b929ab6!8m2!3d-7.0799328!4d110.4202386!16s%2Fg%2F11x1xk77qx?entry=ttu',
		mapEmbedUrl:
			'https://maps.google.com/maps?q=Jl.+Grafika+Barat+3,+Banyumanik,+Semarang&t=&z=16&ie=UTF8&iwloc=&output=embed',
		photo: {
			src: '/photos/cabang-grafika-barat.jpg',
			alt: 'Tampak depan Tiyan Massage Cabang 1 Grafika Barat Semarang dengan spanduk hijau putih dan tirai bambu hangat',
			caption: 'Tampak depan Cabang 1 · Grafika Barat',
			note: 'Mudah dikenali di Jl. Grafika Barat 3, Banyumanik dengan spanduk hijau Tiyan Massage dan tirai bambu.',
			width: 1152,
			height: 864,
		},
	},
	{
		id: 'cabang-2',
		label: 'Cabang 2',
		area: 'Jatingaleh',
		address: 'Jl. Jatingaleh 2 No. 298, Ngesrep Tengah 50621, Kec. Banyumanik, Kota Semarang, Jawa Tengah',
		streetAddress: 'Jl. Jatingaleh 2 No. 298, Ngesrep Tengah, Kec. Banyumanik',
		postalCode: '50261',
		geo: { lat: -7.0318043, lng: 110.4192022 },
		hours: [{ days: 'Setiap hari', time: '09:00 - 21:00 WIB' }],
		whatsapp: '628133257519',
		phoneDisplay: '0813 3257 519',
		mapsUrl:
			'https://www.google.com/maps/place/Tiyan+Massage+Jatingaleh/@-7.0318043,110.4192022,17z/data=!4m6!3m5!1s0x2e708bf5383b078d:0xf5d16b619ecd9809!8m2!3d-7.0318043!4d110.4192022!16s%2Fg%2F11zh16trd8?entry=ttu',
		mapEmbedUrl:
			'https://maps.google.com/maps?q=Jl.+Jatingaleh+2+No.+298,+Ngesrep,+Banyumanik,+Semarang&t=&z=16&ie=UTF8&iwloc=&output=embed',
		photo: {
			src: '/photos/cabang-jatingaleh.jpg',
			alt: 'Tampak depan Tiyan Massage Cabang 2 Jatingaleh Semarang dengan bangunan putih, pintu kaca, dan spanduk Tiyan Massage Jatingaleh',
			caption: 'Tampak depan Cabang 2 · Jatingaleh',
			note: 'Lokasi strategis di Jl. Jatingaleh 2 No. 298 dekat akses tol, dengan fasad putih dan area teras teduh.',
			width: 1152,
			height: 864,
		},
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
	tagline: 'Pijetane kenceng, ora njarem.',
	taglineGloss: 'Artinya: pijatan terasa mantap saat dipijat, badan tetap enak dan tidak sakit sesudahnya.',
	taglines: [
		{
			id: 'pijetane-kenceng',
			lead: 'Pijetane kenceng,',
			accent: 'ora njarem.',
			gloss: 'Artinya: pijatan terasa mantap saat dipijat, badan tetap enak dan tidak sakit sesudahnya.',
			label: 'Pijetane kenceng, ora njarem.',
		},
		{
			id: 'khas-kalimantan',
			lead: 'Terapi pijat',
			accent: 'khas Kalimantan.',
			gloss: 'Teknik urut tradisional khas Kalimantan yang terukur untuk membantu meredakan pegal, capek, dan otot kaku.',
			label: 'Terapi pijat khas Kalimantan.',
		},
	] satisfies HeroTagline[],
	sub: 'Cocok untuk Anda yang ingin meredakan capek, pegal, dan otot kaku setelah beraktivitas. Tiyan Massage hadir di dua cabang Semarang dengan teknik pijat deep tissue, terapis berpengalaman, serta ruang pijat yang bersih dan tertutup.',
	primaryCta: { label: 'Booking lewat WhatsApp', href: '#cara-pesan' },
	secondaryCta: { label: 'Lihat daftar layanan', href: '#layanan' },
	priceTitle: 'Daftar harga',
	priceNote: 'Harga per sesi, sesuai daftar harga Tiyan Massage.',
	/** Ilustrasi suasana ruang terapi modern sementara (1344x756) sampai foto asli cabang tersedia. */
	image: {
		src: '/photos/hero-terapi.jpg',
		alt: 'Terapis berseragam hijau Tiyan Massage memijat bahu tamu yang berbaring rileks di ruang terapi modern dengan pencahayaan hangat dan tenang',
		caption: 'Ilustrasi suasana ruang terapi tertutup',
		width: 1344,
		height: 756,
	},
};

// ---------------------------------------------------------------- Tentang

export const about = {
	eyebrow: 'Tentang Kami',
	title: 'Pijat keluarga yang nyaman untuk melepas lelah',
	tagline: 'Dengan hati kami melayani dan kami mengerti.',
	summary:
		'Tiyan Massage adalah tempat pijat keluarga profesional (bukan pijat plus-plus) yang melayani pijat badan dengan teknik deep tissue, refleksi, dan perawatan tubuh di dua cabang Semarang Banyumanik, yaitu Grafika Barat dan Jatingaleh. Selain layanan terapi, Tiyan Massage juga menjual Minyak Dayak khas Kalimantan langsung di cabang.',
	points: [
		'Terapis terlatih di bidang pijat',
		'Ruang pijat tertutup, bersih, dan full AC, plus gratis mandi air hangat dan minuman hangat',
		'Juga menjual Minyak Dayak khas Kalimantan langsung di cabang',
	],
	primaryCta: { label: 'Lihat layanan', href: '#layanan' },
	secondaryCta: { label: 'Pesan via WA', href: '#cara-pesan' },
	sealHref: '#cabang',
	sealAriaLabel: 'Hubungi admin dan lihat lokasi 2 cabang Semarang',
	highlightCard: {
		value: '2',
		label: 'Cabang Semarang',
		sub: '10 Layanan Utama',
	},
	facts: [
		{ label: 'Berdiri sejak', value: '[Tahun berdiri]' },
		{ label: 'Pengalaman terapis', value: '[Lama pengalaman, isi dengan data asli]' },
	],
	photos: {
		primary: {
			caption: 'Minyak Massage Kalimantan khas Tiyan Massage',
			alt: 'Deretan botol Minyak Massage Kalimantan dan Air Mawar berlabel Tiyan Massage bersama mangkuk kayu di ruang terapi hangat',
			src: '/photos/minyak-tiyan.jpg' as string | undefined,
			width: 864,
			height: 1152,
		},
		secondary: {
			caption: 'Ruang pijat tertutup dengan dinding kayu hangat',
			alt: 'Ruang pijat Tiyan Massage dengan dinding kisi kayu hangat, ranjang sprei krem rapi, handuk terlipat, nampan minyak herbal, dan lampu dinding temaram',
			src: '/photos/ruang-nyaman.jpg' as string | undefined,
			width: 1248,
			height: 832,
		},
	},
};

// ---------------------------------------------------------------- Layanan

export const servicesIntro = {
	title: 'Daftar layanan',
	text: 'Pilih layanan yang Anda butuhkan, lalu klik untuk menyiapkan pesan booking ke admin cabang.',
	priceInfo: 'Info promo/diskon hubungi admin cabang.',
	priceBanner: 'Untuk info promo/diskon dan jadwal layanan hari ini, silakan hubungi admin cabang melalui WhatsApp.',
	note: 'Layanan di Tiyan Massage ditujukan untuk kebugaran dan relaksasi, bukan pengganti perawatan medis.',
	groups: {
		pijat: 'Pijat',
		terapi: 'Terapi badan',
		perawatan: 'Perawatan',
	} satisfies Record<ServiceGroup, string>,
	coupleOffer: {
		name: 'Couple Massage',
		title: 'Couple Massage lebih hemat',
		summary: 'Datang berdua bersama pasangan, keluarga, atau teman lebih murah dibanding mengambil sesi satuan.',
		benefit: 'Membantu menikmati waktu relaksasi bersamaan di ruang terapi yang nyaman sehingga tubuh dan pikiran sama-sama lebih rileks.',
		ctaLabel: 'Pesan Couple Massage',
	},
};

export const services: Service[] = [
	{
		id: 'body-massage',
		name: 'Body Massage',
		icon: 'hand',
		group: 'pijat',
		summary: 'Pijat seluruh badan dengan minyak pijat yang nyaman di kulit oleh terapis berpengalaman.',
		benefit: 'Membantu meredakan capek dan pegal setelah beraktivitas, mengendurkan otot kaku, serta membuat badan terasa lebih segar.',
		featured: true,
	},
	{
		id: 'shiatsu',
		name: 'Pijat Shiatsu',
		icon: 'bloom',
		group: 'pijat',
		summary: 'Pijat tradisional dengan cara diinjak secara terukur dan fokus pada titik-titik tubuh yang paling pegal atau kaku.',
		benefit: 'Membantu melepaskan ketegangan otot yang dalam, melenturkan punggung serta pinggang, dan membantu melancarkan peredaran darah.',
	},
	{
		id: 'refleksi',
		name: 'Refleksi',
		icon: 'leaf',
		group: 'pijat',
		summary: 'Pijat fokus pada titik saraf di telapak kaki dengan teknik yang nyaman.',
		benefit: 'Membantu mengurangi gejala pusing, meredakan stres, dan memperbaiki kualitas tidur.',
	},
	{
		id: 'bekam',
		name: 'Bekam',
		icon: 'cup',
		group: 'terapi',
		summary: 'Terapi bekam di area punggung memakai peralatan higienis oleh terapis terlatih.',
		benefit: 'Membantu melancarkan peredaran darah, mengurangi rasa berat di punggung dan pundak, serta membuat tubuh terasa lebih enteng.',
	},
	{
		id: 'kerik',
		name: 'Kerik (Kerokan)',
		icon: 'drop',
		group: 'terapi',
		summary: 'Kerokan tradisional di area punggung dan bahu menggunakan minyak urut hangat pilihan.',
		benefit: 'Membantu menghangatkan badan, meredakan gejala masuk angin atau meriang, serta mengurangi rasa kaku di punggung.',
	},
	{
		id: 'totok-wajah',
		name: 'Totok Wajah',
		icon: 'bud',
		group: 'terapi',
		summary: 'Pijat lembut pada titik akupresur di wajah, kening, pelipis, dan sekitar mata.',
		benefit: 'Membantu melancarkan aliran darah di wajah, mengurangi rasa lelah di sekitar mata dan kepala, serta membuat wajah terasa lebih segar.',
	},
	{
		id: 'body-scrub',
		name: 'Body Scrub',
		icon: 'leaf',
		group: 'perawatan',
		summary: 'Perawatan lulur seluruh badan memakai butiran lembut untuk membersihkan permukaan kulit secara menyeluruh.',
		benefit: 'Membantu mengangkat sel kulit mati dan kulit kusam sehingga kulit terasa lebih bersih, halus, dan terawat.',
	},
	{
		id: 'facial-spa',
		name: 'Facial Spa',
		icon: 'bloom',
		group: 'perawatan',
		summary: 'Perawatan wajah di ruang tertutup meliputi pembersihan wajah, pijat ringan, dan masker penenang kulit.',
		benefit: 'Membantu membersihkan pori-pori, menjaga kelembapan kulit, serta membuat wajah terasa lebih rileks dan segar.',
	},
	{
		id: 'ear-candle',
		name: 'Ear Candle',
		icon: 'drop',
		group: 'perawatan',
		summary: 'Perawatan relaksasi telinga menggunakan lilin terapi khusus secara lembut oleh terapis.',
		benefit: 'Membantu memberi rasa hangat dan nyaman di area telinga, mengurangi rasa penat di kepala, serta mendukung relaksasi.',
	},
	{
		id: 'aromatherapy-massage',
		name: 'Aromatherapy Massage',
		icon: 'leaf',
		group: 'perawatan',
		summary: 'Pijat relaksasi seluruh badan yang dipadukan dengan minyak esensial aromaterapi pilihan yang menenangkan.',
		benefit: 'Membantu meredakan stres dan ketegangan pikiran, membuat napas terasa lebih lega, serta mendukung istirahat yang lebih berkualitas.',
	},
];

// ---------------------------------------------------------------- Galeri

export const galleryIntro = {
	title: 'Suasana ruang dan perlengkapan kami',
	text: 'Foto asli area resepsionis, ruang pijat, minyak herbal, dan sertifikat pelatihan terapis. Klik foto untuk melihat ukuran penuh.',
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
		caption: 'Sertifikat pelatihan pijat dan penanganan cedera',
		alt: 'Tiga sertifikat resmi pelatihan body massage, pijat tradisional, dan penanganan cedera atas nama terapis Triyanti',
		src: '/photos/sertifikat-terapis.jpg',
		width: 1392,
		height: 564,
	},
	{
		id: 'ruang',
		caption: 'Ruang pijat tertutup yang bersih dan tenang',
		alt: 'Ruang terapi tertutup Tiyan Massage dengan ranjang pijat kayu, tirai privasi cokelat, dan lampu dinding hangat',
		src: '/photos/ruang-terapi.jpg',
		width: 1152,
		height: 864,
	},
	{
		id: 'minyak',
		caption: 'Tersedia penjualan Minyak Urut Dayak khas Kalimantan',
		alt: 'Botol Minyak Urut Dayak herbal khas Kalimantan yang dijual di Tiyan Massage bersama diffuser aromaterapi dan lampu meja hangat',
		src: '/photos/minyak-herbal.jpg',
		width: 1152,
		height: 864,
	},
];

// ---------------------------------------------------------------- Keunggulan

export const whyIntro = {
	eyebrow: 'Keunggulan & Ulasan',
	title: 'Kenapa banyak tamu memilih Tiyan Massage',
	lead: 'Dua cabang di Grafika Barat dan Jatingaleh, Semarang, dengan ruang pijat tertutup, bersih, full AC, serta fasilitas gratis mandi air hangat dan minuman hangat.',
	placesEyebrow: 'Tampak Depan Cabang',
	placesTitle: 'Kenali lokasi dua cabang kami',
	placesLead: 'Agar lebih mudah ditemukan saat berkunjung, berikut tampilan depan cabang Grafika Barat dan Jatingaleh. Klik foto untuk memperbesar.',
	facilitiesTitle: 'Fasilitas kenyamanan untuk setiap tamu',
	facilitiesLead: 'Sudah termasuk di setiap kunjungan tanpa biaya tambahan.',
	reviewsTitle: 'Ulasan puas dari para tamu',
	reviewsLead:
		'Pengalaman nyata dan ulasan puas dari para tamu yang telah berkunjung ke cabang Grafika Barat dan Jatingaleh, tercatat langsung di Google Maps.',
};

export const googleReviewSummary = {
	average: '5.0',
	totalCount: 91,
	sourceLabel: 'Ulasan publik Google Maps',
	branches: [
		{
			branchId: 'cabang-1',
			label: 'Cabang 1',
			area: 'Grafika Barat',
			rating: '5.0',
			count: 53,
			url: branches[0].mapsUrl,
		},
		{
			branchId: 'cabang-2',
			label: 'Cabang 2',
			area: 'Jatingaleh',
			rating: '5.0',
			count: 38,
			url: branches[1].mapsUrl,
		},
	] satisfies GoogleReviewBranchSummary[],
};

/** Ulasan publik asli dari profil Google Maps Tiyan Massage Grafika Barat & Jatingaleh. */
export const googleReviews: GoogleReview[] = [
	{
		id: 'gmaps-ahmad',
		branchId: 'cabang-1',
		branchLabel: 'Cabang 1 · Grafika Barat',
		author: 'Ahmad Yunanto',
		rating: 5,
		quote:
			'Terapisnya mbx Tya pijetannya mantap sangat recomended. Capeknya langsung hilang, besok kesini lagi. Tempatnya bersih dan nyaman, parkirannya juga luas.',
		sourceUrl: branches[0].mapsUrl,
	},
	{
		id: 'gmaps-anggar',
		branchId: 'cabang-2',
		branchLabel: 'Cabang 2 · Jatingaleh',
		author: 'Anggar Setiawan',
		rating: 5,
		quote:
			'Pelayan nya ramah, pijatan nya enak, tempatnya mudah dijangkau pas disamping jalan tol. Sangat nyaman dan cocok skali buat yang lagi capek, aku rekomendasiin buat yg mau refresh badan.',
		sourceUrl: branches[1].mapsUrl,
	},
	{
		id: 'gmaps-babynana',
		branchId: 'cabang-1',
		branchLabel: 'Cabang 1 · Grafika Barat',
		author: 'Baby Nana',
		rating: 5,
		quote:
			'Pelayanan nya ramah, pijatan nya enak. Tiyan massage emg tempat yg pas buat refresh badan yang pgel2 dan capek.',
		sourceUrl: branches[0].mapsUrl,
	},
	{
		id: 'gmaps-citra',
		branchId: 'cabang-2',
		branchLabel: 'Cabang 2 · Jatingaleh',
		author: 'Citra Putri Pertiwi',
		rating: 5,
		quote:
			'Pijat disni terapisnya ramah, enak diajak ngobrol. Setelah pijat badan terasa enteng. Tempatnya juga nyaman bersih.',
		sourceUrl: branches[1].mapsUrl,
	},
	{
		id: 'gmaps-candra',
		branchId: 'cabang-1',
		branchLabel: 'Cabang 1 · Grafika Barat',
		author: 'Candra Pungki',
		rating: 5,
		quote:
			'Recomanded Shiatsu sama mba Rita badan jadi enak nginjaknya gk ngasal joss pokoke next balik lg.',
		sourceUrl: branches[0].mapsUrl,
	},
	{
		id: 'gmaps-novi',
		branchId: 'cabang-2',
		branchLabel: 'Cabang 2 · Jatingaleh',
		author: 'Novi',
		rating: 5,
		quote:
			'Baru pertama kali kesini, ngk kecewa tempatnya nyaman enak bersih terapisnya ramah dan pijatanya enak rekomend yg mau pijat2 capek.',
		sourceUrl: branches[1].mapsUrl,
	},
];

export const facilities: Facility[] = [
	{
		icon: 'room',
		title: 'Ruang pijat tertutup dan bersih',
		detail: 'Setiap ruang menjaga privasi tamu dengan sprei, handuk, dan perlengkapan yang selalu diganti bersih.',
	},
	{
		icon: 'ac',
		title: 'Full AC',
		detail: 'Seluruh ruang terapi ber-AC penuh sehingga suhu tetap sejuk, tidak pengap, dan nyaman selama sesi.',
	},
	{
		icon: 'shower',
		title: 'Free mandi air hangat',
		detail: 'Tersedia fasilitas bilas air hangat gratis setelah selesai pijat agar badan terasa makin bersih dan rileks.',
	},
	{
		icon: 'tea',
		title: 'Free minum hangat (jahe, teh)',
		detail: 'Gratis suguhan minuman hangat pilihan berupa wedang jahe atau teh hangat untuk menemani istirahat Anda.',
	},
];

export const reasons: Reason[] = [
	{
		icon: 'hand',
		title: 'Terapis ramah dan berpengalaman',
		text: 'Sebelum mulai, terapis menanyakan keluhan pegal Anda supaya bagian badan yang capek bisa ditangani dengan tepat.',
	},
	{
		icon: 'bloom',
		title: 'Pijat keluarga profesional (bukan plus-plus)',
		text: 'Layanan murni untuk kebugaran dan relaksasi keluarga, ditangani secara sopan serta nyaman untuk pria maupun wanita.',
	},
	{
		icon: 'bud',
		title: 'Dua cabang mudah dijangkau',
		text: 'Tersedia cabang Grafika Barat dan Jatingaleh di Semarang sehingga Anda bisa memilih lokasi terdekat dari rumah atau kantor.',
	},
	{
		icon: 'room',
		title: 'Ruang terapi yang terpisah',
		text: 'Setiap sesi dilakukan di ruang terapi tersendiri sehingga privasi Anda lebih terjaga dan dapat beristirahat dengan tenang tanpa terganggu tamu lain.',
	},
];

export const stepsIntro = {
	title: 'Cara memesan',
	lead: 'Setiap cabang punya admin dan jadwal sendiri. Susun pesan di samping agar jadwal Anda bisa langsung dikonfirmasi sebelum berangkat.',
	note: 'Tidak perlu buat akun atau unduh aplikasi. Setelah admin mengabarkan jam yang tersedia, Anda tinggal datang sesuai jadwal.',
	slipTitle: 'Susun pesan WhatsApp',
	slipLead: 'Pilih cabang dan layanan, lalu kirim pesan yang sudah siap ke WhatsApp admin cabang.',
};

export const steps: Step[] = [
	{
		stage: 'Sebelum berangkat',
		title: 'Pilih cabang dan layanan',
		text: 'Tentukan cabang terdekat dan jenis pijat, terapi, atau perawatan yang ingin Anda ambil.',
	},
	{
		stage: 'Konfirmasi jadwal',
		title: 'Kirim pesan ke admin cabang',
		text: 'Kirim pesan yang sudah disiapkan ke WhatsApp admin cabang untuk memastikan jam kosong hari ini atau besok.',
	},
	{
		stage: 'Saat tiba di lokasi',
		title: 'Sampaikan keluhan atau kebutuhan Anda',
		text: 'Sebelum sesi di ruang terapi dimulai, beri tahu terapis keluhan atau preferensi Anda, misalnya area badan yang pegal, tekanan pijat, atau kondisi kulit yang sensitif.',
	},
];

export const faqIntro = {
	title: 'Pertanyaan yang sering ditanyakan',
	lead: 'Informasi singkat seputar layanan pijat, minyak herbal, ruang terapi, dan cara booking di dua cabang kami.',
	helpTitle: 'Masih ada yang ingin ditanyakan?',
	helpText: 'Hubungi langsung admin cabang sebelum berangkat, termasuk jika Anda punya kondisi khusus atau ingin menanyakan tarif, promo, dan jadwal layanan.',
	helpCta: 'Susun pesan WhatsApp',
};

export const faqs: FaqItem[] = [
	{
		question: 'Apakah pijatannya sakit atau bikin badan pegal sesudahnya?',
		answer:
			'Sesuai semboyan kami "Pijetane kenceng, ora njarem", pijatan dibuat terasa mantap tanpa membuat badan sakit atau memar setelah selesai. Jika di tengah sesi terasa kurang pas atau ingin lebih pelan, Anda bebas langsung memberi tahu terapis kapan saja.',
	},
	{
		question: 'Apa beda Body Massage dan Pijat Shiatsu?',
		answer:
			'Body Massage adalah pijat urut seluruh badan menggunakan minyak pijat yang nyaman di kulit, cocok untuk meredakan capek dan pegal setelah beraktivitas. Sementara Pijat Shiatsu dilakukan dengan cara diinjak secara terukur oleh terapis dan fokus pada titik-titik tubuh yang paling pegal atau kaku, sehingga cocok untuk melepaskan ketegangan otot yang dalam serta melenturkan punggung dan pinggang. Untuk info tarif dan promo masing-masing layanan, Anda bisa langsung menghubungi admin cabang lewat WhatsApp.',
	},
	{
		question: 'Bagaimana jika kulit saya sensitif terhadap minyak pijat?',
		answer:
			'Kami memakai minyak urut herbal yang hangat dan ramah di kulit. Jika Anda punya kulit sensitif atau alergi terhadap bahan tertentu, cukup beri tahu terapis sebelum mulai agar bisa dipilihkan minyak yang lebih cocok.',
	},
	{
		question: 'Apakah aman untuk ibu hamil atau tamu dengan kondisi kesehatan tertentu?',
		answer:
			'Layanan di Tiyan Massage ditujukan untuk kebugaran dan relaksasi, bukan pengganti perawatan medis. Jika Anda sedang hamil, memiliki riwayat penyakit tertentu, baru menjalani operasi, atau ingin mengambil bekam dan ear candle, mohon beri tahu admin cabang sebelum booking.',
	},
	{
		question: 'Apakah ruang pijatnya tertutup dan terjaga privasinya?',
		answer:
			'Ya, setiap sesi dilakukan di ruang pijat tertutup yang tenang sehingga Anda bisa beristirahat dengan nyaman. Handuk dan perlengkapan selalu diganti dan disiapkan bersih sebelum tamu masuk.',
	},
	{
		question: 'Apakah harus booking dulu sebelum datang, dan bagaimana cara cek tarif atau promo?',
		answer:
			'Sebaiknya booking lebih dulu lewat WhatsApp admin cabang yang Anda tuju (Grafika Barat atau Jatingaleh) supaya jadwal langsung dipastikan sebelum berangkat. Melalui admin cabang, Anda juga bisa langsung menanyakan daftar tarif, info promo atau diskon hari ini, serta jadwal untuk seluruh layanan termasuk Aromatherapy Massage dan paket Couple Massage.',
	},
];

// ---------------------------------------------------------------- Cabang & testimoni

export const locationsIntro = {
	eyebrow: 'Lokasi & Reservasi',
	title: 'Dua cabang kami di Semarang',
	text: 'Pilih cabang terdekat untuk melihat peta, menyalin alamat, atau langsung menghubungi admin WhatsApp masing-masing cabang.',
};

/** Kosong = tampil keterangan placeholder. Isi hanya dengan ulasan asli yang diizinkan pelanggan. */
export const testimonials: Testimonial[] = [];

export const testimonialsIntro = {
	title: 'Kata tamu',
	empty: '[DATA ASLI] Ulasan tamu akan ditampilkan di sini setelah ada izin dari pelanggan yang bersangkutan.',
};

// ---------------------------------------------------------------- Footer

export const footer = {
	tagline: 'Pijat dan relaksasi di dua cabang Semarang Banyumanik.',
};
