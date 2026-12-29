import{F as e,O as t,_ as n,b as r,f as i,j as a,q as o,s,w as c}from"../ui-B9u3gC8u.js";import{n as l}from"../layout-D02LGLV7.js";l(`audit`);var u=50,d=document.getElementById(`list`),f=document.getElementById(`actor`),p=1,m=e=>e<400?s(`Thành công`,`success`):e<500?s(`Bị từ chối (${e})`,`warning`):s(`Lỗi (${e})`,`danger`);async function h(){a(d,c(`Đang tải nhật ký…`));let s;try{s=await o(`/admin/audit-logs`,{query:{actor_id:f.value||void 0,page:p,size:u}})}catch(t){return e(d,t,h)}if(!s.items.length)return a(d,i({art:`search`,title:`Chưa có thao tác nào`,description:`Thao tác của tài khoản quản trị sẽ hiện ở đây.`}));a(d,r`<div class="overflow-x-auto">
      <table class="w-full text-left text-sm [&_td:first-child]:pl-6 [&_td:last-child]:pr-6 [&_th:first-child]:pl-6 [&_th:last-child]:pr-6">
        <thead class="border-b border-line text-[13px] whitespace-nowrap text-muted">
          <tr>${[`Lúc`,`Người thực hiện`,`Thao tác`,`Kết quả`,`Địa chỉ IP`].map(e=>r`<th scope="col" class="px-4 py-3 font-medium">${e}</th>`)}</tr>
        </thead>
        <tbody class="divide-y divide-line">${s.items.map(e=>r`<tr>
            <td class="px-4 py-3 whitespace-nowrap text-muted tabular"><time datetime="${e.created_at}">${n(e.created_at)}</time></td>
            <td class="px-4 py-3 text-fg"><span class="block max-w-44 truncate" title="${e.username}">${e.username||`Tài khoản đã xoá`}</span><span class="block font-mono text-xs text-muted" title="Mã tài khoản ${e.actor_id}">${e.actor_id.slice(0,8)}</span></td>
            <td class="min-w-60 px-4 py-3 font-mono text-xs wrap-anywhere text-fg">${e.method} ${e.path.replace(/^\/api\/v1/,``)}${e.detail&&r`<span class="mt-0.5 block font-sans text-muted">${e.detail}</span>`}</td>
            <td class="px-4 py-3">${m(e.status)}</td>
            <td class="px-4 py-3 font-mono text-xs whitespace-nowrap text-muted">${e.ip}</td>
          </tr>`)}</tbody>
      </table>
    </div>
    <div class="border-t border-line px-5 py-4 sm:px-6" data-pages></div>`),t(d.querySelector(`[data-pages]`),{page:p,pageSize:u,total:s.total,onChange:e=>(p=e,h())})}f.addEventListener(`change`,()=>(p=1,h())),o(`/admin/admins`).then(e=>f.append(...e.map(e=>new Option(e.username,e.user_id))),()=>{}),h();