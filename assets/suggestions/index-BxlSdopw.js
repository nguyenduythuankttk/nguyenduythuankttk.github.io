import{D as e,F as t,R as n,_ as r,b as i,c as a,f as o,j as s,l as c,lt as l,q as u,s as d,w as f,x as p,z as m}from"../ui-CZqDZ9Lt.js";import{t as h}from"../plus-Dp79k_MV.js";import{n as g}from"../layout-Cvbqif9P.js";import{d as _}from"../widgets-Ca5_2w8w.js";var v=[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}]];g(`suggestions`);var y=document.getElementById(`list`),b=e=>[...new Set(e.filter(Boolean))],x=`sticky right-0 bg-inherit bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px)] p-3`;async function S(){y.children.length||s(y,f(`Đang tải món đề xuất…`));let e;try{e=await u(`/admin/food-suggestions`)}catch(e){return t(y,e,S)}if(s(`#count`,e.length||``),!e.length)return s(y,o({art:`bowl`,title:`Chưa có món đề xuất`}));s(y,i`<div class="relative scroll-pr-40 overflow-x-auto rounded-[inherit]">
      <table class="w-full min-w-[50rem] text-left text-sm [&_td:first-child]:pl-6 [&_td:last-child]:pr-6 [&_th:first-child]:pl-6 [&_th:last-child]:pr-6">
        <thead class="border-b border-line text-[13px] whitespace-nowrap text-muted">
          <tr class="bg-surface">
            <th scope="col" class="p-3 font-medium">#</th>
            <th scope="col" class="p-3 font-medium">Món</th>
            <th scope="col" class="p-3 font-medium">Cách gõ khác</th>
            <th scope="col" class="p-3 font-medium">Số người</th>
            <th scope="col" class="p-3 font-medium">Mô tả</th>
            <th scope="col" class="p-3 font-medium">Ảnh</th>
            <th scope="col" class="p-3 font-medium">Gần nhất</th>
            <th scope="col" class="${x}"><span class="sr-only">Thao tác</span></th>
          </tr>
        </thead>
        <tbody class="stagger divide-y divide-line">${e.map((e,t)=>{let o=b(e.items.map(e=>e.name)).filter(t=>t!==e.name),s=e.items.find(e=>e.description)?.description,c=e.items.flatMap(e=>e.images);return i`<tr class="bg-surface align-top transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--color-ink)_3%,var(--color-surface))]">
            <td class="p-3 text-muted tabular">${t+1}</td>
            <td class="max-w-56 min-w-36 p-3 wrap-anywhere">
              <p class="font-display text-base font-bold text-fg">${e.name}</p>
              <p class="mt-0.5 font-mono text-xs text-muted">${e.key}</p>
            </td>
            <td class="max-w-48 min-w-28 p-3 wrap-anywhere text-muted">${o.length?o.join(`, `):`—`}</td>
            <td class="p-3 whitespace-nowrap">
              <button type="button" class="${a(`ghost`,`sm`,`-ml-2`)}" data-people="${t}" aria-label="Xem ${e.count} đề xuất">${p(v)}${d(e.count,e.count>=3?`primary`:`neutral`)}</button>
            </td>
            <td class="max-w-72 min-w-40 p-3">${s?i`<p class="line-clamp-3 wrap-anywhere text-muted">${s}</p>`:i`<span class="text-muted">—</span>`}</td>
            <td class="p-3">${c.length?i`<div class="flex items-center gap-1.5">
                    <a href="${c[0]}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${n(c[0],`${e.name} – ảnh 1`,`size-12 rounded-tile ring-1 ring-edge`)}</a>
                    ${c.length>1&&i`<span class="text-xs text-muted">+${c.length-1}</span>`}
                  </div>`:i`<span class="text-muted">—</span>`}</td>
            <td class="p-3 whitespace-nowrap text-muted"><time datetime="${e.last_at}">${r(e.last_at)}</time></td>
            <td class="${x}">
              <div class="flex flex-col items-stretch gap-1.5">
                <button type="button" class="${a(`danger-ghost`,`sm`)}" data-dismiss="${t}">${p(l)}Bỏ qua</button>
                <a href="/foods/new.html?suggestion=${encodeURIComponent(e.key)}" class="${a(`primary`,`sm`)}">${p(h)}Thêm món</a>
              </div>
            </td>
          </tr>`})}</tbody>
      </table>
    </div>`),y.querySelectorAll(`[data-people]`).forEach(t=>t.addEventListener(`click`,()=>C(e[Number(t.dataset.people)]))),y.querySelectorAll(`[data-dismiss]`).forEach(t=>{let n=e[Number(t.dataset.dismiss)];t.addEventListener(`click`,()=>c({title:`Bỏ qua đề xuất này?`,confirmLabel:`Bỏ qua`,body:`${n.count} đề xuất “${n.name}” sẽ bị xoá và không thành món.`,onConfirm:async()=>{await u(`/admin/food-suggestions/${encodeURIComponent(n.key)}`,{method:`DELETE`}),m(`Đã bỏ qua “${n.name}”`),S()}}))})}function C(t){e({title:t.name,description:`${t.count} người đề xuất món này`,body:i`<ul class="divide-y divide-line pb-3">${t.items.map((e,t)=>i`<li class="space-y-1.5 py-3 first:pt-0">
        <div class="flex flex-wrap items-center justify-between gap-2 text-sm"><span data-author="${t}"></span><time class="text-xs text-muted" datetime="${e.created_at}">${r(e.created_at)}</time></div>
        <p class="text-sm text-fg">Gõ: “${e.name}”</p>
        ${e.description&&i`<p class="text-sm whitespace-pre-line text-muted">${e.description}</p>`}
        ${e.images.length>0&&i`<ul class="flex flex-wrap gap-2">${e.images.map((e,t)=>i`<li><a href="${e}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${n(e,`Ảnh ${t+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
      </li>`)}</ul>`}).body.querySelectorAll(`[data-author]`).forEach(e=>e.replaceWith(_(t.items[Number(e.dataset.author)].user_id)))}S();