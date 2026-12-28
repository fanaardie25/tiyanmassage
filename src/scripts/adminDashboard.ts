type RangeKey = '7d' | '28d' | '90d';

interface AuthCheckResponse {
	authenticated: boolean;
	configured: boolean;
	user?: { username: string; displayName: string };
	message?: string;
}

interface SiteDailyPoint {
	date: string;
	pageviews: number;
	uniqueVisitors: number;
	waClicks: number;
	mapsClicks: number;
}

interface DashboardResponse {
	generatedAt: string;
	user: { username: string; displayName: string };
	range: { key: RangeKey; days: number; startDate: string; endDate: string };
	siteTraffic: {
		firstRecordedDate: string | null;
		summary: {
			pageviews: number;
			uniqueVisitors: number;
			waClicks: number;
			mapsClicks: number;
			conversionRate: number;
			prevPageviews: number;
			prevUniqueVisitors: number;
			prevWaClicks: number;
			prevMapsClicks: number;
		};
		daily: SiteDailyPoint[];
		waByBranch: { id: string; label: string; clicks: number }[];
		mapsByBranch: { id: string; label: string; clicks: number }[];
		waByPlacement: { key: string; label: string; clicks: number }[];
		topServices: { service: string; clicks: number }[];
		sources: { source: string; views: number; visitors: number }[];
		devices: { key: string; label: string; views: number; visitors: number }[];
	};
}

const AUTH_API = '/api/auth.php';
const DASHBOARD_API = '/api/dashboard.php';
const SVG_NS = 'http://www.w3.org/2000/svg';

const numFmt = new Intl.NumberFormat('id-ID');
const dateShortFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' });
const dateFullFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('id-ID', {
	day: 'numeric',
	month: 'short',
	hour: '2-digit',
	minute: '2-digit',
});

let currentRange: RangeKey = '28d';

function byId<T extends HTMLElement = HTMLElement>(id: string): T | null {
	return document.getElementById(id) as T | null;
}

function escapeHtml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function formatDateId(isoDate: string, full = false): string {
	const parsed = new Date(`${isoDate}T00:00:00`);
	if (Number.isNaN(parsed.getTime())) return isoDate;
	return full ? dateFullFmt.format(parsed) : dateShortFmt.format(parsed);
}

function formatDelta(current: number, previous: number): string {
	if (previous <= 0) {
		return current > 0 ? 'Periode awal tercatat' : 'Belum ada pembanding';
	}
	const diffPct = Math.round(((current - previous) / previous) * 100);
	const sign = diffPct > 0 ? '+' : '';
	return `${sign}${diffPct}% vs periode lalu`;
}

function showView(view: 'checking' | 'login' | 'dashboard'): void {
	const vChecking = byId('view-checking');
	const vLogin = byId('view-login');
	const vDash = byId('view-dashboard');
	if (vChecking) vChecking.hidden = view !== 'checking';
	if (vLogin) vLogin.hidden = view !== 'login';
	if (vDash) vDash.hidden = view !== 'dashboard';
}

function setLoginError(message: string): void {
	const el = byId('login-error');
	if (!el) return;
	if (!message) {
		el.hidden = true;
		el.textContent = '';
		return;
	}
	el.textContent = message;
	el.hidden = false;
}

function updateRangeButtons(): void {
	document.querySelectorAll<HTMLButtonElement>('.range-btn').forEach((btn) => {
		const active = btn.dataset.range === currentRange;
		btn.setAttribute('aria-pressed', String(active));
		btn.classList.toggle('bg-olive', active);
		btn.classList.toggle('text-ivory', active);
		btn.classList.toggle('text-wood', !active);
		btn.classList.toggle('hover:text-olive', !active);
	});
}

function svgEl<K extends keyof SVGElementTagNameMap>(
	tag: K,
	attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
	const node = document.createElementNS(SVG_NS, tag);
	for (const [k, v] of Object.entries(attrs)) {
		node.setAttribute(k, String(v));
	}
	return node;
}

