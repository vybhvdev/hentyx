const proxy = (url) => url ? `/api/proxy?url=${encodeURIComponent(url)}` : '';

const toThumbUrl = (url) => url ? url.replace(/(\/\d+)(\.[^./?#]+)(\?.*)?$/, '$1t$2$3') : '';

const escapeHtml = (str) => String(str || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
}[c]));

const LANG_SVG = {
    EN: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#b22234"/><path d="M0 2h20M0 5h20M0 8h20M0 11h20" stroke="#fff" stroke-width="1.4"/><rect width="9" height="7.5" fill="#3c3b6e"/><circle cx="2.5" cy="2" r=".6" fill="#fff"/><circle cx="5.5" cy="2" r=".6" fill="#fff"/><circle cx="4" cy="3.8" r=".6" fill="#fff"/><circle cx="2.5" cy="5.5" r=".6" fill="#fff"/><circle cx="5.5" cy="5.5" r=".6" fill="#fff"/></svg>`,
    JP: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#fff"/><circle cx="10" cy="7" r="4" fill="#bc002d"/></svg>`,
    ZH: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#de2910"/><polygon points="4,1.8 4.6,3.6 6.5,3.6 5,4.7 5.5,6.5 4,5.4 2.5,6.5 3,4.7 1.5,3.6 3.4,3.6" fill="#ffde00"/><circle cx="8" cy="2" r=".6" fill="#ffde00"/><circle cx="9" cy="3.5" r=".6" fill="#ffde00"/><circle cx="9" cy="5.5" r=".6" fill="#ffde00"/><circle cx="8" cy="7" r=".6" fill="#ffde00"/></svg>`,
    KO: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#fff"/><path d="M10 3.5a3.5 3.5 0 0 1 0 7a1.75 1.75 0 0 1 0-3.5a1.75 1.75 0 0 0 0-3.5" fill="#cd2e3a"/><path d="M10 10.5a3.5 3.5 0 0 1 0-7a1.75 1.75 0 0 1 0 3.5a1.75 1.75 0 0 0 0 3.5" fill="#0047a0"/></svg>`,
    ES: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#aa151b"/><rect y="3.5" width="20" height="7" fill="#f1bf00"/></svg>`,
    FR: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="6.7" height="14" fill="#0055a4"/><rect x="6.7" width="6.6" height="14" fill="#fff"/><rect x="13.3" width="6.7" height="14" fill="#ef4135"/></svg>`,
    DE: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="4.7" fill="#000"/><rect y="4.7" width="20" height="4.6" fill="#dd0000"/><rect y="9.3" width="20" height="4.7" fill="#ffce00"/></svg>`,
    RU: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="4.7" fill="#fff"/><rect y="4.7" width="20" height="4.6" fill="#0039a6"/><rect y="9.3" width="20" height="4.7" fill="#d52b1e"/></svg>`,
    ID: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="7" fill="#ce1126"/><rect y="7" width="20" height="7" fill="#fff"/></svg>`,
    PT: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="8" height="14" fill="#006600"/><rect x="8" width="12" height="14" fill="#ff0000"/></svg>`,
    VI: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#da251d"/><polygon points="10,3 11.2,6.4 14.8,6.4 11.9,8.5 13,11.8 10,9.7 7,11.8 8.1,8.5 5.2,6.4 8.8,6.4" fill="#ff0"/></svg>`,
    TH: `<svg class="lang-flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#a51931"/><rect y="2.3" width="20" height="9.4" fill="#fff"/><rect y="4.6" width="20" height="4.8" fill="#2d2a4a"/></svg>`
};

function inferLangFromTitle(title) {
    const raw = String(title || '').toLowerCase();
    if (/\[english\]|\(english\)/.test(raw)) return 'EN';
    if (/\[japanese\]|\(japanese\)/.test(raw)) return 'JP';
    if (/\[chinese\]|\(chinese\)/.test(raw)) return 'ZH';
    if (/\[korean\]|\(korean\)/.test(raw)) return 'KO';
    if (/\[spanish\]|\(spanish\)/.test(raw)) return 'ES';
    if (/\[french\]|\(french\)/.test(raw)) return 'FR';
    if (/\[german\]|\(german\)/.test(raw)) return 'DE';
    if (/\[portuguese\]|\(portuguese\)/.test(raw)) return 'PT';
    if (/\[russian\]|\(russian\)/.test(raw)) return 'RU';
    if (/\[indonesian\]|\(indonesian\)/.test(raw)) return 'ID';
    if (/\[vietnamese\]|\(vietnamese\)/.test(raw)) return 'VI';
    if (/\[thai\]|\(thai\)/.test(raw)) return 'TH';
    return '';
}

function renderLangBadge(lang) {
    const code = String(lang || '').toUpperCase();
    if (!code) return '';
    return `<span class="lang-badge" title="${escapeHtml(code)}">${LANG_SVG[code] || ''}<span>${escapeHtml(code)}</span></span>`;
}

function renderCoverImg(coverUrl, title, index) {
    if (!coverUrl) return '';
    const displayUrl = toThumbUrl(coverUrl);
    const loading = index < 8 ? 'eager' : 'lazy';
    return `<img class="cover-img" src="${proxy(displayUrl)}" alt="${escapeHtml(title)}" loading="${loading}" decoding="async" data-cover-src="${escapeHtml(displayUrl)}">`;
}

function renderGalleryCard(item, index) {
    const id = item.id ?? item.manga_id;
    const cover = item.cover || '';
    const title = item.title || 'Untitled';
    const lang = item.lang || inferLangFromTitle(title);
    return `
        <a href="gallery.html?id=${encodeURIComponent(id)}&cover=${encodeURIComponent(cover)}" class="card">
            <div class="cover-wrap ${cover ? 'loading' : 'is-error'}">
                ${renderLangBadge(lang)}
                ${renderCoverImg(cover, title, index)}
            </div>
            <div class="card-title">${escapeHtml(title)}</div>
        </a>
    `;
}

function initCoverImages(container) {
    container.querySelectorAll('img[data-cover-src]').forEach(img => {
        const wrap = img.closest('.cover-wrap, .pop-card');
        const markLoaded = () => {
            img.classList.add('loaded');
            if (wrap) wrap.classList.remove('loading', 'is-error');
        };
        img.onload = () => {
            if (img.naturalWidth > 0) markLoaded();
        };
        img.onerror = () => {
            const retries = parseInt(img.dataset.retries || '0', 10);
            if (retries < 2) {
                img.dataset.retries = String(retries + 1);
                setTimeout(() => {
                    img.src = `${proxy(img.dataset.coverSrc)}&retry=${retries + 1}_${Date.now()}`;
                }, 1200 * (retries + 1));
            } else {
                img.style.display = 'none';
                if (wrap) {
                    wrap.classList.remove('loading');
                    wrap.classList.add('is-error');
                }
            }
        };
        if (img.complete && img.naturalWidth > 0) {
            markLoaded();
        }
    });
}
