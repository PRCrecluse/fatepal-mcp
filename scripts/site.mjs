// The page and the stdio distribution use the same tools and session code.
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import {mkdirSync,readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {tools,version} from '../tools.mjs'
import {presets,inputs,selection,casePick,cards,results,esc,first,second} from '../web/view.mjs'
import './checksums.mjs'

const {buildSync}=createRequire(new URL('./toolchain/package.json',import.meta.url))('esbuild')
const root=fileURLToPath(new URL('../',import.meta.url))
const read=f=>readFileSync(join(root,f),'utf8')
const json=f=>JSON.parse(read(f))
const list=f=>read(f).trimEnd().split('\n').map(JSON.parse)
const hash=b=>createHash('sha256').update(b).digest('base64')
const safeJSON=x=>JSON.stringify(x).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026')
const base='https://prcrecluse.github.io/fatepal-mcp/'
const project='https://github.com/PRCrecluse/fatepal-mcp'
const tag='v'+version
const source=project+'/tree/'+tag
const file=project+'/blob/'+tag+'/'
const release=project+'/releases/tag/'+tag
const asset=project+'/releases/download/'+tag+'/fatepal-mcp-'+version+'.mcpb'
const kit='https://prcrecluse.github.io/fatepal/'
const palace='https://prcrecluse.github.io/fatepal-ziwei-palaces/'
const author='https://fatepal.ai/'
const cc='https://creativecommons.org/licenses/by/4.0/'
const styles=read('web/style.css')
const client=buildSync({entryPoints:[join(root,'web/app.mjs')],minify:true,charset:'utf8',
  bundle:true,write:false,target:'es2020',platform:'browser',legalComments:'none'}).outputFiles[0].text
assert(!/<\/script/i.test(client))
const locales=['en','zh-CN','zh-TW','ja','ko','vi','id','es','de','it','fr','pt-BR']
const route=l=>l==='en'?'':l.toLowerCase()+'/'
const home=l=>l==='zh-CN'?author:author+l.toLowerCase()+'/'
const languages=locales.map(locale=>({locale,...json('web/text/'+locale+'.json')}))
const records=list('data/chart-pairs.jsonl')
const pairs=records.filter(r=>r.side==='A')
const raw=list('examples.jsonl')
const handshake=raw.slice(0,3)
const examples=Object.fromEntries([raw[3],list('clock.jsonl')[4],raw[5]].map(m=>[m.params.name,m.params.arguments]))
const initial=records.filter(r=>r.pair==='FPX-025')
const icon=read('web/icon.svg').trim()
const docs=l=>file+(l==='zh-CN'?'README.md':l==='zh-TW'?'README.zh-TW.md':'README.en.md')
const output=new Set()
function write(dest,bytes){
  const path=join(root,'public',dest)
  assert(!output.has(dest))
  output.add(dest)
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,bytes)
}
function link(href,title,cls=''){
  return `<a href="${esc(href)}"${cls?' class="'+esc(cls)+'"':''}>${esc(title)}</a>`
}
const citation=(links)=>links.map(([k,v])=>link(v,k)).join(' ')
const named=([title,url])=>'['+title+']('+url+')'
const markdown=items=>items.map(named).join(' · ')
const labels=t=>[
  [t.why,t.whyText,'ZW-01-01 ↔ ZW-07-07',base+'data/hours.csv'],
  [t.solarQuestion,t.solarText,'FPX-025-A','#FPX-025-A'],
  [t.monthQuestion,t.monthText,'FPX-009-A','#FPX-009-A'],
  [t.countsQuestion,t.countsText,'FPX-026-B','#FPX-026-B']
]
function resources(t){
  const path=route(t.locale), web=home(t.locale)
  return [
    [t.full,palace+path+'#pair'],[t.tryChart,kit+path+'case-rows/'],[t.pillar,web+'learn/bazi-basics/hour-pillar'],
    [t.ziweiname,web+'learn/palace-directions'],[t.dev,web+'developers'],['FatePal Local',kit+path+'local-tools/']
  ]
}
function study(t){
  return [[t.d1,'hours'],[t.d2,'chart-pairs']].map(([title,k])=>[title,
    ['csv','jsonl','parquet'].map(ext=>[ext.toUpperCase(),base+'data/'+k+'.'+ext])])
}
const credits=t=>[[t.replay,base+'data/README.md'],['JSON Schema',base+'data/schema.json'],['SHA-256',base+'data/SHA256SUMS'],
  [t.cite,base+'data/CITATION.cff'],['MIT',base+'LICENSE'],['CC BY 4.0',cc],[t.source,base+'SOURCES.md']]
