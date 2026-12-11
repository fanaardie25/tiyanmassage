import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Motion dial 1-2: hanya dua gerak, keduanya pelan.
 * 1. Konten naik 16px sambil muncul (1.1 detik, ease keluar), agar mata tahu bagian baru dimulai.
 * 2. Garis pemisah teratai tergambar dari ujung ke tengah, sekali, saat masuk layar.
 * Tidak ada loop, bounce, atau elastic. Semua mati di prefers-reduced-motion.
 */
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
	gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
		const delay = Number(el.dataset.revealDelay ?? 0);
		gsap.fromTo(
			el,
			{ opacity: 0, y: 16 },
			{
				opacity: 1,
				y: 0,
				duration: 1.1,
				delay,
				ease: 'power2.out',
				scrollTrigger: { trigger: el, start: 'top 88%', once: true },
			},
		);
	});

	gsap.utils.toArray<SVGElement>('.lotus-divider').forEach((svg) => {
		const lines = svg.querySelectorAll('.divider-line');
		const flower = svg.querySelector('.divider-flower');
		gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
		gsap.set(flower, { opacity: 0 });
		const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 90%', once: true } });
		tl.to(lines, { strokeDashoffset: 0, duration: 1.8, ease: 'power1.inOut' }).to(
			flower,
			{ opacity: 1, duration: 1.0, ease: 'power1.out' },
			'-=0.9',
		);
	});

	// Dipanggil otomatis saat media query berubah (mis. pengguna menyalakan reduced-motion)
	return () => {
		ScrollTrigger.getAll().forEach((t) => t.kill());
		gsap.set('[data-reveal]', { clearProps: 'all' });
		gsap.set('.divider-line, .divider-flower', { clearProps: 'all' });
	};
});

window.addEventListener('pagehide', () => mm.revert());
