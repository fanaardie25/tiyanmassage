import { branches } from '../data/massageData';

type EventType = 'pageview' | 'wa_click' | 'maps_click';

interface TrackPayload {
	type: EventType;
	path: string;
	referrer?: string;
	utmSource?: string;
	branch?: string;
	placement?: string;
	meta?: string;
}

const ENDPOINT = '/api/track.php';

function sendEvent(payload: TrackPayload): void {
	if (typeof window === 'undefined') return;
	if (window.location.pathname.startsWith('/admin')) return;

	const body = JSON.stringify(payload);
	try {
		if (typeof navigator.sendBeacon === 'function') {
			const blob = new Blob([body], { type: 'application/json' });
			navigator.sendBeacon(ENDPOINT, blob);
			return;
		}
		void fetch(ENDPOINT, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body,
			keepalive: true,
			credentials: 'same-origin',
		}).catch(() => {});
	} catch {
		// Abaikan error pelacakan agar interaksi tamu tidak pernah terganggu.
	}
}

function detectBranchFromHref(href: string): string {
	for (const branch of branches) {
		if (href.includes(branch.whatsapp) || href === branch.mapsUrl) {
			return branch.id;
		}
	}
	if (href.includes('TIYAN+MASSAGE+BANYUMANIK')) return 'cabang-1';
	if (href.includes('Tiyan+Massage+Jatingaleh')) return 'cabang-2';
	return '';
}

function detectPlacement(el: Element): string {
	if (el.closest('#wa-float-dock')) return 'floating-wa';
	if (el.closest('#booking-slip')) return 'booking-slip';
	if (el.closest('#cabang')) return 'lokasi';
	if (el.closest('#keunggulan')) return 'keunggulan';
	if (el.closest('footer')) return 'footer';
	return 'lainnya';
}

function readSelectedService(el: Element): string {
	if (!el.closest('#booking-slip')) return '';
	const select = document.getElementById('booking-service') as HTMLSelectElement | null;
	return select?.value?.trim() ?? '';
}

function initAnalytics(): void {
	if (typeof window === 'undefined') return;
	if (window.location.pathname.startsWith('/admin')) return;

	const params = new URLSearchParams(window.location.search);
	const utmSource = params.get('utm_source')?.trim() ?? '';

	sendEvent({
		type: 'pageview',
		path: window.location.pathname || '/',
		referrer: document.referrer || '',
		utmSource,
	});

	document.addEventListener(
		'click',
		(event) => {
			const target = event.target as Element | null;
			const anchor = target?.closest<HTMLAnchorElement>('a[href]');
			if (!anchor) return;
			const href = anchor.href || '';

			if (href.includes('wa.me/')) {
				sendEvent({
					type: 'wa_click',
					path: window.location.pathname || '/',
					branch: detectBranchFromHref(href),
					placement: detectPlacement(anchor),
					meta: readSelectedService(anchor),
				});
				return;
			}

			if (href.includes('google.com/maps')) {
				sendEvent({
					type: 'maps_click',
					path: window.location.pathname || '/',
					branch: detectBranchFromHref(href),
					placement: detectPlacement(anchor),
				});
			}
		},
		{ capture: true },
	);

	const bookingForm = document.getElementById('booking-composer');
	bookingForm?.addEventListener('submit', () => {
		const waLink = document.getElementById('booking-wa-link') as HTMLAnchorElement | null;
		const href = waLink?.href ?? '';
		sendEvent({
			type: 'wa_click',
			path: window.location.pathname || '/',
			branch: detectBranchFromHref(href),
			placement: 'booking-slip',
			meta: readSelectedService(bookingForm),
		});
	});
}

initAnalytics();
