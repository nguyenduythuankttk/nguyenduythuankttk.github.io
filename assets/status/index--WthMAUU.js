import{M as e,X as t,_ as n,b as r,f as i,j as a,q as o,y as s}from"../ui-B9u3gC8u.js";import{n as c,t as l}from"../layout-D02LGLV7.js";import{n as u,t as d}from"../scan-D2XOesne.js";c(`status`);var f=15e3,p=9e4,m=[[`mysql`,`MySQL`],[`mongo`,`MongoDB`],[`ai`,`AI nhận diện`]],h=e=>document.getElementById(e),g=(e,t)=>r`
  <div class="flex items-center gap-4 rounded-tile border-2 border-ink p-4 ${e?`bg-moss text-paper`:`bg-brick text-paper`}">
    <span class="relative grid size-11 shrink-0 place-items-center rounded-full border-2 border-paper bg-paper/15" aria-hidden="true">
      <span class="size-4 rounded-full ${e?`bg-sun`:`bg-paper`} ${e?``:`animate-pulse`}"></span>
    </span>
    <div class="min-w-0">
      <p class="font-display text-lg leading-tight font-bold">${t}</p>
      <p class="text-sm opacity-90">${e?`Đang chạy`:`Mất kết nối`}</p>
    </div>
  </div>`;async function _(){let n=null,i=null;try{n=await l()}catch(e){e.body&&typeof e.body==`object`&&`mysql`in e.body?n=e.body:i=e}a(h(`services`),i?r`<div class="flex flex-col items-center text-center" role="alert">${e(`plug`)}
          <h2 class="mt-4 text-2xl text-fg">Không tới được máy chủ Go</h2>
          <p class="mt-2 max-w-md text-sm text-muted">${t(i)}</p></div>`:r`<div class="grid gap-3 md:grid-cols-3">${m.map(([e,t])=>g(n[e]===`ok`,t))}</div>
        <p class="mt-4 text-xs text-muted tabular">Máy chủ Go: ${n.status===`ok`?`đang chạy`:`lỗi`}${n.latencyMs==null?``:` · ${n.latencyMs} ms`} · phiên bản ${n.version??`?`}</p>`)}var v=e=>e<6e4?`${Math.max(0,Math.round(e/1e3))} giây trước`:e<36e5?`${Math.round(e/6e4)} phút trước`:e<864e5?`${Math.round(e/36e5)} giờ trước`:`${Math.round(e/864e5)} ngày trước`;async function y(e){let n;try{n=await o(`/admin/devices`,{query:{size:30}})}catch(e){return a(h(`devices`),r`<h2 class="text-[1.375rem] text-fg">Máy quét</h2><p class="mt-3 text-sm text-danger">${t(e)}</p>`)}let s=n.items,c=await e.catch(()=>null),l=Date.now(),u=e=>e.last_seen_at?l-new Date(e.last_seen_at).getTime():1/0,d=s.filter(e=>u(e)<p).length;a(h(`devices`),r`<div class="flex items-baseline justify-between gap-3">
        <h2 class="text-[1.375rem] text-fg">Máy quét</h2>
        <p class="font-display text-xl tabular ${d?`text-moss`:`text-brick`}">${d}/${s.length} trực tuyến</p>
      </div>
      ${s.length?r`<ul class="mt-4 divide-y divide-line">${s.map(e=>{let t=u(e)<p;return r`<li class="flex items-start gap-3 py-2.5">
              <span class="mt-1.5 size-2.5 shrink-0 rounded-full ${t?`bg-moss`:`bg-brick`}" aria-hidden="true"></span>
              <span class="min-w-0 flex-1">
                <span class="block wrap-anywhere font-medium text-fg">${e.name} <span class="text-xs font-normal text-muted">#${e.device_id} · ${t?`Trực tuyến`:`Ngoại tuyến`}</span></span>
                <span class="block text-xs text-muted tabular">Quét gần nhất: ${c?b(c.find(t=>t.device_id===e.device_id)):`chưa tải được`}</span>
              </span>
              <span class="shrink-0 text-xs text-muted tabular">${e.last_seen_at?v(u(e)):`Chưa kết nối`}</span>
            </li>`})}</ul>`:i({art:`plate`,title:`Chưa có máy quét`,description:`Thêm máy ở trang Thiết bị ESP.`,cls:`py-6`})}`)}var b=e=>e?`${u(e)}${d(e)?` · ${Math.round(d(e).confidence*100)}%`:``} · ${v(Date.now()-new Date(e.created_at).getTime())}`:`chưa có`;async function x(e){let o;try{o=(await e)[0]}catch(e){return a(h(`latest`),r`<h2 class="text-[1.375rem] text-fg">Lượt quét gần nhất</h2><p class="mt-3 text-sm text-danger">${t(e)}</p>`)}if(!o)return a(h(`latest`),r`<h2 class="text-[1.375rem] text-fg">Lượt quét gần nhất</h2>${i({art:`bowl`,title:`Chưa có lượt quét`,cls:`py-6`})}`);let s=d(o);a(h(`latest`),r`<h2 class="text-[1.375rem] text-fg">Lượt quét gần nhất</h2>
      <div class="mt-4 flex items-start gap-4">
        <div class="size-24 shrink-0 overflow-hidden rounded-tile border-2 border-ink bg-indigo">${o.image_url&&r`<img src="${o.image_url}" alt="Khung ảnh của lượt quét" class="size-full object-cover">`}</div>
        <div class="min-w-0">
          <p class="font-hand text-3xl leading-tight text-fg">${u(o)}</p>
          <p class="mt-1 text-sm text-muted tabular">${n(o.created_at)} · ${v(Date.now()-new Date(o.created_at).getTime())}</p>
          <p class="mt-1 text-sm text-fg tabular">${s?`Độ tin cậy ${Math.round(s.confidence*100)}% · nguồn`:`Nguồn`} ${o.source}${o.device_id?` · máy #${o.device_id}`:``}</p>
        </div>
      </div>`)}async function S(){let e=o(`/admin/scans/latest`).then(e=>e.items);await Promise.allSettled([_(),y(e),x(e)]),a(h(`checked`),`Kiểm tra lúc ${s(new Date)} · tự làm mới mỗi ${f/1e3} giây`)}S();var C=()=>document.hidden||S();setInterval(C,f),document.addEventListener(`visibilitychange`,C);