const examplesList=[['MCPB',asset],['manifest.json',base+'manifest.json'],['tools.json',base+'tools.json'],
  ['palaces.jsonl',base+'palaces.jsonl'],['clock.jsonl',base+'clock.jsonl'],['examples.jsonl',base+'examples.jsonl']]
const readmeLinks=t=>[[t.inputCheck,docs(t.locale)],['GitHub',project],[tag,release]]
const title=t=>t.title+' · FatePal MCP'
const toolNames=[first,second,...Object.keys(examples)]
assert.deepEqual([...toolNames].sort(),tools.map(t=>t.name).sort())
assert.equal(records.length,336)
assert.equal(pairs.length,168)
assert.equal(initial.length,2)
for(const t of languages){
  assert.deepEqual(Object.keys(t),Object.keys(languages[0]))
  const lang=t.locale,path=route(lang),url=base+path
  const current=selection(t,presets[0])
  const links=resources(t)
  const org={'@type':'Organization',name:'FatePal contributors',url:author}
  const structured={'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':url,url,name:title(t),description:t.intro,inLanguage:lang,
      about:[{'@id':url+'#software'},{'@id':url+'#data'}],mainEntity:{'@id':url+'#app'}},
    {'@type':'WebApplication','@id':url+'#app',name:'FatePal MCP · '+t.topic,url,inLanguage:lang,
      description:t.intro,softwareVersion:version,applicationCategory:'DeveloperApplication',
      operatingSystem:'Any',browserRequirements:'JavaScript',author:org,isBasedOn:source,
      featureList:[t.start,t.caseTitle,t.packet]},
    {'@type':'SoftwareSourceCode','@id':url+'#software',name:'FatePal Input Checks MCP Server',author:org,
      codeRepository:project,programmingLanguage:'JavaScript',runtimePlatform:'Node.js 20+',url:source,
      version,license:base+'LICENSE'},
    {'@type':'Dataset','@id':url+'#data',name:'FatePal BaZi and Zi Wei Dou Shu Hour Comparisons',
      version,url:base+'data/README.md',description:t.countsText,creator:org,license:cc,
      isBasedOn:['https://github.com/PRCrecluse/fatepal/tree/a3a8813481aa850a183cd0ee90de4e51315fb521/data',
        'https://github.com/PRCrecluse/fatepal-ziwei-palaces/tree/v1.1.0/data'],
      distribution:study(t).flatMap(([n,formats])=>formats.map(([format,contentUrl])=>({
        '@type':'DataDownload',name:n+' · '+format,encodingFormat:format,contentUrl
      })))}
  ]}
  const data=safeJSON({t,records,examples,handshake})
  const ld=safeJSON(structured)
  const policy=`default-src 'none'; script-src 'sha256-${hash(client)}' 'sha256-${hash(ld)}' 'sha256-${hash(data)}'; style-src 'sha256-${hash(styles)}'; img-src data:; base-uri 'none'; form-action 'none'`
  const preview=JSON.stringify({jsonrpc:'2.0',id:3,method:'tools/call',params:{name:second,arguments:current.both}},null,2)
  const options=languages.map(v=>`<option lang="${v.locale}" value="${path?'../':'./'}${route(v.locale)}"${v===t?' selected':''}>${esc(v.name)}</option>`).join('')
  const toolsMenu=toolNames.map((v,i)=>`<option value="${v}"${i===1?' selected':''}>${v} · ${esc(i<2?t.active:t.example)}</option>`).join('')
  const more=labels(t).map(([q,a,label,href])=>`<article><h3>${esc(q)}</h3><p>${esc(a)}</p>${link(href,label,'mono')}</article>`).join('')
  const header=`<header><div class="wrap top"><a href="${home(lang)}tools" class="brand">${icon}FatePal<span>MCP</span></a>
    <nav>${link('#study',t.cases)}${link('#packet','JSON-RPC')}${link('#data',t.data)}${link(project,'GitHub')}</nav>
    <label class="languages"><span class="sr">${esc(t.switcher)}</span><select id="language">${options}</select></label>
  </div></header>`
  const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#112e37">
