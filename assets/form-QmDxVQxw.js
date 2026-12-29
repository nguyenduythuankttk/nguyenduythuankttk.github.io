import{n as e,t}from"./images-BYbeK-Od.js";import{t as n}from"./locate-fixed-VmLvslF5.js";import{t as r}from"./map-pin-C5yFh6st.js";import{t as i}from"./save-bIvGFop8.js";import{B as a,C as o,I as s,P as c,S as l,T as u,X as d,a as f,b as p,c as m,d as h,dt as g,g as _,j as v,p as y,s as b,t as x,tt as S,u as C,x as w,z as T}from"./ui-B9u3gC8u.js";import{a as E}from"./layout-D02LGLV7.js";var D=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],O=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],k=e=>e.is_open?b(`Đang mở cửa`,`success`):b(`Đã đóng cửa`),A=e=>p`<span class="inline-flex items-center gap-1.5 tabular">${e.open_time} – ${e.close_time}${o(e.open_time,e.close_time)&&p`<span title="mở qua đêm">${w(O,`size-3.5 text-info`)}<span class="sr-only">mở qua đêm</span></span>`}</span>`,j=e=>e.rating_count?p`<span class="inline-flex items-center gap-1 tabular">${w(g,`size-3.5 fill-sun text-ink`)}${e.rating.toFixed(1)}<span class="text-muted">(${e.rating_count})</span></span>`:p`<span class="text-muted">Chưa có đánh giá</span>`,M=/^\+?[\d\s.-]+$/,N=(e,t,n,r)=>p`
  <div class="grid gap-5 px-5 py-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
    <div>
      <h2 class="flex items-center gap-2 text-sm font-semibold text-fg">${w(e,`size-4 text-muted`)}${t}</h2>
      <p class="mt-1 text-xs text-muted">${n}</p>
    </div>
    <div class="space-y-5">${r}</div>
  </div>`;function P(g,{store:b,submitLabel:k,onSubmit:A,onCancel:j}){let P=!b;v(g,p`<form novalidate class="card divide-y divide-line">
      ${N(E,`Thông tin chung`,`Tên và địa chỉ hiển thị trong ứng dụng.`,p`
        ${y(`store-name`,`name`,`Tên quán`,!0,p`<input id="store-name" name="name" maxlength="255" placeholder="Phở Thìn Bờ Hồ" class="input">`)}
        ${y(`store-address`,`address`,`Địa chỉ`,!0,p`<input id="store-address" name="address" maxlength="255" placeholder="13 Lò Đúc, Hai Bà Trưng, Hà Nội" class="input">`)}
        <div class="grid gap-5 sm:grid-cols-2">
          ${y(`store-phone`,`phone`,`Số điện thoại`,!1,p`<input id="store-phone" name="phone" type="tel" inputmode="tel" maxlength="20" placeholder="0901 234 567" class="input">`)}
          ${y(`store-place-id`,`place_id`,`Google Place ID`,!1,p`<input id="store-place-id" name="place_id" maxlength="255" placeholder="ChIJ…" spellcheck="false" class="input font-mono">`,`Mỗi Place ID chỉ dùng cho một quán.`)}
        </div>`)}
      ${N(r,`Vị trí`,`Giúp khách tìm quán gần đây.`,p`
        <div class="grid gap-5 sm:grid-cols-2">
          ${y(`store-lat`,`latitude`,`Vĩ độ`,!0,p`<input id="store-lat" name="latitude" inputmode="decimal" placeholder="21.028511" class="input tabular">`)}
          ${y(`store-lng`,`longitude`,`Kinh độ`,!0,p`<input id="store-lng" name="longitude" inputmode="decimal" placeholder="105.804817" class="input tabular">`)}
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="${m(`secondary`,`sm`)}" data-locate>${w(n)}Dùng vị trí hiện tại</button>
          <a target="_blank" rel="noreferrer noopener" hidden data-map class="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-primary transition-colors duration-200 hover:bg-primary-soft">${w(e)}Kiểm tra trên Google Maps</a>
        </div>`)}
      ${N(D,`Giờ mở cửa`,`Giờ đóng sớm hơn giờ mở được tính sang hôm sau.`,p`
        <div class="grid gap-5 sm:grid-cols-2">
          ${y(`store-open`,`open_time`,`Giờ mở cửa`,!0,p`<input id="store-open" name="open_time" type="time" step="60" class="input tabular">`)}
          ${y(`store-close`,`close_time`,`Giờ đóng cửa`,!0,p`<input id="store-close" name="close_time" type="time" step="60" class="input tabular">`)}
        </div>
        <p class="flex items-center gap-2 text-sm text-info" hidden data-overnight></p>`)}
      ${P&&N(t,`Ảnh quán`,`Không bắt buộc. Ảnh đầu tiên là ảnh bìa.`,y(`store-images`,`images`,`Ảnh`,!1,p`<div data-images></div>`,`JPEG, PNG hoặc WebP, tối đa 5MB mỗi ảnh.`))}
      <div class="px-5 py-4">
        <div class="mb-4 scroll-my-24 empty:hidden" data-form-error></div>
        <div class="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" class="${m()}" data-cancel>Huỷ</button>
          <button type="submit" class="${m(`primary`)}">${w(i)}${k}</button>
        </div>
      </div>
    </form>`);let F=g.querySelector(`form`),I=F.querySelector(`[type=submit]`),L=F.elements;L.name.value=b?.name??``,L.address.value=b?.address??``,L.phone.value=b?.phone??``,L.place_id.value=b?.place_id??``,L.latitude.value=b?String(b.latitude):``,L.longitude.value=b?String(b.longitude):``;let R=[`open_time`,`close_time`].filter(e=>b?.[e]===`24:00`);L.open_time.value=b?.open_time??`07:00`,L.close_time.value=b?.close_time??`22:00`;for(let e of R)L[e].value=`00:00`;let z=()=>{let e=_(F);for(let t of R)e[t]===`00:00`&&(e[t]=`24:00`);return e},B=P?l(F.querySelector(`[data-images]`),{id:`store-images`}):null,V=P?null:a(F,I),H=()=>{let e=z(),t=F.querySelector(`[data-map]`);t.hidden=!!(C(e.latitude,`Vĩ độ`,90)||C(e.longitude,`Kinh độ`,180)),t.href=u(Number(e.latitude),Number(e.longitude));let n=F.querySelector(`[data-overnight]`);n.hidden=!(x.test(e.open_time)&&x.test(e.close_time)&&o(e.open_time,e.close_time)),v(n,p`${w(O)}Quán mở qua đêm: từ ${e.open_time} hôm nay đến ${e.close_time} sáng hôm sau.`)};F.addEventListener(`input`,H),H();let U=F.querySelector(`[data-locate]`);U.addEventListener(`click`,async()=>{c(U,!0);try{let e=await h();L.latitude.value=e.latitude,L.longitude.value=e.longitude,F.dispatchEvent(new Event(`input`))}catch(e){T(e.message,`danger`)}c(U,!1)}),F.querySelector(`[data-cancel]`).addEventListener(`click`,j),F.addEventListener(`submit`,async e=>{if(e.preventDefault(),B?.busy())return;let t=z();if(s(F,{name:t.name?null:`Nhập tên quán`,address:t.address?null:`Nhập địa chỉ`,phone:t.phone&&!M.test(t.phone)?`Số điện thoại chỉ gồm chữ số, dấu +, khoảng trắng, dấu chấm, gạch ngang`:null,latitude:C(t.latitude,`Vĩ độ`,90),longitude:C(t.longitude,`Kinh độ`,180),open_time:x.test(t.open_time)?null:`Chọn giờ mở cửa`,close_time:x.test(t.close_time)?t.close_time===t.open_time?`Giờ đóng cửa phải khác giờ mở cửa`:null:`Chọn giờ đóng cửa`})){v(F.querySelector(`[data-form-error]`),``),c(I,!0);try{await A({...t,image_urls:B?.value??[]})}catch(e){c(I,!1),V?.rebase(``),S(e,409)?s(F,{place_id:e.message}):v(F.querySelector(`[data-form-error]`),f(d(e),`danger`)).scrollIntoView({block:`nearest`})}}})}export{P as i,A as n,j as r,k as t};