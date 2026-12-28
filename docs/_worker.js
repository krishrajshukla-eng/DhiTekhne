// Cloudflare Pages advanced-mode worker (output dir = docs/).
// Sirf ek kaam: /api/news par taaza headline (headline, srot, tariq,
// official link — khabar ka text kabhi copy nahi). Baaki har request
// seedha static site ko jaati hai (env.ASSETS).
//
// Kyun: browser se feed laane me muft proxy (rss2json/allorigins) ki
// rate-limit kabhi-kabhi 1-2 shreni khaali chhod deti thi
// (2026-12-23: Govt Jobs/Banking/Income Tax). Server se seedha feed
// laane par na CORS rukta hai, na proxy ki limit. Koi secret nahi,
// koi user input nahi — feed ki list yahin pakki hai. Jawab 15 minute
// edge cache me rehta hai, isliye muft seema ke andar aaram se hai.
const FEEDS = [
  ["Trending", "Google News India", "https://news.google.com/rss/search?q=India+trending+students+jobs&hl=en-IN&gl=IN&ceid=IN:en"],
  // 2026-12-28: Bing route se Trending me sirf 1 purani (16 Dec) khabar
  // aayi; Livemint ka apna taaza news feed (Trading me pehle se istemal
  // srot) Trending ko roz taaza rakhega. Headline/srot/tariq/link hi.
  ["Trending", "Livemint", "https://www.livemint.com/rss/news"],
  ["SSC", "Google News SSC", "https://news.google.com/rss/search?q=SSC+exam+recruitment+India&hl=en-IN&gl=IN&ceid=IN:en"],
  ["UPSC", "Google News UPSC", "https://news.google.com/rss/search?q=UPSC+civil+services+exam&hl=en-IN&gl=IN&ceid=IN:en"],
  ["Interview", "Google News Interview", "https://news.google.com/rss/search?q=job+interview+tips+India&hl=en-IN&gl=IN&ceid=IN:en"],
  ["DSA", "Google News DSA", "https://news.google.com/rss/search?q=data+structures+algorithms+coding+interview&hl=en-IN&gl=IN&ceid=IN:en"],
  ["Govt Jobs", "Google News Govt Jobs", "https://news.google.com/rss/search?q=government+jobs+recruitment+India&hl=en-IN&gl=IN&ceid=IN:en"],
  ["Income Tax", "Google News Income Tax", "https://news.google.com/rss/search?q=income+tax+India+update&hl=en-IN&gl=IN&ceid=IN:en"],
  ["HR", "Google News HR", "https://news.google.com/rss/search?q=HR+hiring+recruitment+India&hl=en-IN&gl=IN&ceid=IN:en"],
  ["Banking", "Google News Banking", "https://news.google.com/rss/search?q=banking+exam+IBPS+SBI+recruitment&hl=en-IN&gl=IN&ceid=IN:en"],
  ["AI Launch", "Gadgets 360", "https://feeds.feedburner.com/gadgets360-latest"],
  ["AI Launch", "Google AI Blog", "https://blog.google/technology/ai/rss/"],
  ["Trading", "Economic Times Markets", "https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms"],
  ["Trading", "Livemint Markets", "https://www.livemint.com/rss/markets"],
  ["Business", "BBC Business", "https://feeds.bbci.co.uk/news/business/rss.xml"],
  ["Business", "CNBC Business", "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10001147"],
  ["Technology", "BBC Technology", "https://feeds.bbci.co.uk/news/technology/rss.xml"],
  ["Technology", "Economic Times Tech", "https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms"],
  ["Engineering", "IEEE Spectrum", "https://spectrum.ieee.org/rss/fulltext"],
  ["Engineering", "PIB", "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3"],
  ["Finance", "Economic Times Economy", "https://economictimes.indiatimes.com/news/economy/rssfeeds/1373380680.cms"],
  ["Finance", "BBC World", "https://feeds.bbci.co.uk/news/world/rss.xml"],
];

function decodeEntities(t) {
  return String(t || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/<[^>]+>/g, "").trim();
}

