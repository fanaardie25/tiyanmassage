import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Reveal sekali jalan untuk menjaga ketenangan ruang terapi; nonaktif otomatis pada reduced-motion.
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
	gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
		const delay = Number(el.dataset.revealDelay ?? 0);
		gsap.fromTo(
			el,
			{ opacity: 0, y: 14 },
			{
				opacity: 1,
				y: 0,
				duration: 1.0,
				delay,
				ease: 'power2.out',
				scrollTrigger: { trigger: el, start: 'top 89%', once: true },
			},
		);
	});

	gsap.utils.toArray<SVGElement>('.lotus-divider').forEach((svg) => {
		const lines = svg.querySelectorAll('.divider-line');
		const flower = svg.querySelector('.divider-flower');
		gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
		gsap.set(flower, { opacity: 0 });
		const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 91%', once: true } });
		tl.to(lines, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' }).to(
			flower,
			{ opacity: 1, duration: 0.9, ease: 'power1.out' },
			'-=0.8',
		);
	});

	return () => {
		ScrollTrigger.getAll().forEach((t) => t.kill());
		gsap.set('[data-reveal]', { clearProps: 'all' });
		gsap.set('.divider-line, .divider-flower', { clearProps: 'all' });
	};
});

window.addEventListener('pagehide', () => mm.revert());
