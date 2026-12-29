import{$ as e,D as t,F as n,O as r,P as i,R as a,S as o,W as s,X as c,a as l,b as u,c as d,dt as f,et as p,f as m,gt as h,j as g,l as _,n as v,o as y,p as b,q as x,s as S,tt as C,ut as w,w as T,x as E,z as D}from"./ui-B9u3gC8u.js";import{t as O}from"./pencil-omwDPJMA.js";import{t as k}from"./plus-Dp79k_MV.js";import{t as A}from"./trash-CGsQOX3d.js";var j=[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`}]],M=[[`path`,{d:`m5 8 6 6`}],[`path`,{d:`m4 14 6-6 2-3`}],[`path`,{d:`M2 5h12`}],[`path`,{d:`M7 2h1`}],[`path`,{d:`m22 22-5-10-5 10`}],[`path`,{d:`M14 18h6`}]],N=(e,t)=>u`<a href="${e}" class="-ml-2.5 mb-3 inline-flex min-h-9 items-center gap-1 rounded-full py-1 pr-3.5 pl-2 text-sm font-medium text-muted transition-colors duration-200 hover:bg-fg/[0.05] hover:text-fg">${E(h)}${t}</a>`,P=({back:e,title:t,description:n=``,meta:r=``,actions:i=``})=>u`
  <header class="mb-7 sm:mb-9">
    ${e&&N(e.href,e.label)}
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div class="min-w-0">
        <h1 class="text-[1.75rem] leading-tight font-extrabold tracking-[-0.01em] text-balance text-fg sm:text-[2rem]">${t}</h1>
        ${r&&u`<div class="mt-2.5 flex flex-wrap items-center gap-2">${r}</div>`}
        ${n&&u`<p class="mt-2 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted">${n}</p>`}
      </div>
      ${i&&u`<div class="flex shrink-0 flex-wrap items-center gap-2">${i}</div>`}
    </div>
  </header>`,F=(e,t)=>a(e,t,`aspect-[16/10] rounded-tile ring-1 ring-edge lg:aspect-auto lg:min-h-72`),I=({back:e,title:t,meta:n=``,lede:r=``,facts:i=[],actions:a=``,media:o=``})=>u`
  <header class="mb-6 sm:mb-8">
    ${N(e.href,e.label)}
    <div class="grid gap-3 rounded-panel border-2 border-ink bg-primary-soft p-2.5 sm:p-3 ${o?`lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]`:``}">
      <div class="flex min-w-0 flex-col px-3.5 pt-4 pb-3.5 sm:px-6 sm:pt-7 sm:pb-6">
        ${n&&u`<div class="mb-4 flex flex-wrap items-center gap-2">${n}</div>`}
        <h1 class="text-[2.5rem] leading-[1.1] text-balance text-primary-soft-fg sm:text-[3rem] lg:text-[3.5rem]">${t}</h1>
        ${r&&u`<div class="mt-3 max-w-2xl text-[15px] leading-relaxed text-pretty text-fg/80 sm:text-base">${r}</div>`}
        ${i.length>0&&u`<dl class="mt-7 flex flex-wrap gap-x-10 gap-y-5">${i.map(e=>u`<div class="min-w-0">
            <dt class="text-[13px] font-medium text-primary-soft-fg/80">${e.label}</dt>
            <dd class="mt-1.5 font-display text-[1.65rem] leading-none font-extrabold tracking-[-0.01em] text-primary-soft-fg tabular sm:text-[1.9rem]">${e.value}</dd>
            ${e.sub&&u`<dd class="mt-1.5 text-xs text-primary-soft-fg/80">${e.sub}</dd>`}
          </div>`)}</dl>`}
        ${a&&u`<div class="mt-auto flex flex-wrap items-center gap-2 pt-7" data-hero-actions>${a}</div>`}
      </div>
      ${o}
    </div>
  </header>`,L=e=>u`
  <div aria-busy="true" aria-label="${e}">
    <div class="skeleton mb-4 h-4 w-20"></div>
    <div class="mb-8 rounded-panel bg-primary-soft/70 px-6 pt-8 pb-7 sm:px-9">
      <div class="skeleton mb-5 h-5 w-32 bg-surface/70"></div>
      <div class="skeleton h-11 w-2/3 max-w-md bg-surface/70"></div>
      <div class="skeleton mt-8 h-8 w-56 bg-surface/70"></div>
    </div>
    <div class="skeleton h-56 w-full rounded-card"></div>
  </div>`,R=(e,t,n=!1)=>u`<div class="${n?`sm:col-span-2`:``}"><dt class="text-[13px] text-muted">${e}</dt><dd class="mt-1 text-[15px] text-fg">${t}</dd></div>`,z=()=>new URLSearchParams(location.search).get(`edit`)===`1`;function B(e){let t=new URLSearchParams(location.search);e?t.set(`edit`,`1`):t.delete(`edit`),history.replaceState(null,``,`?${t}`)}function V(e){let t=new URLSearchParams(location.search);t.has(`created`)&&(D(e),t.delete(`created`),history.replaceState(null,``,`?${t}`))}function H(e,{header:t=``,noun:r,id:i,listHref:a,err:o,retry:s}){g(e,u`${t}<section class="card"></section>`);let c=e.lastElementChild;o?C(o,404)?g(c,m({art:`search`,title:`Không tìm thấy ${r} #${i}`,description:`${r[0].toUpperCase()}${r.slice(1)} có thể đã bị xoá hoặc ID không đúng.`,action:u`<a href="${a}" class="${d()}">Về danh sách ${r}</a>`})):n(c,o,s):g(c,m({art:`search`,title:`ID ${r} không hợp lệ`,description:`ID ${r} phải là số nguyên dương.`}))}function U({title:e,description:t=``,actions:n=``}){let r=document.createElement(`section`);return r.className=`card`,g(r,u`<div class="flex flex-col gap-3 px-5 pt-5 sm:flex-row sm:items-start sm:justify-between sm:px-6 sm:pt-6">
      <div class="min-w-0">
        <h2 class="text-[1.375rem] leading-tight text-fg" data-title>${e}</h2>
        <p class="mt-1 text-sm leading-relaxed text-muted empty:hidden" data-description>${t}</p>
      </div>
      ${n&&u`<div class="flex shrink-0 flex-wrap items-center gap-2" data-actions>${n}</div>`}
    </div>
    <div class="p-5 sm:p-6" data-body></div>`),r}async function W(e,t,n){let r=`/users/me/favorites/${t}/${n}`,a=null,o=()=>{e.className=d(),e.setAttribute(`aria-pressed`,!!a),g(e,u`${E(j,a?`size-4 fill-current`:`size-4`)}${a?`Đã yêu thích`:`Yêu thích`}`)};o(),i(e,!0);try{a=await x(r)}catch(t){if(!C(t,404)){e.title=c(t),i(e,!1),e.disabled=!0;return}}i(e,!1),o(),e.addEventListener(`click`,async()=>{i(e,!0);try{a?(await x(r,{method:`DELETE`}),a=null,D(`Đã bỏ yêu thích`)):(a=await x(r,{method:`PUT`}),D(`Đã lưu vào yêu thích`))}catch(e){D(c(e),`danger`)}i(e,!1),o()})}function G({owner:t,ownerName:r,basePath:o,minimumImages:l=0,onChange:f}){let h=U({title:`Ảnh của ${t.toLowerCase()}`}),y=h.querySelector(`[data-body]`);y.className+=` space-y-5`,g(y,u`<div class="flex flex-col gap-1.5">
        <label for="gallery-file" class="label">Thêm ảnh</label>
        <input id="gallery-file" type="file" accept="${s.join(`,`)}" multiple hidden>
        <div><button type="button" class="${d(`primary`)}" data-upload>${E(w)}Tải ảnh lên</button></div>
        <div class="field-error" role="alert" data-upload-error></div>
        <p class="hint">JPEG, PNG hoặc WebP, tối đa 5MB mỗi ảnh.</p>
      </div>
      <div data-list>${u`<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">${[0,1,2].map(()=>u`<div class="skeleton aspect-[4/3] rounded-tile"></div>`)}</div>`}</div>`);let b=y.querySelector(`[data-list]`),S=y.querySelector(`#gallery-file`),C=y.querySelector(`[data-upload]`),T=y.querySelector(`[data-upload-error]`),O=[],k=()=>{if(g(h.querySelector(`[data-description]`),O.length?`${O.length} ảnh · ảnh đầu tiên là ảnh bìa`:`Chưa có ảnh nào`),!O.length)return g(b,m({art:`plate`,title:`${t} chưa có ảnh`,description:`Ảnh đầu tiên được thêm sẽ tự động trở thành ảnh bìa.`,cls:`rounded-tile border border-dashed border-line-strong py-10`}));let e=O.length<=l;g(b,u`<ul class="stagger grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">${O.map((t,n)=>u`<li class="overflow-hidden rounded-tile bg-surface shadow-raised ring-1 ring-edge">
          <div class="relative">${a(t.url,`${r} – ảnh ${n+1}`,`aspect-[4/3]`)}${t.is_cover&&v}</div>
          <div class="flex items-center justify-between gap-2 px-2.5 py-2">
            <a href="${t.url}" target="_blank" rel="noreferrer noopener" class="min-w-0 truncate text-xs text-muted hover:text-fg hover:underline" title="${t.url}">Ảnh #${t.image_id}</a>
            <button type="button" class="${d(`danger-ghost`,`icon-sm`)}" data-delete="${n}" aria-label="Xoá ảnh ${n+1}" title="${e?`Món phải có ít nhất một ảnh`:`Xoá ảnh`}" ${e?u`disabled`:``}>${E(A)}</button>
          </div>
        </li>`)}</ul>`),b.querySelectorAll(`[data-delete]`).forEach(e=>e.addEventListener(`click`,()=>{let t=O[Number(e.dataset.delete)];_({title:`Xoá ảnh này?`,confirmLabel:`Xoá ảnh`,body:u`<div class="space-y-3">${a(t.url,`Ảnh sắp xoá`,`aspect-video rounded-tile`)}${t.is_cover&&u`<p>Đây là ảnh bìa: ảnh kế tiếp sẽ tự động trở thành ảnh bìa mới.</p>`}</div>`,onConfirm:async()=>{await x(`/admin${o}/images/${t.image_id}`,{method:`DELETE`}),D(`Đã xoá ảnh`),await j(),f?.()}})}))};async function j(){try{O=await x(`${o}/images`,{auth:!1}),k()}catch(e){n(b,e,j)}}return C.addEventListener(`click`,()=>S.click()),S.addEventListener(`change`,async()=>{let t=[...S.files];if(S.value=``,!t.length||(T.textContent=e(t,10)??``,T.textContent))return;i(C,!0),S.disabled=!0,window.onbeforeunload=()=>!0;let n=[],r=[];for(let e of t)try{n.push(...[await x(`/admin${o}/images`,{method:`POST`,body:p([e])})].flat())}catch(t){if(r.push({name:e.name,reason:t.status?c(t):`Mất kết nối khi đang gửi. Có thể đã lưu rồi: tải lại trang để xem trước khi gửi lại.`}),!t.status||t.status===401)break}if(window.onbeforeunload=null,n.length){r.length||D(n.length>1?`Đã thêm ${n.length} ảnh`:n[0].is_cover?`Đã thêm ảnh bìa`:`Đã thêm ảnh`),await j();try{await f?.()}catch{}}if(r.length){let e=t.slice(n.length+r.length).map(e=>e.name);g(T,t.length===1?u`${r[0].reason}`:u`Đã thêm ${n.length}/${t.length} ảnh.
            <ul class="list-disc space-y-0.5 pl-5 wrap-anywhere">${r.map(e=>u`<li>${e.name}: ${e.reason}</li>`)}
              ${e.length>0&&u`<li>Chưa gửi: ${e.join(`, `)}</li>`}</ul>`)}i(C,!1),S.disabled=!1}),j(),h}var K=new Map;function q(e,t=!1){let n=document.createElement(`span`);n.className=`flex items-center gap-2`;let r=(e,r)=>g(n,u`${y(r)}<span class="font-medium text-fg">${e}${t?` (bạn)`:``}</span>`);return r(`Đang tải tác giả…`),K.has(e)||K.set(e,x(`/users/${encodeURIComponent(e)}`,{auth:!1})),K.get(e).then(e=>r(e.username,e.avatar_url),()=>r(`Người dùng`)),n}var J=5,Y=(e,t)=>u`
  <fieldset class="star-picker min-w-0">
    <legend class="label mb-1.5">Điểm đánh giá<span class="ml-0.5 text-danger" aria-hidden="true">*</span></legend>
    <div class="stars flex w-fit">
      ${[1,2,3,4,5].map(n=>u`<label class="star" title="${n} sao">
        <input type="radio" name="${e}" value="${n}" class="sr-only" ${n===t?u`checked`:``}>${E(f,`size-8`)}<span class="sr-only">${n} sao</span>
      </label>`)}
    </div>
    <p class="field-error" data-error="${e}" role="alert"></p>
  </fieldset>`;function X({kind:e,id:s,userId:p,onChange:h}){let v=`/${e}/${s}/reviews`,y=U({title:`Đánh giá`,description:`Chia sẻ trải nghiệm của bạn. Bạn sửa được đánh giá do mình viết và xoá được đánh giá spam hoặc vi phạm của bất kỳ ai.`,actions:u`<button type="button" class="${d()}" data-new>${E(k)}Viết đánh giá</button>`}),C=y.querySelector(`[data-body]`),w=1;async function j(){g(C,T(`Đang tải đánh giá…`));let t;try{t=await x(v,{query:{page:w,size:J}})}catch(e){return n(C,e,j)}let i=Math.max(1,Math.ceil(t.total/J));if(w>i)return w=i,j();if(g(y.querySelector(`[data-title]`),`Đánh giá (${t.total})`),y.querySelector(`[data-new]`).hidden=!!t.mine||t.items.some(e=>e.user_id===p),!t.items.length)return g(C,m({art:`plate`,title:`Chưa có đánh giá`,description:`Hãy chia sẻ trải nghiệm đầu tiên của bạn.`}));g(C,u`<ul class="divide-y divide-line">${t.items.map((e,t)=>u`<li class="space-y-3 py-4 first:pt-0">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span data-author="${t}"></span>
            <span class="flex items-center gap-1 text-sm text-fg" aria-label="${e.score} trên 5 sao">${E(f,`size-4 fill-sun text-ink`)}${e.score}/5</span>
          </div>
          ${e.comment&&u`<div class="space-y-1">
            <p class="text-sm break-words whitespace-pre-wrap text-fg" data-comment="${t}">${e.comment}</p>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs text-muted" data-mt="${t}" hidden>Bản dịch máy</span>
              <button type="button" class="${d(`ghost`,`sm`)}" data-translate="${t}">${E(M)}Dịch sang tiếng Anh</button>
            </div>
          </div>`}
          ${e.images.length>0&&u`<ul class="flex flex-wrap gap-2">${e.images.map((e,t)=>u`<li><a href="${e}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${a(e,`Ảnh đánh giá ${t+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="flex flex-wrap items-center gap-2">
              <time datetime="${e.created_at}" class="text-xs text-muted">${new Date(e.created_at).toLocaleString(`vi-VN`)}</time>
              ${e.uncounted&&u`<span title="Người viết chưa check-in ở quán nên số sao không tính vào điểm của quán">${S(`Không tính điểm`)}</span>`}
            </span>
            <div class="flex gap-2">
              ${e.user_id===p&&u`<button type="button" class="${d(`secondary`,`sm`)}" data-edit="${t}">${E(O)}Sửa đánh giá</button>`}
              <button type="button" class="${d(`danger-ghost`,`sm`)}" data-delete="${t}">${E(A)}Xoá đánh giá</button>
            </div>
          </div>
        </li>`)}</ul><div class="pt-4" data-pages></div>`),C.querySelectorAll(`[data-author]`).forEach(e=>{let n=t.items[Number(e.dataset.author)];e.replaceWith(q(n.user_id,n.user_id===p))}),C.querySelectorAll(`[data-edit]`).forEach(e=>e.addEventListener(`click`,()=>N(t.items[Number(e.dataset.edit)].review_id))),C.querySelectorAll(`[data-translate]`).forEach(n=>n.addEventListener(`click`,async()=>{let r=Number(n.dataset.translate),i=t.items[r],a=C.querySelector(`[data-comment="${r}"]`),o=C.querySelector(`[data-mt="${r}"]`);if(!o.hidden)return a.textContent=i.comment,o.hidden=!0,g(n,u`${E(M)}Dịch sang tiếng Anh`);n.disabled=!0;try{let t=(await x(`/translate`,{method:`POST`,body:{lang:`en`,items:[{type:e===`stores`?`store_review`:`food_review`,id:i.review_id}]}})).items[0];if(!t?.machine_translated)return D(`Đánh giá này đã viết bằng tiếng Anh.`,`info`);a.textContent=t.text,o.hidden=!1,g(n,u`${E(M)}Xem bản gốc`)}catch(e){D(c(e),`danger`)}finally{n.disabled=!1}})),C.querySelectorAll(`[data-delete]`).forEach(e=>e.addEventListener(`click`,()=>_({title:`Xoá đánh giá?`,confirmLabel:`Xoá đánh giá`,body:t.items[Number(e.dataset.delete)].user_id===p?`Đánh giá của bạn sẽ bị xoá vĩnh viễn.`:`Đánh giá của người khác sẽ bị xoá vĩnh viễn. Chỉ nên xoá đánh giá spam hoặc vi phạm.`,onConfirm:async()=>{await x(`${v}/${t.items[Number(e.dataset.delete)].review_id}`,{method:`DELETE`}),D(`Đã xoá đánh giá`),await j(),h?.()}}))),r(C.querySelector(`[data-pages]`),{page:w,pageSize:J,total:t.total,onChange:e=>(w=e,j())})}async function N(e){let r=t({title:e?`Sửa đánh giá`:`Viết đánh giá`,body:T(`Đang tải đánh giá…`)}),a;if(e)try{a=await x(`${v}/${e}`,{auth:!1})}catch(t){return n(r.body,t,()=>(r.close(),N(e)))}g(r.body,u`<form class="space-y-4 pb-3" novalidate>
        <div data-form-error></div>
        ${Y(`score`,a?.score??5)}
        ${b(`review-comment`,`comment`,`Nội dung`,!1,u`<textarea id="review-comment" name="comment" maxlength="1000" class="input">${a?.comment??``}</textarea>`,u`<span data-count></span>`)}
        ${b(`review-images`,`image_urls`,`Ảnh món / quán`,!1,u`<div data-images></div>`,`Không bắt buộc, tối đa 5 ảnh JPEG, PNG hoặc WebP (5MB mỗi ảnh).`)}
        <div class="flex justify-end gap-2">
          <button type="button" class="${d()}" data-close>Huỷ</button>
          <button type="submit" class="${d(`primary`)}">Lưu đánh giá</button>
        </div>
      </form>`);let s=r.body.querySelector(`form`),f=s.elements.comment,p=()=>s.querySelector(`[data-count]`).textContent=`${f.value.length}/1000 ký tự`;f.addEventListener(`input`,p),p();let m=o(s.querySelector(`[data-images]`),{id:`review-images`,value:a?.images??[],max:5,cover:!1});s.addEventListener(`submit`,async e=>{if(e.preventDefault(),m.busy())return;let t=s.querySelector(`[type=submit]`),n={score:Number(s.elements.score.value),comment:f.value.trim(),image_urls:m.value};r.lock(!0),i(t,!0);try{await x(a?`${v}/${a.review_id}`:v,{method:a?`PATCH`:`POST`,body:n}),r.close(),D(a?`Đã sửa đánh giá`:`Đã gửi đánh giá`),w=1,await j(),h?.()}catch(e){g(s.querySelector(`[data-form-error]`),l(c(e),`danger`)).scrollIntoView({block:`nearest`}),r.lock(!1),i(t,!1)}})}return y.querySelector(`[data-new]`).addEventListener(`click`,()=>N()),j(),y}export{V as a,R as c,q as d,X as f,W as i,z as l,H as m,I as n,F as o,B as p,L as r,G as s,U as t,P as u};