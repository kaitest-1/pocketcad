/* 掌上製圖 1.15.0 離線快取（20261226010644） */
const CACHE='pocketcad-1.15.0-20261226010644';
const CACHE3D='pocketcad3d-1';   /* 3D 元件較大（約 16 MB），第一次開 3D 模型時才下載，之後離線可用；更新 App 時不必重抓 */
const IS3D=/\/(occt-import-js|web-ifc)[^\/]*\.(js|wasm)$/;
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
  './LICENSE-libredwg.txt',
  './LICENSE-occt-import-js.txt',
  './LICENSE-occt.txt',
  './LICENSE-web-ifc.txt',
  './manifest.webmanifest',
  './oauth.html'
];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pocketcad-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==self.location.origin) return;
  e.respondWith(caches.open(IS3D.test(url.pathname)?CACHE3D:CACHE).then(c=>c.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(res=>{ if(res&&res.ok) c.put(req,res.clone()); return res; })
    .catch(()=>req.mode==='navigate'?c.match('./index.html'):Response.error()))));
});