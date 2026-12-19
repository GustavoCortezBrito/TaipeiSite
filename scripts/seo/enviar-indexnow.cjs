#!/usr/bin/env node
// Envia as URLs do sitemap publicado para o IndexNow (Bing, Yandex, Seznam, Naver, Yep).
// Rodar DEPOIS que o deploy na Vercel estiver no ar.
//
// Uso:
//   npm run seo:indexnow
//   node scripts/seo/enviar-indexnow.cjs https://www.taipeicoffeehouse.com.br/brunch
const HOST = 'www.taipeicoffeehouse.com.br'
const BASE = `https://${HOST}`
const KEY = '7f4c9a2e8b1d4e6f903a5c7e2d8b4a1f'
const KEY_LOCATION = `${BASE}/${KEY}.txt`
const ENDPOINT = 'https://api.indexnow.org/indexnow'

;(async () => {
  // 1. Confere se o arquivo da chave está publicado antes de enviar
  const check = await fetch(KEY_LOCATION)
  const keyText = (await check.text()).trim()
  if (check.status !== 200 || keyText !== KEY) {
    console.error(`Arquivo da chave não encontrado ou inválido em ${KEY_LOCATION} (status ${check.status}). Publique o site primeiro.`)
    process.exit(1)
  }

  // 2. Usa URLs passadas na linha de comando ou lê o sitemap publicado
  let urls = process.argv.slice(2).filter((a) => a.startsWith('https://'))
  if (!urls.length) {
    const smRes = await fetch(`${BASE}/sitemap.xml`)
    if (smRes.status !== 200) {
      console.error(`Não foi possível ler ${BASE}/sitemap.xml (status ${smRes.status}).`)
      process.exit(1)
    }
    const sm = await smRes.text()
    urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  }
  urls = [...new Set(urls)]
  if (!urls.length) {
    console.error('Nenhuma URL para enviar.')
    process.exit(1)
  }

  // 3. Envia ao IndexNow
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })
  const body = await res.text()
  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow OK (HTTP ${res.status}): ${urls.length} URL(s) enviadas.`)
    urls.forEach((u) => console.log(`  - ${u}`))
  } else {
    console.error(`IndexNow falhou (HTTP ${res.status}): ${body}`)
    process.exit(1)
  }
})()
