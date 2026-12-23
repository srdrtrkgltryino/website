// Tells Bing and the other IndexNow search engines which pages exist. Run after a publish: node scripts/indexnow.mjs
// Reads the addresses from the live sitemap. The key is public by design; it proves the site is ours (public/<key>.txt).
const host = 'www.tryino.com';
const key = '3c5166d222e43e313b88ec2acb28c424';
const get = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.text();
};
if ((await get(`https://${host}/${key}.txt`)).trim() !== key) throw new Error('The key file is not live yet. Publish first.');
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urlList = (await Promise.all(locs(await get(`https://${host}/sitemap-index.xml`)).map(get))).flatMap(locs);
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {'Content-Type': 'application/json; charset=utf-8'},
  body: JSON.stringify({host, key, keyLocation: `https://${host}/${key}.txt`, urlList}),
});
console.log(`${urlList.length} pages sent, answer ${r.status}`);
if (!r.ok) process.exit(1);
