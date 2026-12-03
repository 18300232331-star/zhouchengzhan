/* Site search (nav-package, 2026-12-03).
 * Same behaviour as the Korea stations' inline search in assets/site.js,
 * but the index lives in a per-language JSON file (assets/search-index-<lang>.json)
 * instead of being inlined in every page: the shoe/towel/bearing indexes are
 * 70-190 entries per language, inlining them would add ~10-20 KB to every page.
 *
 * Two deliberate differences from the Korea filter:
 *  1. Matching is normalised (hyphens/underscores become spaces, so "CM-165"
 *     matches "CM 165") and also matches the slug keywords in entry.k --
 *     display names and URL slugs often differ (e.g. slug
 *     classic-cotton-bath-towel, name "Ring-Spun Cotton Bath Towel").
 *  2. Hits are ranked, not just taken in index order: exact name, then
 *     name-starts-with, then name-contains, then category/keyword-contains;
 *     products and category pages rank before articles on ties, then shorter
 *     names first. Without this, a generic query such as "hotel towels"
 *     filled all 8 slots with news and crowded out the matching category page.
 *
 * Wiring (injected by inject_search.py):
 *   <form class="search" action="#" onsubmit="return false" data-none="...">
 *     <input type="search" placeholder="..." data-root="..." data-index="..."
 *            aria-label="search">
 *     <div class="search-results"></div>
 *   </form>
 * data-root  = relative path from this page's directory back to its language root
 *              ("" on language-root pages, "../" one level down, ...).
 * data-index = relative path from this page to its language's search-index JSON.
 * Result links are data-root + entry.u (clean URLs, no .html).
 */
(function () {
  var si = document.querySelector('.search input');
  if (!si) return;
  var box = si.closest('.search');
  var res = box.querySelector('.search-results');
  if (!box || !res) return;
  var root = si.getAttribute('data-root') || '';
  var idxUrl = si.getAttribute('data-index') || '';
  var cache = null, pending = null;

  function loadIndex(cb) {
    if (cache) { cb(cache); return; }
    if (!idxUrl) { cb([]); return; }
    if (pending) { pending.push(cb); return; }
    pending = [cb];
    fetch(idxUrl)
      .then(function (r) { if (!r.ok) throw new Error('search index ' + r.status); return r.json(); })
      .then(function (data) { cache = Array.isArray(data) ? data : []; })
      .catch(function () { cache = []; })
      .then(function () { var cbs = pending; pending = null; cbs.forEach(function (fn) { fn(cache); }); });
  }

  function norm(s) { return (s || '').toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim(); }

  function rank(it, q) {
    var n = norm(it.n), c = norm(it.c), k = norm(it.k);
    if (n === q) return 0;
    if (n.indexOf(q) === 0) return 1;
    if (n.indexOf(q) > -1) return 2;
    if (c.indexOf(q) > -1 || k.indexOf(q) > -1) return 3;
    return -1;
  }

  function render(q) {
    q = norm(q);
    if (!q) { res.classList.remove('open'); res.innerHTML = ''; return; }
    loadIndex(function (index) {
      var scored = [];
      index.forEach(function (it, i) {
        var s = rank(it, q);
        if (s > -1) scored.push({ it: it, s: s, kind: (it.t === 'a') ? 1 : 0, len: it.n.length, i: i });
      });
      scored.sort(function (a, b) {
        return (a.s - b.s) || (a.kind - b.kind) || (a.len - b.len) || (a.i - b.i);
      });
      var hits = scored.slice(0, 8).map(function (x) { return x.it; });
      if (!hits.length) {
        res.innerHTML = '<div class="none">' + (box.getAttribute('data-none') || 'No results found') + '</div>';
      } else {
        res.innerHTML = hits.map(function (it) {
          return '<a href="' + root + it.u + '">' + it.n + '<span>' + (it.c || '') + '</span></a>';
        }).join('');
      }
      res.classList.add('open');
    });
  }

  si.addEventListener('input', function () { render(si.value); });
  si.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      var a = res.querySelector('a');
      if (a) location.href = a.href;
    }
  });
  si.addEventListener('blur', function () { setTimeout(function () { res.classList.remove('open'); }, 200); });
  si.addEventListener('focus', function () { if (si.value) render(si.value); });
})();
