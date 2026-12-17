import{F as e,N as t,P as n,R as r,T as i,X as a,_ as o,b as s,c,f as l,j as u,l as d,p as f,q as p,rt as m,s as h,w as g,x as _,z as v}from"../ui-1sYs15KV.js";import{i as y,n as b}from"../layout-CWogsemm.js";import{t as x}from"../check-BSYQwjAk.js";import{a as S,n as C,r as w,t as T}from"../form-qItxL4Dl.js";import{t as E}from"../eye-p1e7Basr.js";import{d as D}from"../widgets-DADFvTI2.js";import{t as O}from"../map-pin-C5yFh6st.js";import{t as k}from"../pencil-omwDPJMA.js";import{t as A}from"../phone-CmShX13n.js";import{t as j}from"../plus-Dp79k_MV.js";import{t as M}from"../trash-CGsQOX3d.js";import{t as N}from"../utensils-crossed-C37YfvgG.js";b(`stores`);var P=10,F=document.getElementById(`list`),I=document.getElementById(`only-hidden`);I.checked=new URLSearchParams(location.search).has(`hidden`);var L=t({list:F,search:document.getElementById(`search`),status:document.getElementById(`status`),unit:`quán`,pageSize:P,loadingLabel:`Đang tải danh sách quán…`,fetch:({q:e,page:t})=>p(`/admin/stores`,{query:{q:e,page:t,size:P,hidden:I.checked||void 0}}),draw:V});I.addEventListener(`change`,()=>L.load()),document.getElementById(`scan-low`).addEventListener(`click`,async e=>{let t=e.currentTarget;n(t,!0);try{let{hidden:e}=await p(`/admin/stores/hide-low-rated`,{method:`POST`});v(e?`Đã ẩn ${e} quán điểm thấp`:`Không có quán nào cần ẩn`,e?`success`:`info`),L.load()}catch(e){v(a(e),`danger`)}finally{n(t,!1)}});var R=async(e,t)=>{n(t,!0);try{await p(`/admin/stores/${e.store_id}/unhide`,{method:`POST`}),v(`Đã mở lại quán “${e.name}” (miễn quét 30 ngày)`),L.load()}catch(e){v(a(e),`danger`),n(t,!1)}},z=e=>(e.owner||e.hidden_at)&&s`<span class="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">${e.owner&&s`<span class="inline-flex items-center gap-1" title="${e.owner.email}">${_(y,`size-3.5`)}Chủ quán: ${e.owner.username}</span>`}${e.hidden_at&&h(`Đang ẩn từ ${o(e.hidden_at)}`,`danger`)}</span>`,B=e=>d({title:`Xoá quán?`,confirmLabel:`Xoá quán`,body:s`<p>Quán <strong class="text-fg">“${e.name}”</strong> và toàn bộ ảnh của quán sẽ bị xoá vĩnh viễn. Menu của quán cũng bị xoá theo.</p>`,onConfirm:async()=>{await p(`/admin/stores/${e.store_id}`,{method:`DELETE`}),v(`Đã xoá quán “${e.name}”`),L.load()}});function V(e,t){if(!e.items.length){u(F,t?l({art:`search`,title:`Không có quán phù hợp`,description:`Không tìm thấy quán nào có tên hoặc địa chỉ chứa “${t}”.`,action:s`<button type="button" class="${c()}" data-clear>Xoá từ khoá</button>`}):I.checked?l({art:`search`,title:`Không có quán nào đang bị ẩn`,description:`Quán có từ 10 đánh giá và dưới 3.5 điểm sẽ bị ẩn sau lần quét.`}):l({art:`stall`,title:`Chưa có quán nào`,description:`Thêm quán đầu tiên để bắt đầu xây dựng menu.`,action:s`<a href="/stores/new.html" class="${c(`primary`)}">${_(j)}Thêm quán</a>`})),F.querySelector(`[data-clear]`)?.addEventListener(`click`,L.clear);return}u(F,s`<div class="hidden overflow-x-auto md:block">
      <table class="w-full text-left text-sm [&_td:first-child]:pl-6 [&_td:last-child]:pr-6 [&_th:first-child]:pl-6 [&_th:last-child]:pr-6">
        <thead class="border-b border-line text-[13px] whitespace-nowrap text-muted">
          <tr>
            <th scope="col" class="px-4 py-3 font-medium">Quán</th>
            <th scope="col" class="px-4 py-3 font-medium">Giờ mở cửa</th>
            <th scope="col" class="px-4 py-3 font-medium">Đánh giá</th>
            <th scope="col" class="px-4 py-3"><span class="sr-only">Thao tác</span></th>
          </tr>
        </thead>
        <tbody class="stagger divide-y divide-line">${e.items.map((e,t)=>s`<tr class="transition-colors duration-200 hover:bg-subtle/45">
            <!-- w-full max-w-0: cột tên chiếm phần còn lại, tên dài bị cắt thay vì kéo giãn bảng -->
            <td class="w-full max-w-0 min-w-44 px-4 py-3">
              <a href="/stores/detail.html?id=${e.store_id}" class="flex items-center gap-3">
                ${r(e.images?.[0],e.name,`size-14 shrink-0 rounded-2xl`)}
                <span class="min-w-0">
                  <span class="flex items-center gap-2"><span class="truncate font-display text-base font-bold text-fg hover:underline">${e.name}</span><span class="text-xs text-muted tabular">#${e.store_id}</span></span>
                  <span class="mt-0.5 line-clamp-1 text-xs text-muted">${e.address}</span>
                  ${z(e)}
                </span>
              </a>
            </td>
            <td class="px-4 py-3 whitespace-nowrap"><div class="flex flex-col items-start gap-1">${C(e)}${T(e)}</div></td>
            <td class="px-4 py-3 whitespace-nowrap">${w(e)}</td>
            <td class="px-4 py-3">
              <div class="flex justify-end gap-1">
                ${e.hidden_at&&s`<button type="button" class="${c(`secondary`,`sm`)}" data-unhide="${t}">${_(E)}Mở lại</button>`}
                <a href="/stores/menu.html?id=${e.store_id}" class="${c(`secondary`,`sm`)}">${_(N)}Menu</a>
                <a href="/stores/detail.html?id=${e.store_id}&edit=1" class="${c(`ghost`,`icon-sm`)}" aria-label="Sửa ${e.name}" title="Sửa">${_(k)}</a>
                <button type="button" class="${c(`danger-ghost`,`icon-sm`)}" data-delete="${t}" aria-label="Xoá ${e.name}" title="Xoá quán">${_(M)}</button>
              </div>
            </td>
          </tr>`)}</tbody>
      </table>
    </div>

    <ul class="stagger divide-y divide-line md:hidden">${e.items.map((e,t)=>s`<li class="p-4">
        <div class="flex gap-3">
          ${r(e.images?.[0],e.name,`size-16 shrink-0 rounded-2xl`)}
          <div class="min-w-0 flex-1">
            <a href="/stores/detail.html?id=${e.store_id}" class="line-clamp-2 font-display text-base font-bold text-fg">${e.name}</a>
            <p class="mt-1 flex items-start gap-1 text-xs text-muted">${_(O,`mt-px size-3.5`)}<span class="line-clamp-2">${e.address}</span></p>
            ${z(e)}
            <div class="mt-2 flex flex-wrap items-center gap-2 text-xs">${C(e)}${T(e)}</div>
          </div>
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          ${e.hidden_at&&s`<button type="button" class="${c(`secondary`,`sm`)}" data-unhide="${t}">Mở lại</button>`}
          <a href="/stores/menu.html?id=${e.store_id}" class="${c(`primary`,`sm`)}">Menu</a>
          <a href="/stores/detail.html?id=${e.store_id}" class="${c(`secondary`,`sm`)}">Chi tiết</a>
          <button type="button" class="${c(`danger-ghost`,`sm`)}" data-delete="${t}">Xoá</button>
        </div>
      </li>`)}</ul>

    <div class="border-t border-line px-5 py-4 sm:px-6" data-pages></div>`),F.querySelectorAll(`[data-delete]`).forEach(t=>t.addEventListener(`click`,()=>B(e.items[Number(t.dataset.delete)]))),F.querySelectorAll(`[data-unhide]`).forEach(t=>t.addEventListener(`click`,()=>R(e.items[Number(t.dataset.unhide)],t)))}var H=document.getElementById(`claims`);async function U(){let t=e=>s`<div class="px-5 pt-5 sm:px-6 sm:pt-6">
      <h2 class="text-[1.375rem] leading-tight text-fg">Yêu cầu nhận quán${e}</h2>
      <p class="mt-1 text-sm leading-relaxed text-muted">Chủ quán gửi ảnh biển hiệu / giấy phép và số điện thoại để nhận một quán đã có. Duyệt xong họ tự sửa thông tin, ảnh, menu của quán trong app.</p>
    </div>`;u(H,s`${t(``)}<div class="p-5 sm:p-6">${g(`Đang tải yêu cầu nhận quán…`,`py-6`)}</div>`);let i;try{i=await p(`/admin/store-claims`)}catch(t){return e(H,t,U)}u(H,s`${t(` (${i.length})`)}<div class="p-5 sm:p-6">${i.length?s`<ul class="divide-y divide-line">${i.map((e,t)=>s`<li class="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-start lg:justify-between">
              <div class="min-w-0 space-y-2">
                <p class="font-display text-base font-bold text-fg"><a href="/stores/detail.html?id=${e.store_id}" class="hover:underline">${e.store_name}</a> <span class="text-xs font-normal text-muted tabular">#${e.store_id}</span></p>
                <p class="flex items-start gap-1.5 text-sm text-muted">${_(O,`mt-0.5 size-4`)}<span>${e.store_address}</span></p>
                <p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fg">
                  <span class="inline-flex items-center gap-1.5">${_(y)}${e.username} <span class="text-muted">${e.email}</span></span>
                  <span class="inline-flex items-center gap-1.5">${_(A)}${e.phone}</span>
                </p>
                ${e.note&&s`<p class="text-sm leading-relaxed whitespace-pre-line text-fg">${e.note}</p>`}
                ${e.images?.length>0&&s`<ul class="flex flex-wrap gap-2">${e.images.map((e,t)=>s`<li><a href="${e}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${r(e,`Ảnh xác minh ${t+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
                <p class="text-xs text-muted"><time datetime="${e.created_at}">${o(e.created_at)}</time></p>
              </div>
              <div class="flex shrink-0 gap-2">
                <button type="button" class="${c(`danger-ghost`)}" data-reject="${t}">${_(m)}Từ chối</button>
                <button type="button" class="${c(`primary`)}" data-approve="${t}">${_(x)}Duyệt</button>
              </div>
            </li>`)}</ul>`:s`<p class="py-3 text-sm text-muted" role="status">Không có yêu cầu nhận quán đang chờ duyệt.</p>`}</div>`);let l=H.querySelectorAll(`[data-approve], [data-reject]`);H.querySelectorAll(`[data-approve]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=i[Number(e.dataset.approve)];l.forEach(e=>e.disabled=!0),n(e,!0);try{await p(`/admin/store-claims/${t.claim_id}/approve`,{method:`POST`}),v(`${t.username} đã thành chủ quán “${t.store_name}”`),U(),L.load()}catch(t){v(a(t),`danger`),n(e,!1),l.forEach(e=>e.disabled=!1)}})),H.querySelectorAll(`[data-reject]`).forEach(e=>{let t=i[Number(e.dataset.reject)];e.addEventListener(`click`,()=>{let e=d({title:`Từ chối yêu cầu này?`,confirmLabel:`Từ chối`,body:s`<p>Yêu cầu nhận quán “${t.store_name}” của ${t.username} sẽ bị từ chối. Chủ quán thấy lý do trong app và gửi lại được.</p>
          ${f(`reject-reason`,`reason`,`Lý do từ chối`,!1,s`<textarea id="reject-reason" name="reason" rows="3" maxlength="300" placeholder="Vd: ảnh biển hiệu mờ, không đọc được tên quán" class="input"></textarea>`,`Không bắt buộc, tối đa 300 ký tự.`)}`,onConfirm:async()=>{await p(`/admin/store-claims/${t.claim_id}/reject`,{method:`POST`,body:{reason:e.body.querySelector(`textarea`).value.trim()}}),v(`Đã từ chối yêu cầu`),U()}})})})}var W=document.getElementById(`suggestions`);async function G(){let t=e=>s`<div class="px-5 pt-5 sm:px-6 sm:pt-6">
      <h2 class="text-[1.375rem] leading-tight text-fg">Quán đề xuất chờ duyệt${e}</h2>
      <p class="mt-1 text-sm leading-relaxed text-muted">Quán chỉ hiện trong ứng dụng sau khi được duyệt. Duyệt xong có thể sửa thông tin và thêm menu như quán bình thường.</p>
    </div>`;u(W,s`${t(``)}<div class="p-5 sm:p-6">${g(`Đang tải quán đề xuất…`,`py-6`)}</div>`);let l;try{l=await p(`/admin/store-suggestions`)}catch(t){return e(W,t,G)}u(W,s`${t(` (${l.length})`)}<div class="p-5 sm:p-6">${l.length?s`<ul class="divide-y divide-line">${l.map((e,t)=>s`<li class="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-start lg:justify-between">
              <div class="min-w-0 space-y-2">
                <p class="font-display text-base font-bold text-fg">${e.name}</p>
                <p class="flex items-start gap-1.5 text-sm text-muted">${_(O,`mt-0.5 size-4`)}<span>${e.address} · <a href="${i(e.latitude,e.longitude)}" target="_blank" rel="noreferrer noopener" class="inline-flex items-center gap-1 text-primary hover:underline">Xem bản đồ ${_(S,`size-3.5`)}</a></span></p>
                <p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">${C(e)}${e.phone&&s`<span class="inline-flex items-center gap-1.5">${_(A)}${e.phone}</span>`}</p>
                ${e.images.length>0&&s`<ul class="flex flex-wrap gap-2">${e.images.map((t,n)=>s`<li><a href="${t}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${r(t,`${e.name} – ảnh ${n+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
                <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"><span data-author="${t}"></span><time datetime="${e.created_at}">${o(e.created_at)}</time></div>
              </div>
              <div class="flex shrink-0 gap-2">
                <button type="button" class="${c(`danger-ghost`)}" data-reject="${t}">${_(m)}Từ chối</button>
                <button type="button" class="${c(`primary`)}" data-approve="${t}">${_(x)}Duyệt</button>
              </div>
            </li>`)}</ul>`:s`<p class="py-3 text-sm text-muted" role="status">Không có quán đề xuất đang chờ duyệt.</p>`}</div>`),W.querySelectorAll(`[data-author]`).forEach(e=>e.replaceWith(D(l[Number(e.dataset.author)].user_id)));let f=W.querySelectorAll(`[data-approve], [data-reject]`);W.querySelectorAll(`[data-approve]`).forEach(e=>e.addEventListener(`click`,async()=>{f.forEach(e=>e.disabled=!0),n(e,!0);try{let t=await p(`/admin/store-suggestions/${l[Number(e.dataset.approve)].suggestion_id}/approve`,{method:`POST`});v(`Đã thêm quán “${t.name}”`,`success`,{label:`Xem quán`,href:`/stores/detail.html?id=${t.store_id}`}),G(),L.load()}catch(t){v(a(t),`danger`),n(e,!1),f.forEach(e=>e.disabled=!1)}})),W.querySelectorAll(`[data-reject]`).forEach(e=>{let t=l[Number(e.dataset.reject)];e.addEventListener(`click`,()=>d({title:`Từ chối đề nghị này?`,confirmLabel:`Từ chối`,body:`Đề nghị “${t.name}” sẽ bị xoá và không thành quán.`,onConfirm:async()=>{await p(`/admin/store-suggestions/${t.suggestion_id}`,{method:`DELETE`}),v(`Đã từ chối đề nghị`),G()}}))})}Promise.all([U(),G()]).then(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());