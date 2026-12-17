const fs = require('node:fs')
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'sendpetals.vercel.app'
if (!/^[a-z0-9.-]+$/i.test(host)) throw Error('Invalid production hostname')
const origin = 'https://' + host + '/'
const html = fs.readFileSync('index.html','utf8').replaceAll('https://petal-post.invalid/',origin)
fs.writeFileSync('index.html',html)
// Do not canonicalize every personalized link to the empty gift page.
const gift = html.replace('<meta property="og:url" content="'+origin+'">','')
  .replaceAll('Petal Post • Send a bouquet with love','Someone sent you flowers • Petal Post')
  .replaceAll('Petal Post • A bouquet for two','Someone sent you flowers • Petal Post')
  .replaceAll('Choose your flowers, wrap a 3D bouquet, and send it with a personal love note.','Open the envelope to see your bouquet and read your love note.')
fs.writeFileSync('gift.html',gift)