<title>${esc(title(t))}</title>
<meta name="description" content="${esc(t.intro)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title(t))}">
<meta property="og:description" content="${esc(t.intro)}">
<meta property="og:url" content="${url}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${Buffer.from(icon).toString('base64')}">
<link rel="alternate" type="text/markdown" href="${url}index.md">
${locales.map(l=>`<link rel="alternate" hreflang="${l}" href="${base+route(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${base}">
<script type="application/ld+json">${ld}</script>
<style>${styles}</style>
</head>
<body>
${header}
<main class="wrap">
  <div class="intro">
    <div><p class="kicker">${esc(t.topic)} <span> / </span> ${tag}</p>
      <h1>${esc(t.title)}</h1>
      <p class="lead">${esc(t.intro)}</p>
    </div>
    <div class="cta">${link(asset,'↓  '+t.downloadApp,'primary')}${link(docs(lang),t.inputCheck+' ↗')}</div>
  </div>
  <section id="compare" tabindex="-1" aria-labelledby="main-title">
    <div class="box-title"><h2 id="main-title"><span class="num">01</span>${esc(t.start)}</h2><a id="quick" href="#answer">${esc(t.result)} 2 ↓</a><span id="record"></span></div>
    <div class="lab">
      ${inputs(t)}
      <div class="right"><div id="answer" role="status" tabindex="-1" aria-label="${esc(t.result)}">${results(t,current)}</div>
      <div class="answer-links">${link('#packet','JSON-RPC ↓')}${link(links[0][1],t.full+' ↗')}</div></div>
    </div>
    <div class="limits"><span>${esc(t.privacy)}</span><span>${esc(t.limit)}</span></div>
    <noscript>${link('index.md',t.pure)}</noscript>
  </section>
  <section id="study" aria-labelledby="case-title">
    <div class="box-title"><h2 id="case-title"><span class="num">02</span>${esc(t.caseTitle)}</h2>${casePick(t,pairs)}</div>
    <p class="brief">${esc(t.caseHint)}</p>
    <div id="cards">${cards(t,...initial)}</div>
  </section>
  <section id="packet" aria-labelledby="packet-title">
    <div class="box-title"><h2 id="packet-title"><span class="num">03</span>${esc(t.packet)}</h2>
    <select id="tool" aria-label="${esc(t.packet)}">${toolsMenu}</select></div>
    <p class="brief">${esc(t.packetHint)}</p>
    <div class="two wire">
      <div>
        <label for="arguments">${esc(t.input)} · arguments</label>
        <textarea id="arguments" rows="10" maxlength="65536" wrap="soft" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(JSON.stringify(current.both,null,2))}</textarea>
        <div class="action"><button class="primary" id="run" type="button">▶  ${esc(t.run)}</button>
        <button id="restore" type="button">${esc(t.reset)}</button><span id="problem" class="warn" role="alert"></span></div>
      </div>
      <div>
        <div class="label">${esc(t.output)} · structuredContent</div>
        <pre id="result" tabindex="0" role="region" aria-label="${esc(t.output)}">${esc(JSON.stringify(current.outcome,null,2))}</pre>
        <div class="action"><button id="save" type="button">${esc(t.saveWire)}</button><button id="result-file" type="button">${esc(t.download)}</button>
        <button id="copy" type="button">${esc(t.copy)}</button><span id="copied" role="status"></span></div>
      </div>
    </div>
    <details id="raw"><summary>JSON-RPC · tools/call</summary><pre id="request">${esc(preview)}</pre></details>
    <div class="replay"><h3>${esc(t.offline)}</h3>
      <pre>node server.mjs &lt; fatepal-request.jsonl</pre>
      <p class="note">${esc(t.localNotice)}</p>
      <div class="resources">${citation([...readmeLinks(t),...examplesList])}</div>
    </div>
  </section>
  <section id="data" aria-labelledby="data-title">
    <h2 id="data-title"><span class="num">04</span>${esc(t.more)}</h2>
    <div class="two research">${more}</div>
    <div class="exports">${study(t).map(([n,f])=>`<div><b>${esc(n)}</b><div class="resources">${citation(f)}</div></div>`).join('')}</div>
    <p class="resources">${citation(credits(t))}</p>
    <p class="note">${esc(t.credit)}</p>
  </section>
</main>
<footer><div class="wrap"><b>${esc(t.links)}</b>
  <div class="resources">${citation(links)}</div>
  <div class="resources">${citation([[t.pure,'index.md'],['llms.txt',base+'llms.txt'],[t.source,source],['CITATION.cff',base+'CITATION.cff']])}</div>
  <div class="resources langs">${languages.map(l=>`<a hreflang="${l.locale}" lang="${l.locale}" href="${path?'../':'./'}${route(l.locale)}"${l===t?' aria-current="page"':''}>${esc(l.name)}</a>`).join('')}</div>
</div></footer>
<script id="settings" type="application/json">${data}</script>
<script>${client}</script>
</body></html>
`
  write(path+'index.html',html.replace(/^[ \t]+$/gm,''))
  const lines=['# '+title(t),'',t.intro,'',
    markdown([[t.start,url+'#compare'],[t.cases,url+'#study'],[t.packet,url+'#packet'],...readmeLinks(t)]),
    '','## '+t.studyName,'','| '+[t.life,t.body,t.pillar,t.clockRule,t.wenchang,t.result].join(' | ')+' |','| --- | --- | --- | --- | --- | --- |']
  for(const r of presets){
    const {outcome}=selection(t,r)
    lines.push('| '+[r[0],r[1],r[3]||'—',r[3]?t[r[4]]:'—',r[2]||'—',outcome.matches.map(v=>v.id).join(' / ')||'∅'].join(' | ')+' |')
  }
  lines.push('',t.applyOnly+' '+t.limit,'','## '+t.caseTitle,'',t.caseHint)
  for(const [q,a,label,href] of labels(t))lines.push('','### '+q,'',a,'',named([label,href.startsWith('#')?url+href:href]))
  lines.push('','## '+t.packet,'',...toolNames.map(k=>'- \u0060'+k+'\u0060'),'','\u0060\u0060\u0060json',preview,'\u0060\u0060\u0060','',
    t.offline,'','\u0060\u0060\u0060sh','node server.mjs < palaces.jsonl','\u0060\u0060\u0060','',t.localNotice,'',markdown(examplesList),
    '','## '+t.more,'',...study(t).map(([n,f])=>'- '+n+' · '+markdown(f)),'',markdown(credits(t)),'',t.credit,'',
    '## '+t.links,'',markdown(links),'',markdown(languages.map(l=>[l.name,base+route(l.locale)+'index.md'])),'')
  write(path+'index.md',lines.join('\n'))
}

write('llms.txt',[
  '# FatePal Input Checks MCP Server '+tag,'',
  '> Five local, read-only tools for civil time, BaZi Four Pillars, BodyGraph channels and partial Zi Wei Dou Shu charts. Node.js 20+. No network service.','',
  'Leave the clock basis unknown unless shared hour boundaries are confirmed. An accepted branch cannot verify the hour stem, recover a birth record or predict an outcome. Cite the example ID, side, convention and version.','',
  '## Examples by language','',...languages.map(t=>'- '+named([t.name+' · '+t.title,base+route(t.locale)+'index.md'])),'',
  '## Tools and replay','',...[...readmeLinks(languages[0]),...examplesList].map(a=>'- '+named(a)),'',
  '## Source tables','',...study(languages[0]).map(([n,f])=>'- '+n+' · '+markdown(f)),'',
  ...credits(languages[0]).map(a=>'- '+named(a)),'',languages[0].credit,''
].join('\n'))
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locales.map(l=>'  <url><loc>'+base+route(l)+'</loc></url>').join('\n')+'\n</urlset>\n')
for(const f of ['LICENSE','CITATION.cff','SOURCES.md','examples.jsonl','clock.jsonl','palaces.jsonl',
  ...readdirSync(join(root,'data')).filter(f=>!f.startsWith('.')).sort().map(f=>'data/'+f)]){
  write(f,readFileSync(join(root,f)))
}
write('tools.json',JSON.stringify({tools},null,2)+'\n')
write('manifest.json',read('extension/manifest.json'))
write('icon.svg',read('web/icon.svg'))
write('.nojekyll','')
assert.equal(output.size,47)
console.log(locales.length+' localized pages and '+output.size+' files in public/')
