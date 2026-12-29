import{F as e,G as t,P as n,Q as r,R as i,V as a,_ as o,a as s,b as c,c as l,f as u,ft as d,j as f,mt as p,pt as m,q as h,s as g,w as _,x as v}from"../ui-CZqDZ9Lt.js";import{t as y}from"../camera-0vLePZ2Q.js";import{n as b}from"../layout-Cvbqif9P.js";import{n as x,r as S,t as C}from"../scan-D2XOesne.js";var w=[[`path`,{d:`M14.564 14.558a3 3 0 1 1-4.122-4.121`}],[`path`,{d:`m2 2 20 20`}],[`path`,{d:`M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175`}],[`path`,{d:`M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344`}]];b(`live`);var T={waiting:{label:`Đang chờ hình từ camera`,tone:`neutral`},lost:{label:`Mất tín hiệu camera`,tone:`danger`},none:{label:`Chưa nhận diện được`,tone:`neutral`},confirming:{label:`Đang xác nhận`,tone:`warning`},confirmed:{label:`Đã chốt món`,tone:`success`}},E=e=>`${(e*100).toFixed(1)}%`,D=(e,t)=>e>=t?E(e):`${Math.min(Math.floor(e*1e3),Math.round(t*1e3)-1)/10}%`.replace(/^(-?\d+)%$/,`$1.0%`),O=(e,t)=>c`
  <div class="relative h-2.5 overflow-hidden rounded-full bg-subtle">
    <div class="h-full rounded-full transition-[width] duration-300 ${e>=t?`bg-brick`:`bg-brick/45`}" style="width: ${Math.min(100,e*100)}%"></div>
    <div class="absolute inset-y-0 w-0.5 bg-fg/60" style="left: ${t*100}%" aria-hidden="true"></div>
  </div>`,k=document.getElementById(`video`),A=null;function j(e,n){e!==A&&(A=e,e===`up`?(f(k,c`<img src="${t}" alt="Video trực tiếp từ camera" class="size-full object-contain">
          <!-- model chỉ nhìn ô vuông giữa khung (resize 256 rồi cắt 224): 224/256 = 87,5% cạnh ngắn -->
          <div class="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-[87.5%] -translate-1/2 rounded-lg border-2 border-dashed border-paper/75" aria-hidden="true"></div>
          <p class="absolute inset-x-0 bottom-0 bg-indigo/88 px-4 py-2 text-center text-sm text-paper empty:hidden" data-overlay></p>`),k.querySelector(`img`).addEventListener(`error`,()=>j(`failed`))):(f(k,c`<div class="grid size-full place-items-center px-6 text-center text-sm text-paper/85"><div class="flex flex-col items-center gap-3">
          ${v(w,`size-8`)}<p>Không mở được video.</p>
          ${e===`failed`&&c`<button type="button" class="${l(`secondary`,`sm`)}" data-retry>${v(d)}Thử lại</button>`}
        </div></div>`),k.querySelector(`[data-retry]`)?.addEventListener(`click`,()=>j(`up`))));let r=k.querySelector(`[data-overlay]`);r&&(r.textContent=n===`waiting`||n===`lost`?T[n].label:``)}var M=document.getElementById(`status`),N=document.getElementById(`camera-prompt`),P=document.getElementById(`camera`),F=e=>[`localhost`,`127.0.0.1`,`[::1]`].includes(e),I=F(new URL(a,location.origin).hostname)&&!F(location.hostname);function L(e=!1){P.hidden=!0,N.classList.remove(`hidden`),f(N,c`<div class="flex flex-wrap items-center justify-between gap-4">
    <div class="min-w-0">
      <h2 class="text-[1.375rem] text-fg">${e?`Chưa kết nối được camera`:`Camera trên máy này`}</h2>
      <p class="mt-1 text-sm wrap-anywhere text-muted">Để xem trực tiếp, chạy <code>demo_web.py</code> trên máy này (${a}).</p>
    </div>
    <button type="button" class="${l(`secondary`)}" data-connect>${v(y)}${e?`Thử lại`:`Kết nối camera`}</button>
  </div>`),N.querySelector(`[data-connect]`).addEventListener(`click`,e=>{n(e.currentTarget,!0),z()})}function R(e){let{label:t,tone:n}=T[e.status],r=e.status===`confirmed`?e.confirmed:e.status===`confirming`?e.current:null,i=Math.min(e.streak,e.confirm_frames);f(M,c`<div class="space-y-5 p-5 sm:p-6">
      <div class="flex items-center justify-between gap-3">${g(t,n)}${e.infer_ms!=null&&c`<span class="text-xs text-muted tabular">${e.infer_ms} ms/lần đoán</span>`}</div>
      <div>
        <p class="font-display text-[2rem] leading-tight font-extrabold text-fg">${r?r.name:`Không phải món ăn / chưa rõ`}</p>
        ${e.current&&c`<div class="mt-3 space-y-1.5">
          <div class="flex justify-between text-xs text-muted"><span>Độ tin cậy khung hiện tại</span><span class="tabular">${D(e.current.confidence,e.threshold)} (ngưỡng ${E(e.threshold)})</span></div>
          ${O(e.current.confidence,e.threshold)}
        </div>`}
        <div class="mt-3 flex items-center gap-1.5" aria-label="Xác nhận ${i}/${e.confirm_frames} lần">
          ${Array.from({length:e.confirm_frames},(t,n)=>c`<span class="size-2.5 rounded-full ${n<e.streak?`bg-turmeric ring-1 ring-ink`:`ring-1 ring-ink/40`}"></span>`)}
          <span class="ml-1 text-xs text-muted tabular">${i}/${e.confirm_frames}</span>
        </div>
      </div>
      <div>
        <h3 class="mb-2 text-sm font-semibold text-fg">Top 3 khung hiện tại</h3>
        <ul class="space-y-2">${e.top3.map(t=>c`<li class="space-y-1"><div class="flex justify-between text-sm"><span>${t.name}</span><span class="text-muted tabular">${E(t.confidence)}</span></div>${O(t.confidence,e.threshold)}</li>`)}</ul>
      </div>
      ${e.confirmed&&c`<p class="flex items-center gap-2 rounded-tile bg-success-soft px-3 py-2 text-sm text-success">${v(p)}Chốt ${e.confirmed.name} (${E(e.confirmed.confidence)}) lúc ${e.confirmed.time}</p>`}
    </div>`)}async function z(){try{let e=await r();N.classList.add(`hidden`),P.hidden=!1,j(A===`failed`?`failed`:`up`,e.status),R(e),f(`#report-warning`,e.report_to_go===!1?s(`Thiếu khoá thiết bị. Kết quả mới chưa được lưu.`,`warning`):``),setTimeout(z,500)}catch(t){if(f(`#report-warning`,``),I)return A=null,f(k,``),L(!0);j(`down`),e(M,t,()=>{clearTimeout(B),V()},`Chưa kết nối được camera`),B=setTimeout(z,3e3)}}var B;function V(){f(M,_(`Đang kết nối camera…`)),z()}I?L():V();var H=document.getElementById(`scans`);f(H,_(`Đang tải kết quả…`));var U=e=>{let t=C(e),n=e.results.filter(n=>n!==t&&!(e.recognized&&n.food_id===e.confirmed_food_id)).slice(0,t?2:3);return c`<li class="flex gap-4 p-4 sm:px-6">
    ${i(e.image_url,`Ảnh lúc chốt món`,`aspect-[4/3] w-28 shrink-0 rounded-tile sm:w-36`)}
    <div class="min-w-0 flex-1">
      <p class="text-base font-bold text-fg">${e.recognized&&e.food?c`<a href="/foods/detail.html?id=${e.food.food_id}" class="hover:underline">${x(e)}</a>`:x(e)}${t&&c`<span class="ml-2 text-sm font-medium text-primary tabular">${E(t.confidence)}</span>`}</p>
      ${n.length>0&&c`<p class="mt-1 text-xs text-muted">Khả năng khác: ${n.map(e=>`${e.food_name||`Món đã xoá`} ${E(e.confidence)}`).join(` · `)}</p>`}
      ${!S(e)&&e.catalog_mismatch&&c`<p class="mt-1 text-sm font-medium text-warning">Không khớp món nào trong danh mục (kiểm tra label món)</p>`}
      <div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
        ${g({ESP32:`Camera`,Phone:`Điện thoại`,Upload:`Tải lên`}[e.source]??e.source,e.source===`ESP32`?`info`:`neutral`)}
        ${e.device_id!=null&&c`<span>Thiết bị #${e.device_id}</span>`}
        <span>${o(e.created_at)}</span>
      </div>
    </div>
  </li>`},W=``;async function G(){f(`#scans-spinner`,v(m,`size-4 animate-spin text-muted`));try{let e=await h(`/admin/scans`,{query:{page:1,size:8}}),t=JSON.stringify(e.items);t!==W&&(W=t,f(H,e.items.length?c`<ul class="mt-2 divide-y divide-line">${e.items.map(U)}</ul>`:u({art:`bowl`,title:`Chưa có lượt quét`})))}catch(t){W=``,e(H,t,G)}f(`#scans-spinner`,``)}G();var K=()=>document.hidden||G();setInterval(K,3e3),document.addEventListener(`visibilitychange`,K);