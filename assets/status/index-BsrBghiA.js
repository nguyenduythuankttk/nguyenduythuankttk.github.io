import{M as e,X as t,_ as n,b as r,f as i,j as a,q as o,y as s}from"../ui-1sYs15KV.js";import{n as c,t as l}from"../layout-CWogsemm.js";c(`status`);var u=5e3,d=9e4,f=[[`mysql`,`MySQL`,`Tài khoản, món, quán, lượt quét`],[`mongo`,`MongoDB`,`Bài đăng, bình luận, đánh giá`],[`ai`,`AI nhận diện`,`Model 30 món (AI service)`]],p=e=>document.getElementById(e),m=(e,t,n)=>r`
  <div class="flex items-center gap-4 rounded-tile border-2 border-ink p-4 ${e?`bg-moss text-paper`:`bg-brick text-paper`}">
    <span class="relative grid size-11 shrink-0 place-items-center rounded-full border-2 border-paper bg-paper/15" aria-hidden="true">
      <span class="size-4 rounded-full ${e?`bg-sun`:`bg-paper`} ${e?``:`animate-pulse`}"></span>
    </span>
    <div class="min-w-0">
      <p class="font-display text-lg leading-tight font-bold">${t}</p>
      <p class="text-sm opacity-90">${e?`Đang chạy`:`Mất kết nối`} · ${n}</p>
    </div>
  </div>`;async function h(){let n=null,i=null;try{n=await l()}catch(e){e.body&&typeof e.body==`object`&&`mysql`in e.body?n=e.body:i=e}a(p(`services`),i?r`<div class="flex flex-col items-center text-center" role="alert">${e(`plug`)}
          <h2 class="mt-4 text-2xl text-fg">Không tới được máy chủ Go</h2>
          <p class="mt-2 max-w-md text-sm text-muted">${t(i)}</p></div>`:r`<div class="grid gap-3 md:grid-cols-3">${f.map(([e,t,r])=>m(n[e]===`ok`,t,r))}</div>
        <p class="mt-4 text-xs text-muted tabular">Máy chủ Go: ${n.status===`ok`?`đang chạy`:`lỗi`}${n.latencyMs==null?``:` · ${n.latencyMs} ms`} · phiên bản ${n.version??`?`}</p>`)}var g=e=>e<6e4?`${Math.max(0,Math.round(e/1e3))} giây trước`:e<36e5?`${Math.round(e/6e4)} phút trước`:e<864e5?`${Math.round(e/36e5)} giờ trước`:`${Math.round(e/864e5)} ngày trước`;async function _(){let e;try{e=await o(`/admin/devices`,{query:{size:30}})}catch(e){return a(p(`devices`),r`<h2 class="text-[1.375rem] text-fg">Máy quét</h2><p class="mt-3 text-sm text-danger">${t(e)}</p>`)}let n=e.items,s=await Promise.all(n.map(e=>o(`/admin/scans`,{query:{size:1,device_id:e.device_id}}).then(e=>e.items[0],()=>null))),c=Date.now(),l=e=>e.last_seen_at?c-new Date(e.last_seen_at).getTime():1/0,u=n.filter(e=>l(e)<d).length;a(p(`devices`),r`<div class="flex items-baseline justify-between gap-3">
        <h2 class="text-[1.375rem] text-fg">Máy quét</h2>
        <p class="font-display text-2xl tabular ${u?`text-moss`:`text-brick`}">${u} / ${n.length} online</p>
      </div>
      ${n.length?r`<ul class="mt-4 divide-y divide-line">${n.map((e,t)=>{let n=l(e)<d;return r`<li class="flex items-start gap-3 py-2.5">
              <span class="mt-1.5 size-2.5 shrink-0 rounded-full ${n?`bg-moss`:`bg-brick`}" aria-hidden="true"></span>
              <span class="min-w-0 flex-1">
                <span class="block truncate font-medium text-fg">${e.name} <span class="text-xs font-normal text-muted">#${e.device_id} · ${n?`online`:`offline`}</span></span>
                <span class="block truncate text-xs text-muted tabular">Quét gần nhất: ${b(s[t])}</span>
              </span>
              <span class="shrink-0 text-xs text-muted tabular">${e.last_seen_at?g(l(e)):`chưa kết nối lần nào`}</span>
            </li>`})}</ul>`:i({art:`plate`,title:`Chưa có máy quét`,description:`Thêm máy ở trang Thiết bị ESP.`,cls:`py-6`})}`)}var v=e=>e.results?.find(e=>e.rank===1),y=e=>e.recognized?e.food?.names?.vi??v(e)?.food_name??`Chưa rõ món`:`Chưa rõ món`,b=e=>e?`${y(e)} · ${Math.round((v(e)?.confidence??0)*100)}% · ${g(Date.now()-new Date(e.created_at).getTime())}`:`chưa có`;async function x(){let e;try{e=(await o(`/admin/scans`,{query:{size:1}})).items[0]}catch(e){return a(p(`latest`),r`<h2 class="text-[1.375rem] text-fg">Lượt quét gần nhất</h2><p class="mt-3 text-sm text-danger">${t(e)}</p>`)}if(!e)return a(p(`latest`),r`<h2 class="text-[1.375rem] text-fg">Lượt quét gần nhất</h2>${i({art:`bowl`,title:`Chưa có lượt quét`,cls:`py-6`})}`);let s=v(e);a(p(`latest`),r`<h2 class="text-[1.375rem] text-fg">Lượt quét gần nhất</h2>
      <div class="mt-4 flex items-start gap-4">
        <div class="size-24 shrink-0 overflow-hidden rounded-tile border-2 border-ink bg-indigo">${e.image_url&&r`<img src="${e.image_url}" alt="Khung ảnh của lượt quét" class="size-full object-cover">`}</div>
        <div class="min-w-0">
          <p class="font-hand text-3xl leading-tight text-fg">${y(e)}</p>
          <p class="mt-1 text-sm text-muted tabular">${n(e.created_at)} · ${g(Date.now()-new Date(e.created_at).getTime())}</p>
          <p class="mt-1 text-sm text-fg tabular">Độ tin cậy ${s?Math.round(s.confidence*100):0}% · nguồn ${e.source}${e.device_id?` · máy #${e.device_id}`:``}</p>
        </div>
      </div>`)}async function S(){await Promise.allSettled([h(),_(),x()]),a(p(`checked`),`Kiểm tra lúc ${s(new Date)} · tự làm mới mỗi ${u/1e3} giây`)}S(),setInterval(()=>document.visibilityState===`visible`&&S(),u);