function renderSiteChart(daily: SiteDailyPoint[]): void {
	const svg = document.getElementById('site-chart-svg') as SVGSVGElement | null;
	const emptyEl = byId('site-chart-empty');
	const wrapEl = byId('site-chart-wrap');
	const readoutEl = byId('site-chart-readout');
	if (!svg || !emptyEl || !wrapEl || !readoutEl) return;

	const hasData = daily.some((d) => d.uniqueVisitors > 0 || d.pageviews > 0 || d.waClicks > 0);
	emptyEl.hidden = hasData;
	wrapEl.hidden = !hasData;
	if (!hasData) {
		readoutEl.textContent = 'Belum ada aktivitas kunjungan di rentang tanggal ini.';
		return;
	}

	svg.innerHTML = '';
	const width = 840;
	const height = 240;
	const padLeft = 44;
	const padRight = 16;
	const padTop = 18;
	const padBottom = 34;
	const plotW = width - padLeft - padRight;
	const plotH = height - padTop - padBottom;

	const maxVal = Math.max(
		4,
		...daily.map((d) => Math.max(d.uniqueVisitors, d.waClicks)),
	);
	const niceMax = Math.ceil(maxVal / 4) * 4;

	[0, 0.5, 1].forEach((ratio) => {
		const y = padTop + plotH - ratio * plotH;
		svg.appendChild(
			svgEl('line', {
				x1: padLeft,
				x2: width - padRight,
				y1: y,
				y2: y,
				stroke: '#5A4636',
				'stroke-opacity': ratio === 0 ? '0.32' : '0.14',
				'stroke-width': 1,
			}),
		);
		const label = svgEl('text', {
			x: padLeft - 8,
			y: y + 4,
			'text-anchor': 'end',
			fill: '#5A4636',
			'font-size': 11,
		});
		label.textContent = numFmt.format(Math.round(niceMax * ratio));
		svg.appendChild(label);
	});

	const slotW = plotW / Math.max(1, daily.length);
	const pairW = Math.min(26, Math.max(4, slotW * 0.72));
	const singleW = Math.max(2, pairW * 0.46);
	const gap = Math.max(1, pairW * 0.08);
	const tickStep = daily.length <= 10 ? 1 : daily.length <= 31 ? 4 : 12;

	const setReadout = (pt: SiteDailyPoint) => {
		readoutEl.innerHTML = `<span class="font-semibold text-olive">${escapeHtml(formatDateId(pt.date, true))}</span> · Pengunjung unik: <strong class="tabular-nums text-olive">${numFmt.format(pt.uniqueVisitors)}</strong> · Kunjungan halaman: <strong class="tabular-nums text-olive">${numFmt.format(pt.pageviews)}</strong> · Klik WhatsApp: <strong class="tabular-nums text-whatsapp">${numFmt.format(pt.waClicks)}</strong> · Klik Maps: <strong class="tabular-nums text-olive">${numFmt.format(pt.mapsClicks)}</strong>`;
	};

	const latest = daily[daily.length - 1];
	if (latest) setReadout(latest);

	daily.forEach((pt, idx) => {
		const centerX = padLeft + idx * slotW + slotW / 2;
		const vH = (pt.uniqueVisitors / niceMax) * plotH;
		const wH = (pt.waClicks / niceMax) * plotH;

		const group = svgEl('g', { tabindex: 0, class: 'cursor-pointer focus:outline-none' });

		const hit = svgEl('rect', {
			x: padLeft + idx * slotW,
			y: padTop,
			width: slotW,
			height: plotH,
			fill: 'transparent',
		});
		group.appendChild(hit);

		if (vH > 0) {
			group.appendChild(
				svgEl('rect', {
					x: centerX - pairW / 2,
					y: padTop + plotH - vH,
					width: singleW,
					height: Math.max(2, vH),
					rx: 2,
					fill: '#2C3E35',
				}),
			);
		}
		if (wH > 0) {
			group.appendChild(
				svgEl('rect', {
					x: centerX - pairW / 2 + singleW + gap,
					y: padTop + plotH - wH,
					width: singleW,
					height: Math.max(2, wH),
					rx: 2,
					fill: '#1B6B40',
				}),
			);
		}

		group.addEventListener('mouseenter', () => setReadout(pt));
		group.addEventListener('focus', () => setReadout(pt));
		group.addEventListener('click', () => setReadout(pt));
		svg.appendChild(group);

		if (idx % tickStep === 0 || idx === daily.length - 1) {
			const xLabel = svgEl('text', {
				x: centerX,
				y: height - 10,
				'text-anchor': idx === 0 ? 'start' : idx === daily.length - 1 ? 'end' : 'middle',
				fill: '#5A4636',
				'font-size': 11,
			});
			xLabel.textContent = formatDateId(pt.date);
			svg.appendChild(xLabel);
		}
	});
}

