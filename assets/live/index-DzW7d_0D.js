import{F as e,G as t,R as n,V as r,Z as i,_ as a,a as o,b as s,c,ct as l,f as u,j as d,ot as f,q as p,s as m,st as h,w as g,x as _}from"../ui-1sYs15KV.js";import{n as v}from"../layout-CWogsemm.js";var y=[[`path`,{d:`M14.564 14.558a3 3 0 1 1-4.122-4.121`}],[`path`,{d:`m2 2 20 20`}],[`path`,{d:`M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175`}],[`path`,{d:`M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344`}]];v(`live`);var b={waiting:{label:`Đang chờ hình từ camera`,tone:`neutral`},lost:{label:`Mất tín hiệu camera`,tone:`danger`},none:{label:`Chưa nhận diện được`,tone:`neutral`},confirming:{label:`Đang xác nhận`,tone:`warning`},confirmed:{label:`Đã chốt món`,tone:`success`}},x=e=>`${(e*100).toFixed(1)}%`,S=(e,t)=>e>=t?x(e):`${Math.min(Math.floor(e*1e3),Math.round(t*1e3)-1)/10}%`.replace(/^(-?\d+)%$/,`$1.0%`),C=(e,t)=>s`
  <div class="relative h-2.5 overflow-hidden rounded-full bg-subtle">
    <div class="h-full rounded-full transition-[width] duration-300 ${e>=t?`bg-brick`:`bg-brick/45`}" style="width: ${Math.min(100,e*100)}%"></div>
    <div class="absolute inset-y-0 w-0.5 bg-fg/60" style="left: ${t*100}%" aria-hidden="true"></div>
  </div>`,w=document.getElementById(`video`),T=null;function E(e,n){e!==T&&(T=e,e===`up`?(d(w,s`<img src="${t}" alt="Video trực tiếp từ camera" class="size-full object-contain">
          <!-- model chỉ nhìn ô vuông giữa khung (resize 256 rồi cắt 224): 224/256 = 87,5% cạnh ngắn -->
          <div class="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-[87.5%] -translate-1/2 rounded-lg border-2 border-dashed border-paper/75" aria-hidden="true"></div>
          <p class="absolute inset-x-0 bottom-0 bg-indigo/88 px-4 py-2 text-center text-sm text-paper empty:hidden" data-overlay></p>`),w.querySelector(`img`).addEventListener(`error`,()=>E(`failed`))):(d(w,s`<div class="grid size-full place-items-center px-6 text-center text-sm text-paper/85"><div class="flex flex-col items-center gap-3">
          ${_(y,`size-8`)}<p>Không mở được video từ AI service (${r}).</p>
          ${e===`failed`&&s`<button type="button" class="${c(`secondary`,`sm`)}" data-retry>${_(f)}Thử lại</button>`}
        </div></div>`),w.querySelector(`[data-retry]`)?.addEventListener(`click`,()=>E(`up`))));let i=w.querySelector(`[data-overlay]`);i&&(i.textContent=n===`waiting`||n===`lost`?b[n].label:``)}var D=document.getElementById(`status`);d(D,g(`Đang kết nối AI service…`));var O=null;function k(e){let{label:t,tone:n}=b[e.status],r=e.status===`confirmed`?e.confirmed:e.status===`confirming`?e.current:null,i=Math.min(e.streak,e.confirm_frames);d(D,s`<div class="space-y-5 p-5 sm:p-6">
      <div class="flex items-center justify-between gap-3">${m(t,n)}${e.infer_ms!=null&&s`<span class="text-xs text-muted tabular">${e.infer_ms} ms/lần đoán</span>`}</div>
      <div>
        <p class="font-display text-[2rem] leading-tight font-extrabold text-fg">${r?r.name:`Không phải món ăn / chưa rõ`}</p>
        ${e.current&&s`<div class="mt-3 space-y-1.5">
          <div class="flex justify-between text-xs text-muted"><span>Độ tin cậy khung hiện tại</span><span class="tabular">${S(e.current.confidence,e.threshold)} (ngưỡng ${x(e.threshold)})</span></div>
          ${C(e.current.confidence,e.threshold)}
        </div>`}
        <div class="mt-3 flex items-center gap-1.5" aria-label="Xác nhận ${i}/${e.confirm_frames} lần">
          ${Array.from({length:e.confirm_frames},(t,n)=>s`<span class="size-2.5 rounded-full ${n<e.streak?`bg-turmeric ring-1 ring-ink`:`ring-1 ring-ink/40`}"></span>`)}
          <span class="ml-1 text-xs text-muted tabular">${i}/${e.confirm_frames}</span>
        </div>
      </div>
      <div>
        <h3 class="mb-2 text-sm font-semibold text-fg">Top 3 khung hiện tại</h3>
        <ul class="space-y-2">${e.top3.map(t=>s`<li class="space-y-1"><div class="flex justify-between text-sm"><span>${t.name}</span><span class="text-muted tabular">${x(t.confidence)}</span></div>${C(t.confidence,e.threshold)}</li>`)}</ul>
      </div>
      ${e.confirmed&&s`<p class="flex items-center gap-2 rounded-tile bg-success-soft px-3 py-2 text-sm text-success">${_(l)}Chốt ${e.confirmed.name} (${x(e.confirmed.confidence)}) lúc ${e.confirmed.time}</p>`}
    </div>`)}async function A(){try{O=await i(),E(T===`failed`?`failed`:`up`,O.status),k(O),d(`#report-warning`,O.report_to_go===!1?o(`AI service chưa có device key (biến môi trường PBL4_DEVICE_KEY) nên món đã chốt chưa được gửi sang hệ thống.`,`warning`):``),setTimeout(A,500)}catch(t){O=null,E(`down`),e(D,Object.assign(Error(`${t.message} Lệnh: python demo_web.py --source <nguồn camera>`),{status:t.status}),()=>(d(D,g(`Đang kết nối AI service…`)),clearTimeout(j),A()),`Chưa kết nối được AI service`),j=setTimeout(A,3e3)}}var j;A();var M=document.getElementById(`scans`);d(M,g(`Đang tải kết quả…`));var N=e=>{let[t,...r]=e.results;return s`<li class="flex gap-4 p-4 sm:px-6">
    ${n(e.image_url,`Ảnh lúc chốt món`,`aspect-[4/3] w-28 shrink-0 rounded-tile sm:w-36`)}
    <div class="min-w-0 flex-1">
      ${t?s`<p class="text-base font-bold text-fg"><a href="/foods/detail.html?id=${t.food_id}" class="hover:underline">${t.food_name}</a><span class="ml-2 text-sm font-medium text-primary tabular">${x(t.confidence)}</span></p>`:s`<p class="text-sm font-medium text-warning">Không khớp món nào trong danh mục (kiểm tra label món)</p>`}
      ${r.length>0&&s`<p class="mt-1 text-xs text-muted">Khả năng khác: ${r.slice(0,2).map(e=>`${e.food_name} ${x(e.confidence)}`).join(` · `)}</p>`}
      <div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
        ${m(e.source===`ESP32`?`Camera`:`Tải lên`,e.source===`ESP32`?`info`:`neutral`)}
        ${e.device_id!=null&&s`<span>Thiết bị #${e.device_id}</span>`}
        <span>${a(e.created_at)}</span>
      </div>
    </div>
  </li>`},P=``;async function F(){d(`#scans-spinner`,_(h,`size-4 animate-spin text-muted`));try{let e=await p(`/admin/scans`,{query:{page:1,size:8}}),t=JSON.stringify(e.items);t!==P&&(P=t,d(M,e.items.length?s`<ul class="mt-2 divide-y divide-line">${e.items.map(N)}</ul>`:u({art:`bowl`,title:`Chưa có món nào được lưu`,description:`Đặt món trước camera. Khi AI chốt món (đủ ngưỡng nhiều lần liên tiếp), kết quả sẽ hiện ở đây.`})))}catch(t){P=``,e(M,t,F)}d(`#scans-spinner`,``)}F(),setInterval(F,3e3);