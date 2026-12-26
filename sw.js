/* 掌上製圖 1.22.0 離線快取（20261226161925） */
const CACHE='pocketcad-1.22.0-20261226161925';
const CACHE3D='pocketcad3d-1';   /* 3D 元件較大（約 16 MB），第一次開 3D 模型時才下載，之後離線可用；更新 App 時不必重抓 */
const IS3D=/\/((occt-import-js|web-ifc)[^\/]*\.(js|wasm)|pdf\.(worker\.)?min\.mjs|[^\/]*\.(bcmap|pfb)|LiberationSans[^\/]*\.ttf)$/;
/* PDF 元件安裝時就先存好，離線也能開 PDF；更新 App 時已經有的不必重抓 */
const PDF=['./Adobe-CNS1-0.bcmap','./Adobe-CNS1-1.bcmap','./Adobe-CNS1-2.bcmap','./Adobe-CNS1-3.bcmap','./Adobe-CNS1-4.bcmap','./Adobe-CNS1-5.bcmap','./Adobe-CNS1-6.bcmap','./Adobe-CNS1-UCS2.bcmap','./B5-H.bcmap','./B5-V.bcmap','./B5pc-H.bcmap','./B5pc-V.bcmap','./CNS-EUC-H.bcmap','./CNS-EUC-V.bcmap','./CNS1-H.bcmap','./CNS1-V.bcmap','./CNS2-H.bcmap','./CNS2-V.bcmap','./ETen-B5-H.bcmap','./ETen-B5-V.bcmap','./ETenms-B5-H.bcmap','./ETenms-B5-V.bcmap','./ETHK-B5-H.bcmap','./ETHK-B5-V.bcmap','./FoxitDingbats.pfb','./FoxitFixed.pfb','./FoxitFixedBold.pfb','./FoxitFixedBoldItalic.pfb','./FoxitFixedItalic.pfb','./FoxitSerif.pfb','./FoxitSerifBold.pfb','./FoxitSerifBoldItalic.pfb','./FoxitSerifItalic.pfb','./FoxitSymbol.pfb','./HKdla-B5-H.bcmap','./HKdla-B5-V.bcmap','./HKdlb-B5-H.bcmap','./HKdlb-B5-V.bcmap','./HKgccs-B5-H.bcmap','./HKgccs-B5-V.bcmap','./HKm314-B5-H.bcmap','./HKm314-B5-V.bcmap','./HKm471-B5-H.bcmap','./HKm471-B5-V.bcmap','./HKscs-B5-H.bcmap','./HKscs-B5-V.bcmap','./LiberationSans-Bold.ttf','./LiberationSans-BoldItalic.ttf','./LiberationSans-Italic.ttf','./LiberationSans-Regular.ttf','./pdf.min.mjs','./pdf.worker.min.mjs','./UniCNS-UCS2-H.bcmap','./UniCNS-UCS2-V.bcmap','./UniCNS-UTF16-H.bcmap','./UniCNS-UTF16-V.bcmap','./UniCNS-UTF32-H.bcmap','./UniCNS-UTF32-V.bcmap','./UniCNS-UTF8-H.bcmap','./UniCNS-UTF8-V.bcmap'];
const keepPdf=()=>caches.open(CACHE3D).then(async c=>{ for(const f of PDF) if(!await c.match(f)) try{ await c.add(f); }catch(_){} });
const FILES=[
  './',
  './dwg-glue.js',
  './dwg.js',
  './dwg.wasm',
  './f1.woff2',
  './f10.woff2',
  './f11.woff2',
  './f12.woff2',
  './f13.woff2',
  './f14.woff2',
  './f15.woff2',
  './f16.woff2',
  './f17.woff2',
  './f18.woff2',
  './f19.woff2',
  './f2.woff2',
  './f20.woff2',
  './f21.woff2',
  './f3.woff2',
  './f4.woff2',
  './f5.woff2',
  './f6.woff2',
  './f7.woff2',
  './f8.woff2',
  './f9.woff2',
  './fonts.css',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './index.html',
  './LICENSE-foxit-fonts.txt',
  './LICENSE-liberation-fonts.txt',
  './LICENSE-libredwg.txt',
  './LICENSE-occt-import-js.txt',
  './LICENSE-occt.txt',
  './LICENSE-pdfjs.txt',
  './LICENSE-web-ifc.txt',
  './manifest.webmanifest',
  './oauth.html'
];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(keepPdf).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pocketcad-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==self.location.origin) return;
  e.respondWith(caches.open(IS3D.test(url.pathname)?CACHE3D:CACHE).then(c=>c.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(res=>{ if(res&&res.ok) c.put(req,res.clone()); return res; })
    .catch(()=>req.mode==='navigate'?c.match('./index.html'):Response.error()))));
});