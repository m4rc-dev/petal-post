const fs = require('node:fs')
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
if (!host || !/^[a-z0-9.-]+$/i.test(host)) throw Error('Enable Vercel system environment variables for the preview URL')
const html = fs.readFileSync('index.html','utf8')
fs.writeFileSync('index.html', html.replaceAll('https://petal-post.invalid/', 'https://' + host + '/'))