function renderBarList(
	containerId: string,
	rows: { label: string; value: number; sub?: string; barClass?: string }[],
	emptyMessage: string,
): void {
	const el = byId(containerId);
	if (!el) return;

	if (rows.length === 0) {
		el.innerHTML = `<p class="text-xs leading-relaxed text-wood">${escapeHtml(emptyMessage)}</p>`;
		return;
	}

	const max = Math.max(1, ...rows.map((r) => r.value));
	el.innerHTML = rows
		.map((row) => {
			const pct = Math.max(4, Math.round((row.value / max) * 100));
			const barTone = row.barClass ?? 'bg-olive';
			return `
				<div>
					<div class="flex items-baseline justify-between gap-3 text-sm">
						<span class="truncate font-medium text-ink">${escapeHtml(row.label)}</span>
						<span class="shrink-0 text-xs font-semibold tabular-nums text-olive">
							${numFmt.format(row.value)}${row.sub ? ` <span class="font-normal text-wood">${escapeHtml(row.sub)}</span>` : ''}
						</span>
					</div>
					<div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-sand">
						<div class="h-full rounded-full ${barTone}" style="width: ${pct}%"></div>
					</div>
				</div>
			`;
		})
		.join('');
}

function renderDashboard(data: DashboardResponse): void {
	const userLabel = byId('admin-user-label');
	if (userLabel) userLabel.textContent = data.user.displayName || data.user.username;

	const periodEl = byId('dashboard-period-label');
	if (periodEl) {
		periodEl.textContent = `Periode ${formatDateId(data.range.startDate, true)} sampai ${formatDateId(data.range.endDate, true)} (${data.range.days} hari terakhir)`;
	}

	const updatedEl = byId('dashboard-updated-label');
	if (updatedEl) {
		const d = new Date(data.generatedAt);
		updatedEl.textContent = Number.isNaN(d.getTime()) ? '' : `Diperbarui ${timeFmt.format(d)} WIB`;
	}

	const s = data.siteTraffic.summary;
	const waTotalEl = byId('metric-wa-total');
	const waRateEl = byId('metric-wa-rate');
	const waDeltaEl = byId('metric-wa-delta');
	const branchShareEl = byId('metric-branch-share');
	const b1El = byId('metric-branch-1');
	const b2El = byId('metric-branch-2');
	const bar1 = byId('branch-bar-1');
	const bar2 = byId('branch-bar-2');

	if (waTotalEl) waTotalEl.textContent = numFmt.format(s.waClicks);
	if (waRateEl) {
		waRateEl.textContent =
			s.uniqueVisitors > 0
				? `${s.conversionRate.toFixed(1)}% dari pengunjung unik mengklik tombol WhatsApp`
				: 'Menunggu data kunjungan pertama dari pengunjung situs';
	}
	if (waDeltaEl) waDeltaEl.textContent = formatDelta(s.waClicks, s.prevWaClicks);

	const c1 = data.siteTraffic.waByBranch.find((b) => b.id === 'cabang-1')?.clicks ?? 0;
	const c2 = data.siteTraffic.waByBranch.find((b) => b.id === 'cabang-2')?.clicks ?? 0;
	if (b1El) b1El.textContent = numFmt.format(c1);
	if (b2El) b2El.textContent = numFmt.format(c2);
	const totalBranch = c1 + c2;
	if (bar1 && bar2) {
		const p1 = totalBranch > 0 ? Math.round((c1 / totalBranch) * 100) : 50;
		const p2 = 100 - p1;
		bar1.style.width = `${p1}%`;
		bar2.style.width = `${p2}%`;
		if (branchShareEl) {
			branchShareEl.textContent =
				totalBranch > 0 ? `${p1}% Grafika Barat · ${p2}% Jatingaleh` : 'Belum ada klik cabang';
		}
	}

	const visEl = byId('metric-visitors');
	const visDeltaEl = byId('metric-visitors-delta');
	const pvEl = byId('metric-pageviews');
	const pvDeltaEl = byId('metric-pageviews-delta');
	const mapsTotalEl = byId('metric-maps-total');
	const mapsDeltaEl = byId('metric-maps-delta');
	const mapsBranchEl = byId('metric-maps-branch');

	if (visEl) visEl.textContent = numFmt.format(s.uniqueVisitors);
	if (visDeltaEl) visDeltaEl.textContent = formatDelta(s.uniqueVisitors, s.prevUniqueVisitors);
	if (pvEl) pvEl.textContent = numFmt.format(s.pageviews);
	if (pvDeltaEl) pvDeltaEl.textContent = formatDelta(s.pageviews, s.prevPageviews);
	if (mapsTotalEl) mapsTotalEl.textContent = numFmt.format(s.mapsClicks);
	if (mapsDeltaEl) mapsDeltaEl.textContent = formatDelta(s.mapsClicks, s.prevMapsClicks);

	const m1 = data.siteTraffic.mapsByBranch.find((b) => b.id === 'cabang-1')?.clicks ?? 0;
	const m2 = data.siteTraffic.mapsByBranch.find((b) => b.id === 'cabang-2')?.clicks ?? 0;
	if (mapsBranchEl) {
		mapsBranchEl.textContent = `Grafika Barat: ${numFmt.format(m1)} · Jatingaleh: ${numFmt.format(m2)}`;
	}

	const trackerNote = byId('site-tracker-note');
	if (trackerNote) {
		trackerNote.textContent = data.siteTraffic.firstRecordedDate
			? `Tercatat langsung di server cPanel sejak ${formatDateId(data.siteTraffic.firstRecordedDate, true)}.`
			: 'Dicatat langsung di server website Anda (real-time, tidak terblokir adblocker).';
	}

	renderSiteChart(data.siteTraffic.daily);

	renderBarList(
		'sources-list',
		data.siteTraffic.sources.map((src) => ({
			label: src.source,
			value: src.visitors,
			sub: `(${numFmt.format(src.views)} halaman)`,
		})),
		'Belum ada data sumber pengunjung di rentang tanggal ini.',
	);

	const siteDevicesEl = byId('site-devices-list');
	if (siteDevicesEl) {
		if (data.siteTraffic.devices.length === 0) {
			siteDevicesEl.innerHTML = '<p class="text-xs text-wood">Belum ada data perangkat.</p>';
		} else {
			const totalDev = Math.max(
				1,
				data.siteTraffic.devices.reduce((acc, item) => acc + item.visitors, 0),
			);
			siteDevicesEl.innerHTML = data.siteTraffic.devices
				.map((dev) => {
					const pct = Math.round((dev.visitors / totalDev) * 100);
					return `<div class="rounded-lg border border-wood/20 bg-ivory px-3.5 py-2 text-xs">
						<span class="font-semibold text-olive">${escapeHtml(dev.label)}</span>
						<span class="ml-2 tabular-nums text-wood">${numFmt.format(dev.visitors)} (${pct}%)</span>
					</div>`;
				})
				.join('');
		}
	}

	renderBarList(
		'wa-placement-list',
		data.siteTraffic.waByPlacement.map((p) => ({
			label: p.label,
			value: p.clicks,
			sub: 'klik',
			barClass: 'bg-whatsapp',
		})),
		'Belum ada klik tombol WhatsApp tercatat di rentang tanggal ini.',
	);

	renderBarList(
		'top-services-list',
		data.siteTraffic.topServices.map((svc) => ({
			label: svc.service,
			value: svc.clicks,
			sub: 'pilihan',
			barClass: 'bg-wood',
		})),
		'Belum ada pilihan layanan dari slip booking di rentang ini.',
	);
}

