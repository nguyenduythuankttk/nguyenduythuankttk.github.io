import{F as e,N as t,P as n,R as r,T as i,X as a,_ as o,b as s,c,f as l,j as u,l as d,lt as f,p,q as m,s as h,w as g,x as _,z as v}from"../ui-CZqDZ9Lt.js";import{t as y}from"../check-BSYQwjAk.js";import{t as b}from"../eye-p1e7Basr.js";import{t as x}from"../eye-off-CbYnkmXi.js";import{n as S}from"../images-BYbeK-Od.js";import{t as C}from"../map-pin-C5yFh6st.js";import{t as w}from"../pencil-omwDPJMA.js";import{t as T}from"../phone-CmShX13n.js";import{t as E}from"../plus-Dp79k_MV.js";import{t as D}from"../trash-CGsQOX3d.js";import{i as O,n as k}from"../layout-Cvbqif9P.js";import{t as A}from"../utensils-crossed-C37YfvgG.js";import{n as j,r as M,t as N}from"../form-BHv6HODw.js";import{d as P}from"../widgets-Ca5_2w8w.js";var{placed:F}=k(`stores`);for(let e of[`wheel`,`pointerdown`,`keydown`])addEventListener(e,()=>F=!0,{once:!0,passive:!0});var I=10,L=document.getElementById(`list`),R=document.getElementById(`only-hidden`),z=document.getElementById(`only-low`),B=new URLSearchParams(location.search);z.checked=B.has(`low`),R.checked=!z.checked&&B.has(`hidden`);var V=t({list:L,search:document.getElementById(`search`),status:document.getElementById(`status`),unit:`quán`,pageSize:I,loadingLabel:`Đang tải danh sách quán…`,filters:()=>z.checked?{low:`1`}:R.checked?{hidden:`1`}:{},fetch:({q:e,page:t})=>m(`/admin/stores`,{query:{q:e,page:t,size:I,hidden:R.checked||void 0,low_rated:z.checked||void 0}}),draw:function(e,t){e.items.length?(u(L,s`<div class="hidden overflow-x-auto md:block">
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
                  ${W(e)}
                </span>
              </a>
            </td>
            <td class="px-4 py-3 whitespace-nowrap"><div class="flex flex-col items-start gap-1">${j(e)}${N(e)}</div></td>
            <td class="px-4 py-3 whitespace-nowrap">${M(e)}</td>
            <td class="px-4 py-3">
              <div class="flex justify-end gap-1">
                ${G(e,t)}
                <a href="/stores/menu.html?id=${e.store_id}" class="${c(`secondary`,`sm`)}">${_(A)}Menu</a>
                <a href="/stores/detail.html?id=${e.store_id}&edit=1" class="${c(`ghost`,`icon-sm`)}" aria-label="Sửa ${e.name}" title="Sửa">${_(w)}</a>
                <button type="button" class="${c(`danger-ghost`,`icon-sm`)}" data-delete="${t}" aria-label="Xoá ${e.name}" title="Xoá quán">${_(D)}</button>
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
            <p class="mt-1 flex items-start gap-1 text-xs text-muted">${_(C,`mt-px size-3.5`)}<span class="line-clamp-2">${e.address}</span></p>
            ${W(e)}
            <div class="mt-2 flex flex-wrap items-center gap-2 text-xs">${j(e)}${N(e)}</div>
          </div>
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          ${G(e,t)}
          <a href="/stores/menu.html?id=${e.store_id}" class="${c(`primary`,`sm`)}">Menu</a>
          <a href="/stores/detail.html?id=${e.store_id}" class="${c(`secondary`,`sm`)}">Chi tiết</a>
          <button type="button" class="${c(`danger-ghost`,`sm`)}" data-delete="${t}">Xoá</button>
        </div>
      </li>`)}</ul>

    <div class="border-t border-line px-5 py-4 sm:px-6" data-pages></div>`),L.querySelectorAll(`[data-delete]`).forEach(t=>t.addEventListener(`click`,()=>K(e.items[Number(t.dataset.delete)]))),L.querySelectorAll(`[data-hide]`).forEach(t=>t.addEventListener(`click`,()=>H(e.items[Number(t.dataset.hide)]))),L.querySelectorAll(`[data-unhide]`).forEach(t=>t.addEventListener(`click`,()=>U(e.items[Number(t.dataset.unhide)],t)))):(u(L,t?l({art:`search`,title:`Không có quán phù hợp`,description:`Không tìm thấy quán nào có tên hoặc địa chỉ chứa “${t}”.`,action:s`<button type="button" class="${c()}" data-clear>Xoá từ khoá</button>`}):R.checked?l({art:`search`,title:`Không có quán nào đang bị ẩn`,description:`Quán bị ẩn không hiện trên ứng dụng.`}):z.checked?l({art:`search`,title:`Không có quán nào cần xem`,description:`Quán có từ 10 đánh giá và dưới 3.5 điểm sẽ vào đây để bạn quyết định ẩn hay giữ lại.`}):l({art:`stall`,title:`Chưa có quán nào`,description:`Thêm quán đầu tiên để bắt đầu xây dựng menu.`,action:s`<a href="/stores/new.html" class="${c(`primary`)}">${_(E)}Thêm quán</a>`})),L.querySelector(`[data-clear]`)?.addEventListener(`click`,V.clear))}});for(let[e,t]of[[R,z],[z,R]])e.addEventListener(`change`,()=>{t.checked=!1,V.applyFilters()});var H=e=>d({title:`Ẩn quán?`,confirmLabel:`Ẩn quán`,body:s`<p>Quán <strong class="text-fg">“${e.name}”</strong> sẽ không còn trên bản đồ, tìm kiếm và gợi ý của ứng dụng. Dữ liệu giữ nguyên, mở lại được bất cứ lúc nào.</p>
      <p class="mt-3">Hãy <a href="/stores/detail.html?id=${e.store_id}" class="font-medium text-primary hover:underline">đọc các đánh giá</a> trước: điểm thấp có thể do một nhóm tài khoản cố tình dìm quán.</p>`,onConfirm:async()=>{await m(`/admin/stores/${e.store_id}/hide`,{method:`POST`}),v(`Đã ẩn quán “${e.name}”`),V.load()}}),U=async(e,t)=>{n(t,!0);try{await m(`/admin/stores/${e.store_id}/unhide`,{method:`POST`}),v(`${e.hidden_at?`Đã mở lại`:`Đã giữ lại`} quán “${e.name}”, 30 ngày sau mới xét lại điểm`),V.load()}catch(e){v(a(e),`danger`),n(t,!1)}},W=e=>(e.owner||e.hidden_at)&&s`<span class="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">${e.owner&&s`<span class="inline-flex items-center gap-1" title="${e.owner.email}">${_(O,`size-3.5`)}Chủ quán: ${e.owner.username}</span>`}${e.hidden_at&&h(`Đang ẩn từ ${o(e.hidden_at)}`,`danger`)}</span>`,G=(e,t)=>e.hidden_at?s`<button type="button" class="${c(`secondary`,`sm`)}" data-unhide="${t}">${_(b)}Mở lại</button>`:z.checked&&s`<button type="button" class="${c(`danger-ghost`,`sm`)}" data-hide="${t}">${_(x)}Ẩn quán</button>
      <button type="button" class="${c(`secondary`,`sm`)}" data-unhide="${t}">${_(y)}Giữ lại</button>`,K=e=>d({title:`Xoá quán?`,confirmLabel:`Xoá quán`,body:s`<p>Quán <strong class="text-fg">“${e.name}”</strong> và toàn bộ ảnh của quán sẽ bị xoá vĩnh viễn. Menu của quán cũng bị xoá theo.</p>`,onConfirm:async()=>{await m(`/admin/stores/${e.store_id}`,{method:`DELETE`}),v(`Đã xoá quán “${e.name}”`),V.load()}}),q=document.getElementById(`claims`);async function J(){let t=e=>s`<div class="px-5 pt-5 sm:px-6 sm:pt-6">
      <h2 class="text-[1.375rem] leading-tight text-fg">Yêu cầu nhận quán${e}</h2>
      ${e&&s`<p class="mt-1 text-sm leading-relaxed text-muted">Duyệt để cấp quyền quản lý quán và menu cho người gửi.</p>`}
    </div>`;u(q,s`${t(``)}<div class="p-5 sm:p-6">${g(`Đang tải yêu cầu…`,`py-6`)}</div>`);let i;try{i=await m(`/admin/store-claims`)}catch(t){return e(q,t,J)}if(!i.length)return u(q,s`<h2 class="px-5 py-4 text-lg text-muted sm:px-6">Yêu cầu nhận quán (0)</h2>`);u(q,s`${t(` (${i.length})`)}<div class="p-5 sm:p-6"><ul class="divide-y divide-line">${i.map((e,t)=>s`<li class="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-start lg:justify-between">
          <div class="min-w-0 space-y-2">
            <p class="font-display text-base font-bold text-fg"><a href="/stores/detail.html?id=${e.store_id}" class="hover:underline">${e.store_name}</a> <span class="text-xs font-normal text-muted tabular">#${e.store_id}</span></p>
            <p class="flex items-start gap-1.5 text-sm text-muted">${_(C,`mt-0.5 size-4`)}<span>${e.store_address}</span></p>
            <p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-fg">
              <span class="inline-flex flex-wrap items-center gap-1.5 wrap-anywhere">${_(O)}${e.username} <span class="text-muted">${e.email}</span></span>
              <span class="inline-flex items-center gap-1.5">${_(T)}${e.phone}</span>
            </p>
            ${e.note&&s`<p class="text-sm leading-relaxed whitespace-pre-line text-fg">${e.note}</p>`}
            ${e.images?.length>0&&s`<ul class="flex flex-wrap gap-2">${e.images.map((e,t)=>s`<li><a href="${e}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${r(e,`Ảnh xác minh ${t+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
            <p class="text-xs text-muted"><time datetime="${e.created_at}">${o(e.created_at)}</time></p>
          </div>
          <div class="flex shrink-0 flex-wrap gap-2">
            <button type="button" class="${c(`danger-ghost`)}" data-reject="${t}">${_(f)}Từ chối</button>
            <button type="button" class="${c(`primary`)}" data-approve="${t}">${_(y)}Duyệt</button>
          </div>
        </li>`)}</ul></div>`);let l=q.querySelectorAll(`[data-approve], [data-reject]`);q.querySelectorAll(`[data-approve]`).forEach(e=>e.addEventListener(`click`,async()=>{let t=i[Number(e.dataset.approve)];l.forEach(e=>e.disabled=!0),n(e,!0);try{await m(`/admin/store-claims/${t.claim_id}/approve`,{method:`POST`}),v(`${t.username} đã thành chủ quán “${t.store_name}”`),J(),V.load()}catch(t){v(a(t),`danger`),n(e,!1),l.forEach(e=>e.disabled=!1)}})),q.querySelectorAll(`[data-reject]`).forEach(e=>{let t=i[Number(e.dataset.reject)];e.addEventListener(`click`,()=>{let e=d({title:`Từ chối yêu cầu này?`,confirmLabel:`Từ chối`,body:s`<p>Yêu cầu nhận quán “${t.store_name}” của ${t.username} sẽ bị từ chối. Chủ quán thấy lý do trong app và gửi lại được.</p>
          ${p(`reject-reason`,`reason`,`Lý do từ chối`,!1,s`<textarea id="reject-reason" name="reason" rows="3" maxlength="300" placeholder="Vd: ảnh biển hiệu mờ, không đọc được tên quán" class="input"></textarea>`,`Không bắt buộc, tối đa 300 ký tự.`)}`,onConfirm:async()=>{await m(`/admin/store-claims/${t.claim_id}/reject`,{method:`POST`,body:{reason:e.body.querySelector(`textarea`).value.trim()}}),v(`Đã từ chối yêu cầu`),J()}})})})}var Y=document.getElementById(`suggestions`);async function X(){let t=e=>s`<div class="px-5 pt-5 sm:px-6 sm:pt-6">
      <h2 class="text-[1.375rem] leading-tight text-fg">Quán đề xuất${e}</h2>
      ${e&&s`<p class="mt-1 text-sm leading-relaxed text-muted">Quán sẽ hiện trên ứng dụng sau khi duyệt.</p>`}
    </div>`;u(Y,s`${t(``)}<div class="p-5 sm:p-6">${g(`Đang tải quán đề xuất…`,`py-6`)}</div>`);let l;try{l=await m(`/admin/store-suggestions`)}catch(t){return e(Y,t,X)}if(!l.length)return u(Y,s`<h2 class="px-5 py-4 text-lg text-muted sm:px-6">Quán đề xuất (0)</h2>`);u(Y,s`${t(` (${l.length})`)}<div class="p-5 sm:p-6"><ul class="divide-y divide-line">${l.map((e,t)=>s`<li class="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 lg:flex-row lg:items-start lg:justify-between">
          <div class="min-w-0 space-y-2">
            <p class="font-display text-base font-bold text-fg">${e.name}</p>
            <p class="flex items-start gap-1.5 text-sm text-muted">${_(C,`mt-0.5 size-4`)}<span>${e.address} · <a href="${i(e.latitude,e.longitude)}" target="_blank" rel="noreferrer noopener" class="inline-flex items-center gap-1 text-primary hover:underline">Xem bản đồ ${_(S,`size-3.5`)}</a></span></p>
            <p class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">${j(e)}${e.phone&&s`<span class="inline-flex items-center gap-1.5">${_(T)}${e.phone}</span>`}</p>
            ${e.images.length>0&&s`<ul class="flex flex-wrap gap-2">${e.images.map((t,n)=>s`<li><a href="${t}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${r(t,`${e.name} – ảnh ${n+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"><span data-author="${t}"></span><time datetime="${e.created_at}">${o(e.created_at)}</time></div>
          </div>
          <div class="flex shrink-0 flex-wrap gap-2">
            <button type="button" class="${c(`danger-ghost`)}" data-reject="${t}">${_(f)}Từ chối</button>
            <button type="button" class="${c(`primary`)}" data-approve="${t}">${_(y)}Duyệt</button>
          </div>
        </li>`)}</ul></div>`),Y.querySelectorAll(`[data-author]`).forEach(e=>e.replaceWith(P(l[Number(e.dataset.author)].user_id)));let p=Y.querySelectorAll(`[data-approve], [data-reject]`);Y.querySelectorAll(`[data-approve]`).forEach(e=>e.addEventListener(`click`,async()=>{p.forEach(e=>e.disabled=!0),n(e,!0);try{let t=await m(`/admin/store-suggestions/${l[Number(e.dataset.approve)].suggestion_id}/approve`,{method:`POST`});v(`Đã thêm quán “${t.name}”`,`success`,{label:`Xem quán`,href:`/stores/detail.html?id=${t.store_id}`}),X(),V.load()}catch(t){v(a(t),`danger`),n(e,!1),p.forEach(e=>e.disabled=!1)}})),Y.querySelectorAll(`[data-reject]`).forEach(e=>{let t=l[Number(e.dataset.reject)];e.addEventListener(`click`,()=>d({title:`Từ chối đề nghị này?`,confirmLabel:`Từ chối`,body:`Đề nghị “${t.name}” sẽ bị xoá và không thành quán.`,onConfirm:async()=>{await m(`/admin/store-suggestions/${t.suggestion_id}`,{method:`DELETE`}),v(`Đã từ chối đề nghị`),X()}}))})}Promise.all([J(),X()]).then(()=>F||document.getElementById(location.hash.slice(1))?.scrollIntoView());