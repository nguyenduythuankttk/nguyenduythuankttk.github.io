import{D as e,F as t,R as n,_ as r,b as i,c as a,f as o,j as s,l as c,q as l,rt as u,s as d,w as f,x as p,z as m}from"../ui-1sYs15KV.js";import{n as h}from"../layout-CWogsemm.js";import{d as g}from"../widgets-DADFvTI2.js";import{t as _}from"../plus-Dp79k_MV.js";var v=[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`}],[`circle`,{cx:`9`,cy:`7`,r:`4`}]];h(`suggestions`);var y=document.getElementById(`list`),b=e=>[...new Set(e.filter(Boolean))];async function x(){y.children.length||s(y,f(`Đang tải món đề xuất…`));let e;try{e=await l(`/admin/food-suggestions`)}catch(e){return t(y,e,x)}if(s(`#count`,e.length||``),!e.length)return s(y,o({art:`bowl`,title:`Chưa có món đề xuất`,description:`Người dùng đề xuất món trong ứng dụng (Menu → Gợi ý món, hoặc khi tìm không ra món).`}));s(y,i`<div class="relative overflow-x-auto">
      <table class="w-full min-w-[50rem] text-left text-sm [&_td:first-child]:pl-6 [&_td:last-child]:pr-6 [&_th:first-child]:pl-6 [&_th:last-child]:pr-6">
        <thead class="border-b border-line text-[13px] whitespace-nowrap text-muted">
          <tr>
            <th scope="col" class="px-4 py-3 font-medium">#</th>
            <th scope="col" class="px-4 py-3 font-medium">Món</th>
            <th scope="col" class="px-4 py-3 font-medium">Cách gõ khác</th>
            <th scope="col" class="px-4 py-3 font-medium">Số người</th>
            <th scope="col" class="px-4 py-3 font-medium">Mô tả</th>
            <th scope="col" class="px-4 py-3 font-medium">Ảnh</th>
            <th scope="col" class="px-4 py-3 font-medium">Gần nhất</th>
            <th scope="col" class="px-4 py-3"><span class="sr-only">Thao tác</span></th>
          </tr>
        </thead>
        <tbody class="stagger divide-y divide-line">${e.map((e,t)=>{let o=b(e.items.map(e=>e.name)).filter(t=>t!==e.name),s=e.items.find(e=>e.description)?.description,c=e.items.flatMap(e=>e.images);return i`<tr class="align-top transition-colors duration-200 hover:bg-subtle/45">
            <td class="px-4 py-3 text-muted tabular">${t+1}</td>
            <td class="max-w-56 px-4 py-3">
              <p class="font-display text-base font-bold text-fg">${e.name}</p>
              <p class="mt-0.5 font-mono text-xs text-muted">${e.key}</p>
            </td>
            <td class="max-w-48 min-w-28 px-4 py-3 text-muted">${o.length?o.join(`, `):`—`}</td>
            <td class="px-4 py-3 whitespace-nowrap">
              <button type="button" class="${a(`ghost`,`sm`,`-ml-2`)}" data-people="${t}" aria-label="Xem ${e.count} đề xuất">${p(v)}${d(e.count,e.count>=3?`primary`:`neutral`)}</button>
            </td>
            <td class="max-w-72 min-w-40 px-4 py-3">${s?i`<p class="line-clamp-3 text-muted">${s}</p>`:i`<span class="text-muted">—</span>`}</td>
            <td class="px-4 py-3">${c.length?i`<ul class="flex gap-1.5">${c.slice(0,3).map((t,r)=>i`<li><a href="${t}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${n(t,`${e.name} – ảnh ${r+1}`,`size-12 rounded-tile ring-1 ring-edge`)}</a></li>`)}${c.length>3&&i`<li class="grid size-12 place-items-center rounded-tile bg-subtle text-xs text-muted">+${c.length-3}</li>`}</ul>`:i`<span class="text-muted">—</span>`}</td>
            <td class="px-4 py-3 whitespace-nowrap text-muted"><time datetime="${e.last_at}">${r(e.last_at)}</time></td>
            <td class="px-4 py-3">
              <div class="flex flex-col items-stretch gap-1.5">
                <button type="button" class="${a(`danger-ghost`,`sm`)}" data-dismiss="${t}">${p(u)}Bỏ qua</button>
                <a href="/foods/new.html?suggestion=${encodeURIComponent(e.key)}" class="${a(`primary`,`sm`)}">${p(_)}Thêm món</a>
              </div>
            </td>
          </tr>`})}</tbody>
      </table>
    </div>`),y.querySelectorAll(`[data-people]`).forEach(t=>t.addEventListener(`click`,()=>S(e[Number(t.dataset.people)]))),y.querySelectorAll(`[data-dismiss]`).forEach(t=>{let n=e[Number(t.dataset.dismiss)];t.addEventListener(`click`,()=>c({title:`Bỏ qua đề xuất này?`,confirmLabel:`Bỏ qua`,body:`${n.count} đề xuất “${n.name}” sẽ bị xoá và không thành món.`,onConfirm:async()=>{await l(`/admin/food-suggestions/${encodeURIComponent(n.key)}`,{method:`DELETE`}),m(`Đã bỏ qua “${n.name}”`),x()}}))})}function S(t){e({title:t.name,description:`${t.count} người đề xuất món này`,body:i`<ul class="divide-y divide-line pb-3">${t.items.map((e,t)=>i`<li class="space-y-1.5 py-3 first:pt-0">
        <div class="flex flex-wrap items-center justify-between gap-2 text-sm"><span data-author="${t}"></span><time class="text-xs text-muted" datetime="${e.created_at}">${r(e.created_at)}</time></div>
        <p class="text-sm text-fg">Gõ: “${e.name}”</p>
        ${e.description&&i`<p class="text-sm whitespace-pre-line text-muted">${e.description}</p>`}
        ${e.images.length>0&&i`<ul class="flex flex-wrap gap-2">${e.images.map((e,t)=>i`<li><a href="${e}" target="_blank" rel="noreferrer noopener" class="block rounded-tile">${n(e,`Ảnh ${t+1}`,`size-20 rounded-tile ring-1 ring-edge`)}</a></li>`)}</ul>`}
      </li>`)}</ul>`}).body.querySelectorAll(`[data-author]`).forEach(e=>e.replaceWith(g(t.items[Number(e.dataset.author)].user_id)))}x();