async function loadDashboard(): Promise<void> {
	const loadingEl = byId('dashboard-loading');
	const errorEl = byId('dashboard-error');
	const errorTextEl = byId('dashboard-error-text');
	const contentEl = byId('dashboard-content');
	const refreshBtn = byId<HTMLButtonElement>('refresh-dashboard-btn');

	if (loadingEl) loadingEl.hidden = false;
	if (errorEl) errorEl.hidden = true;
	if (refreshBtn) refreshBtn.disabled = true;

	try {
		const url = `${DASHBOARD_API}?range=${encodeURIComponent(currentRange)}`;
		const res = await fetch(url, { credentials: 'same-origin' });

		if (res.status === 401) {
			showView('login');
			setLoginError('Sesi Anda telah berakhir. Silakan masuk kembali.');
			return;
		}

		const payload = (await res.json()) as DashboardResponse & { error?: string };
		if (!res.ok) {
			throw new Error(payload.error || `Server mengembalikan status ${res.status}.`);
		}

		renderDashboard(payload);
		if (contentEl) contentEl.hidden = false;
	} catch (err) {
		if (contentEl) contentEl.hidden = true;
		if (errorEl) errorEl.hidden = false;
		if (errorTextEl) {
			errorTextEl.textContent =
				err instanceof Error ? err.message : 'Tidak dapat menghubungi server panel trafik.';
		}
	} finally {
		if (loadingEl) loadingEl.hidden = true;
		if (refreshBtn) refreshBtn.disabled = false;
	}
}

