/* Reads products.json and draws the cards. To add a product, add an entry to products.json. Nothing here needs to change. */
const BTN = (p) => {
  const repo = 'https://github.com/' + p.repo;
  if (p.status === 'released') return `<a class="btn main small" href="${p.downloadUrl || repo + '/releases/latest'}">Download</a>`;
  if (p.status === 'soon')     return `<span class="btn soon small">Coming soon</span>`;
  return `<a class="btn small" href="${repo}">View on GitHub</a>`;
};
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pageOf = (p) => p.page || ('product.html?p=' + encodeURIComponent(p.id));
const imgOf = (p, base) => (/^https?:/.test(p.image) ? p.image : (base || '') + p.image);

async function load() {
  const r = await fetch('products.json', { cache: 'no-cache' });
  return (await r.json()).products;
}
function card(p) {
  return `<article class="pcard"><div class="shot"><img src="${esc(imgOf(p))}" alt="${esc(p.name)} screenshot" loading="lazy"></div>
  <div class="txt"><span class="tag">${p.kind === 'plugin' ? 'Plug-in' : 'Mac app'}${p.experimental ? ' \u00b7 Experimental' : ''}</span>
  <h3>${esc(p.name)}</h3><p>${esc(p.tagline)}</p>
  <div class="row"><a class="btn small" href="${esc(pageOf(p))}">Details</a>${BTN(p)}</div></div></article>`;
}
async function drawHub() {
  const ps = await load();
  const fill = (id, list) => { const el = document.getElementById(id); if (el) el.innerHTML = list.map(card).join('') || '<p class="caption">Nothing here yet.</p>'; };
  fill('plugins', ps.filter((p) => p.kind === 'plugin'));
  fill('apps', ps.filter((p) => p.kind !== 'plugin'));
  const f = ps.find((p) => p.id === 'visc-o-tron'), el = document.getElementById('featured');
  if (f && el) el.innerHTML = `<img src="${esc(f.image)}" alt="The ${esc(f.name)} front panel"><div><p class="label">New plug-in</p><h2>${esc(f.name)}</h2><p>${esc(f.description)}</p><div class="chips"><span>Audio Unit</span><span>VST3</span><span>Standalone</span></div><div class="actions"><a class="btn main small" href="${esc(pageOf(f))}">See ${esc(f.name)}</a>${BTN(f)}</div></div>`;
}
async function drawProduct() {
  const id = new URLSearchParams(location.search).get('p'), ps = await load(), p = ps.find((x) => x.id === id), el = document.getElementById('product');
  if (!p) { el.innerHTML = '<p>Product not found. <a href="./">Back to all products</a></p>'; return; }
  if (p.page) { location.replace(p.page); return; }
  document.title = p.name + ' | GNM Audio Engineering';
  const repo = 'https://github.com/' + p.repo;
  el.innerHTML = `<p class="crumbs"><a href="./">All products</a> / ${esc(p.name)}</p>
  <div class="head"><p class="label">${p.kind === 'plugin' ? 'Plug-in' : 'Mac app'} \u00b7 ${esc(p.platform)}</p><h2 style="font-size:clamp(2.4rem,6vw,4rem)">${esc(p.name)}</h2><p>${esc(p.description)}</p></div>
  <div class="actions">${BTN(p)}<a class="btn small" href="${repo}">Source on GitHub</a></div>
  <img class="shotbig" src="${esc(imgOf(p))}" alt="${esc(p.name)} screenshot">
  ${p.features ? '<ul class="list">' + p.features.map((f) => `<li>${esc(f)}</li>`).join('') + '</ul>' : ''}
  ${p.experimental ? '<div class="note">Experimental. Use at your own risk, and keep a copy of your original patch files.</div>' : ''}
  ${p.status === 'source' ? '<div class="note">A ready-to-run download is not published yet. For now the app can be built from source with Xcode 16 or later. The project is on GitHub.</div>' : ''}
  <h3 style="margin-top:28px">If macOS will not open it</h3>
  <p style="color:var(--fg-dim)">Apps from small developers are not signed with a paid Apple certificate. If macOS says it cannot verify the app, open System Settings, then Privacy &amp; Security, and choose <b>Open Anyway</b>.</p>`;
}
const page = document.body.dataset.page;
(page === 'product' ? drawProduct : drawHub)().catch(() => { const e = document.getElementById('product') || document.getElementById('apps'); if (e) e.innerHTML = '<p class="caption">The product list could not be loaded. Please reload the page.</p>'; });
