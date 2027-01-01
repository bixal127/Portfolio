// Runs after the build. Puts the finished page into dist/index.html, so that search engines can read
// the text and the photo directly, without running JavaScript first.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const emptyRoot = '<div id="root"></div>'
const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes(emptyRoot)) {
  throw new Error('dist/index.html has no empty root element to fill')
}
writeFileSync('dist/index.html', html.replace(emptyRoot, () => `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true })
