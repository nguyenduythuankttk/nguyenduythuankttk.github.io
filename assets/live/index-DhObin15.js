import{F as e,G as t,P as n,R as r,V as i,Z as a,_ as o,a as s,b as c,c as l,ct as u,f as d,j as f,lt as p,q as m,s as h,st as g,w as _,x as v}from"../ui-C7sNaqKP.js";import{t as y}from"../camera-0vLePZ2Q.js";import{n as b}from"../layout-CBeBNjfE.js";var x=[[`path`,{d:`M14.564 14.558a3 3 0 1 1-4.122-4.121`}],[`path`,{d:`m2 2 20 20`}],[`path`,{d:`M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175`}],[`path`,{d:`M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344`}]];b(`live`);var S={waiting:{label:`Đang chờ hình từ camera`,tone:`neutral`},lost:{label:`Mất tín hiệu camera`,tone:`danger`},none:{label:`Chưa nhận diện được`,tone:`neutral`},confirming:{label:`Đang xác nhận`,tone:`warning`},confirmed:{label:`Đã chốt món`,tone:`success`}},C=e=>`${(e*100).toFixed(1)}%`,w=(e,t)=>e>=t?C(e):`${Math.min(Math.floor(e*1e3),Math.round(t*1e3)-1)/10}%`.replace(/^(-?\d+)%$/,`$1.0%`),T=(e,t)=>c`
  <div class="relative h-2.5 overflow-hidden rounded-full bg-subtle">
    <div class="h-full rounded-full transition-[width] duration-300 ${e>=t?`bg-brick`:`bg-brick/45`}" style="width: ${Math.min(100,e*100)}%"></div>
    <div class="absolute inset-y-0 w-0.5 bg-fg/60" style="left: ${t*100}%" aria-hidden="true"></div>
  </div>`,E=document.getElementById(`video`),D=null;function O(e,n){e!==D&&(D=e,e===`up`?(f(E,c`<img src="${t}" alt="Video trực tiếp từ camera" class="size-full object-contain">
          <!-- model chỉ nhìn ô vuông giữa khung (resize 256 rồi cắt 224): 224/256 = 87,5% cạnh ngắn -->
          <div class="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-[87.5%] -translate-1/2 rounded-lg border-2 border-dashed border-paper/75" aria-hidden="true"></div>
          <p class="absolute inset-x-0 bottom-0 bg-indigo/88 px-4 py-2 text-center text-sm text-paper empty:hidden" data-overlay></p>`),E.querySelector(`img`).addEventListener(`error`,()=>O(`failed`))):(f(E,c`<div class="grid size-full place-items-center px-6 text-center text-sm text-paper/85"><div class="flex flex-col items-center gap-3">
          ${v(x,`size-8`)}<p>Không mở được video.</p>
          ${e===`failed`&&c`<button type="button" class="${l(`secondary`,`sm`)}" data-retry>${v(g)}Thử lại</button>`}
        </div></div>`),E.querySelector(`[data-retry]`)?.addEventListener(`click`,()=>O(`up`))));let r=E.querySelector(`[data-overlay]`);r&&(r.textContent=n===`waiting`||n===`lost`?S[n].label:``)}var k=document.getElementById(`status`),A=document.getElementById(`camera-prompt`),j=document.getElementById(`camera`),M=e=>[`localhost`,`127.0.0.1`,`[::1]`].includes(e),N=M(new URL(i,location.origin).hostname)&&!M(location.hostname);function P(e=!1){j.hidden=!0,A.classList.remove(`hidden`),f(A,c`<div class="flex flex-wrap items-center justify-between gap-4">
    <div class="min-w-0">
      <h2 class="text-[1.375rem] text-fg">${e?`Chưa kết nối được camera`:`Camera trên máy này`}</h2>
      <p class="mt-1 text-sm wrap-anywhere text-muted">Để xem trực tiếp, chạy <code>demo_web.py</code> trên máy này (${i}).</p>
    </div>
    <button type="button" class="${l(`secondary`)}" data-connect>${v(y)}${e?`Thử lại`:`Kết nối camera`}</button>
  </div>`),A.querySelector(`[data-connect]`).addEventListener(`click`,e=>{n(e.currentTarget,!0),I()})}function F(e){let{label:t,tone:n}=S[e.status],r=e.status===`confirmed`?e.confirmed:e.status===`confirming`?e.current:null,i=Math.min(e.streak,e.confirm_frames);f(k,c`<div class="space-y-5 p-5 sm:p-6">
      <div class="flex items-center justify-between gap-3">${h(t,n)}${e.infer_ms!=null&&c`<span class="text-xs text-muted tabular">${e.infer_ms} ms/lần đoán</span>`}</div>
      <div>
        <p class="font-display text-[2rem] leading-tight font-extrabold text-fg">${r?r.name:`Không phải món ăn / chưa rõ`}</p>
        ${e.current&&c`<div class="mt-3 space-y-1.5">
          <div class="flex justify-between text-xs text-muted"><span>Độ tin cậy khung hiện tại</span><span class="tabular">${w(e.current.confidence,e.threshold)} (ngưỡng ${C(e.threshold)})</span></div>
          ${T(e.current.confidence,e.threshold)}
        </div>`}
        <div class="mt-3 flex items-center gap-1.5" aria-label="Xác nhận ${i}/${e.confirm_frames} lần">
          ${Array.from({length:e.confirm_frames},(t,n)=>c`<span class="size-2.5 rounded-full ${n<e.streak?`bg-turmeric ring-1 ring-ink`:`ring-1 ring-ink/40`}"></span>`)}
          <span class="ml-1 text-xs text-muted tabular">${i}/${e.confirm_frames}</span>
        </div>
      </div>
      <div>
        <h3 class="mb-2 text-sm font-semibold text-fg">Top 3 khung hiện tại</h3>
        <ul class="space-y-2">${e.top3.map(t=>c`<li class="space-y-1"><div class="flex justify-between text-sm"><span>${t.name}</span><span class="text-muted tabular">${C(t.confidence)}</span></div>${T(t.confidence,e.threshold)}</li>`)}</ul>
      </div>
      ${e.confirmed&&c`<p class="flex items-center gap-2 rounded-tile bg-success-soft px-3 py-2 text-sm text-success">${v(p)}Chốt ${e.confirmed.name} (${C(e.confirmed.confidence)}) lúc ${e.confirmed.time}</p>`}
    </div>`)}async function I(){try{let e=await a();A.classList.add(`hidden`),j.hidden=!1,O(D===`failed`?`failed`:`up`,e.status),F(e),f(`#report-warning`,e.report_to_go===!1?s(`Thiếu khoá thiết bị. Kết quả mới chưa được lưu.`,`warning`):``),setTimeout(I,500)}catch(t){if(f(`#report-warning`,``),N)return D=null,f(E,``),P(!0);O(`down`),e(k,t,()=>{clearTimeout(L),R()},`Chưa kết nối được camera`),L=setTimeout(I,3e3)}}var L;function R(){f(k,_(`Đang kết nối camera…`)),I()}N?P():R();var z=document.getElementById(`scans`);f(z,_(`Đang tải kết quả…`));var B=e=>{let[t,...n]=e.results;return c`<li class="flex gap-4 p-4 sm:px-6">
    ${r(e.image_url,`Ảnh lúc chốt món`,`aspect-[4/3] w-28 shrink-0 rounded-tile sm:w-36`)}
    <div class="min-w-0 flex-1">
      ${t?c`<p class="text-base font-bold text-fg"><a href="/foods/detail.html?id=${t.food_id}" class="hover:underline">${t.food_name}</a><span class="ml-2 text-sm font-medium text-primary tabular">${C(t.confidence)}</span></p>`:c`<p class="text-sm font-medium text-warning">Không khớp món nào trong danh mục (kiểm tra label món)</p>`}
      ${n.length>0&&c`<p class="mt-1 text-xs text-muted">Khả năng khác: ${n.slice(0,2).map(e=>`${e.food_name} ${C(e.confidence)}`).join(` · `)}</p>`}
      <div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
        ${h({ESP32:`Camera`,Phone:`Điện thoại`,Upload:`Tải lên`}[e.source]??e.source,e.source===`ESP32`?`info`:`neutral`)}
        ${e.device_id!=null&&c`<span>Thiết bị #${e.device_id}</span>`}
        <span>${o(e.created_at)}</span>
      </div>
    </div>
  </li>`},V=``;async function H(){f(`#scans-spinner`,v(u,`size-4 animate-spin text-muted`));try{let e=await m(`/admin/scans`,{query:{page:1,size:8}}),t=JSON.stringify(e.items);t!==V&&(V=t,f(z,e.items.length?c`<ul class="mt-2 divide-y divide-line">${e.items.map(B)}</ul>`:d({art:`bowl`,title:`Chưa có lượt quét`})))}catch(t){V=``,e(z,t,H)}f(`#scans-spinner`,``)}H(),setInterval(H,3e3);