const fs = require('node:fs')
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'sendpetals.vercel.app'
if (!/^[a-z0-9.-]+$/i.test(host)) throw Error('Invalid production hostname')
const origin = 'https://' + host + '/'
const html = fs.readFileSync('index.html','utf8').replaceAll('https://petal-post.invalid/',origin)
fs.writeFileSync('index.html',html)
const gift = html.replace('property="og:url" content="'+origin+'"','property="og:url" content="'+origin+'gift.html"')
  .replace('property="og:title" content="Petal Post • Send a bouquet with love"','property="og:title" content="Someone sent you flowers • Petal Post"')
  .replace('property="og:description" content="Choose your flowers, wrap a 3D bouquet, and send it with a personal love note."','property="og:description" content="Open the envelope to see your bouquet and read your love note."')
fs.writeFileSync('gift.html',gift)