function parseFeed(xml, cat, source) {
  const out = [];
  const blocks = String(xml || "").split(/<item[\s>]/).slice(1, 16);
  for (const b of blocks) {
    const title = decodeEntities((b.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
    const link = decodeEntities((b.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "");
    const date = decodeEntities((b.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || "").slice(0, 25);
    if (title && link.startsWith("http")) out.push({ cat, source, title, url: link, date });
  }
  return out;
}

async function fetchFeed(cat, source, url) {
  try {
    const res = await fetch(url, {
      headers: {
        "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36 DhiTekhne",
        accept: "application/rss+xml, application/xml, text/xml, */*",
      },
      signal: AbortSignal.timeout(12000),
    });
    if (res.ok) {
      const items = parseFeed(await res.text(), cat, source);
      if (items.length) return items;
    }
  } catch (e) { /* doosra route neeche */ }
  // Google News Cloudflare ke server IP ko automated-query keh kar
  // rok deta hai (2026-12-23: API me sirf 6 shreni aayi). Unhi
  // shreni ke liye Bing News RSS doosra official route hai —
  // headline, asal srot ka naam, tariq aur official link hi.
  if (url.includes("news.google.com")) {
    try {
      const q = new URL(url).searchParams.get("q") || cat;
      const res = await fetch(
        "https://www.bing.com/news/search?q=" + encodeURIComponent(q) + "&format=rss",
        {
          headers: {
            "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36 DhiTekhne",
            accept: "application/rss+xml, application/xml, text/xml, */*",
          },
          signal: AbortSignal.timeout(12000),
        });
      if (res.ok) {
        const xml = await res.text();
        const out = [];
        for (const b of String(xml || "").split(/<item[\s>]/).slice(1, 16)) {
          const title = decodeEntities((b.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
          let link = decodeEntities((b.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "");
          const date = decodeEntities((b.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || "").slice(0, 25);
          const srcName = decodeEntities((b.match(/<News:Source>([\s\S]*?)<\/News:Source>/) || [])[1] || "");
          try {
            const dest = new URL(link).searchParams.get("url");
            if (dest && dest.startsWith("http")) link = dest;
          } catch (e) { /* Bing link hi rahega */ }
          if (title && link.startsWith("http")) {
            out.push({ cat, source: srcName || ("Bing News " + cat), title, url: link, date });
          }
        }
        if (out.length) return out;
      }
    } catch (e) { /* rss2json route neeche */ }
  }
  try {
    const res = await fetch(
      "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(url),
      { signal: AbortSignal.timeout(15000) });
    if (res.ok) {
      const jd = await res.json();
      if (jd && jd.status === "ok" && Array.isArray(jd.items)) {
        return jd.items.slice(0, 15)
          .filter((it) => it.title && String(it.link || "").startsWith("http"))
          .map((it) => ({
            cat, source,
            title: String(it.title).trim(),
            url: it.link,
            date: String(it.pubDate || "").slice(0, 25),
          }));
      }
    }
  } catch (e) { /* shreni khaali rahegi, client dobara maangega */ }
  return [];
}

async function buildNews() {
  const items = [];
  const queue = [...FEEDS];
  await Promise.all([0, 1, 2].map(async () => {
    while (queue.length) {
      const [cat, source, url] = queue.shift();
      items.push(...await fetchFeed(cat, source, url));
    }
  }));
  const seen = new Set();
  const uniq = [];
  for (const it of items) {
    if (!seen.has(it.title)) { seen.add(it.title); uniq.push(it); }
  }
  const byCat = new Map();
  for (const it of uniq) {
    if (!byCat.has(it.cat)) byCat.set(it.cat, []);
    byCat.get(it.cat).push(it);
  }
  for (const [cat, list] of byCat) {
    list.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
    // Bahut purani evergreen khabar (khaas kar Bing route) hatao;
    // shreni khaali na ho isliye sabse taaza 3 hamesha rakho.
    const cutoff = Date.now() - 180 * 24 * 60 * 60 * 1000;
    byCat.set(cat, list.filter((it, i) => i < 3 || (Date.parse(it.date) || 0) >= cutoff));
  }
  const out = [];
  let added = true;
  while (out.length < 100 && added) {
    added = false;
    for (const list of byCat.values()) {
      if (list.length && out.length < 100) { out.push(list.shift()); added = true; }
    }
  }
  out.sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
  const allCats = [...new Set(FEEDS.map(([cat]) => cat))];
  const complete = allCats.every((cat) => byCat.has(cat) && out.some((n) => n.cat === cat));
  return { items: out, complete };
}

async function newsResponse(request, ctx) {
  const cache = caches.default;
  const cacheKey = new Request(new URL("/api/news", request.url).toString());
  const hit = await cache.match(cacheKey);
  if (hit) return hit;
  const { items, complete } = await buildNews();
  const body = JSON.stringify({ items, complete, at: Date.now() });
  const response = new Response(body, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      // Poori khabar 15 minute cache; adhoori sirf 1 minute, taaki
      // khaali shreni jald dobara bhare. Mirror site bhi yahi API
      // padh sakti hai, isliye CORS khula hai (sirf headline hai).
      "cache-control": complete
        ? "public, max-age=300, s-maxage=900"
        : "public, max-age=30, s-maxage=60",
      "access-control-allow-origin": "*",
    },
  });
  if (complete && items.length) ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/news") {
      try {
        return await newsResponse(request, ctx);
      } catch (e) {
        return new Response(JSON.stringify({ items: [], complete: false }), {
          status: 502,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "access-control-allow-origin": "*",
          },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