async function checkSession(): Promise<void> {
	showView('checking');
	const configNotice = byId('login-config-notice');

	try {
		const res = await fetch(AUTH_API, { credentials: 'same-origin' });
		const text = await res.text();
		let data: AuthCheckResponse | null = null;
		try {
			data = JSON.parse(text) as AuthCheckResponse;
		} catch {
			data = null;
		}

		if (!res.ok || !data || !data.configured) {
			showView('login');
			if (configNotice) configNotice.hidden = false;
			return;
		}

		if (configNotice) configNotice.hidden = true;

		if (data.authenticated) {
			showView('dashboard');
			updateRangeButtons();
			await loadDashboard();
		} else {
			showView('login');
		}
	} catch {
		showView('login');
		if (configNotice) configNotice.hidden = false;
	}
}

function bindEvents(): void {
	const loginForm = byId<HTMLFormElement>('admin-login-form');
	const usernameEl = byId<HTMLInputElement>('admin-username');
	const passwordEl = byId<HTMLInputElement>('admin-password');
	const submitBtn = byId<HTMLButtonElement>('login-submit-btn');
	const togglePwBtn = byId<HTMLButtonElement>('toggle-password-btn');

	togglePwBtn?.addEventListener('click', () => {
		if (!passwordEl) return;
		const showing = passwordEl.type === 'text';
		passwordEl.type = showing ? 'password' : 'text';
		togglePwBtn.setAttribute('aria-pressed', String(!showing));
		togglePwBtn.textContent = showing ? 'Tampilkan' : 'Sembunyikan';
	});

	loginForm?.addEventListener('submit', async (e) => {
		e.preventDefault();
		setLoginError('');

		const username = usernameEl?.value.trim() ?? '';
		const password = passwordEl?.value ?? '';
		if (!username || !password) {
			setLoginError('Nama pengguna dan kata sandi wajib diisi.');
			return;
		}

		if (submitBtn) {
			submitBtn.disabled = true;
			submitBtn.textContent = 'Memeriksa akun...';
		}

		try {
			const res = await fetch(AUTH_API, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'same-origin',
				body: JSON.stringify({ action: 'login', username, password }),
			});
			const text = await res.text();
			let data: { ok?: boolean; error?: string } = {};
			try {
				data = JSON.parse(text) as { ok?: boolean; error?: string };
			} catch {
				throw new Error(
					'Endpoint PHP (/api/auth.php) tidak mengembalikan JSON. Pastikan situs berjalan di server PHP cPanel.',
				);
			}

			if (!res.ok || !data.ok) {
				setLoginError(data.error || 'Gagal masuk. Periksa kembali akun Anda.');
				return;
			}

			if (passwordEl) passwordEl.value = '';
			showView('dashboard');
			updateRangeButtons();
			await loadDashboard();
		} catch (err) {
			setLoginError(
				err instanceof Error ? err.message : 'Gagal menghubungi server autentikasi.',
			);
		} finally {
			if (submitBtn) {
				submitBtn.disabled = false;
				submitBtn.textContent = 'Masuk ke Panel Trafik';
			}
		}
	});

	document.querySelectorAll<HTMLButtonElement>('.range-btn').forEach((btn) => {
		btn.addEventListener('click', () => {
			const next = btn.dataset.range as RangeKey | undefined;
			if (!next || next === currentRange) return;
			currentRange = next;
			updateRangeButtons();
			void loadDashboard();
		});
	});

	byId('refresh-dashboard-btn')?.addEventListener('click', () => {
		void loadDashboard();
	});

	byId('dashboard-retry-btn')?.addEventListener('click', () => {
		void loadDashboard();
	});

	byId('logout-btn')?.addEventListener('click', async () => {
		try {
			await fetch(AUTH_API, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				credentials: 'same-origin',
				body: JSON.stringify({ action: 'logout' }),
			});
		} finally {
			setLoginError('');
			showView('login');
		}
	});
}

if (document.getElementById('admin-app')) {
	bindEvents();
	void checkSession();
}
