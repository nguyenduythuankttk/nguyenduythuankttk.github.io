import{B as e,C as t,I as n,P as r,S as i,T as a,X as o,a as s,at as c,b as l,c as u,d,et as f,g as p,j as m,p as h,s as g,t as _,u as v,x as y,z as b}from"./ui-1sYs15KV.js";import{a as x}from"./layout-CWogsemm.js";import{t as S}from"./locate-fixed-VmLvslF5.js";import{t as C}from"./map-pin-C5yFh6st.js";import{t as w}from"./save-bIvGFop8.js";var T=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],E=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],D=[[`path`,{d:`m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16`}],[`path`,{d:`M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2`}],[`circle`,{cx:`13`,cy:`7`,r:`1`,fill:`currentColor`}],[`rect`,{x:`8`,y:`2`,width:`14`,height:`14`,rx:`2`}]],O=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],k=e=>e.is_open?g(`Đang mở cửa`,`success`):g(`Đã đóng cửa`),A=e=>l`<span class="inline-flex items-center gap-1.5 tabular">${e.open_time} – ${e.close_time}${t(e.open_time,e.close_time)&&l`<span title="mở qua đêm">${y(O,`size-3.5 text-info`)}<span class="sr-only">mở qua đêm</span></span>`}</span>`,j=e=>e.rating_count?l`<span class="inline-flex items-center gap-1 tabular">${y(c,`size-3.5 fill-sun text-ink`)}${e.rating.toFixed(1)}<span class="text-muted">(${e.rating_count})</span></span>`:l`<span class="text-muted">Chưa có đánh giá</span>`,M=/^\+?[\d\s.-]+$/,N=(e,t,n,r)=>l`
  <div class="grid gap-5 px-5 py-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
    <div>
      <h2 class="flex items-center gap-2 text-sm font-semibold text-fg">${y(e,`size-4 text-muted`)}${t}</h2>
      <p class="mt-1 text-xs text-muted">${n}</p>
    </div>
    <div class="space-y-5">${r}</div>
  </div>`;function P(c,{store:g,submitLabel:k,onSubmit:A,onCancel:j}){let P=!g;m(c,l`<form novalidate class="card divide-y divide-line">
      <div class="px-5 pt-5 empty:hidden" data-form-error></div>
      ${N(x,`Thông tin chung`,`Tên và địa chỉ hiển thị trong ứng dụng.`,l`
        ${h(`store-name`,`name`,`Tên quán`,!0,l`<input id="store-name" name="name" maxlength="255" placeholder="Phở Thìn Bờ Hồ" class="input">`)}
        ${h(`store-address`,`address`,`Địa chỉ`,!0,l`<input id="store-address" name="address" maxlength="255" placeholder="13 Lò Đúc, Hai Bà Trưng, Hà Nội" class="input">`)}
        <div class="grid gap-5 sm:grid-cols-2">
          ${h(`store-phone`,`phone`,`Số điện thoại`,!1,l`<input id="store-phone" name="phone" type="tel" inputmode="tel" maxlength="20" placeholder="0901 234 567" class="input">`)}
          ${h(`store-place-id`,`place_id`,`Google Place ID`,!1,l`<input id="store-place-id" name="place_id" maxlength="255" placeholder="ChIJ…" spellcheck="false" class="input font-mono">`,`Không bắt buộc. Mỗi Place ID chỉ gắn với một quán.`)}
        </div>`)}
      ${N(C,`Vị trí`,`Toạ độ dùng để tìm quán gần người dùng.`,l`
        <div class="grid gap-5 sm:grid-cols-2">
          ${h(`store-lat`,`latitude`,`Vĩ độ (latitude)`,!0,l`<input id="store-lat" name="latitude" inputmode="decimal" placeholder="21.028511" class="input tabular">`)}
          ${h(`store-lng`,`longitude`,`Kinh độ (longitude)`,!0,l`<input id="store-lng" name="longitude" inputmode="decimal" placeholder="105.804817" class="input tabular">`)}
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="${u(`secondary`,`sm`)}" data-locate>${y(S)}Dùng vị trí hiện tại</button>
          <a target="_blank" rel="noreferrer noopener" hidden data-map class="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-primary transition-colors duration-200 hover:bg-primary-soft">${y(E)}Kiểm tra trên Google Maps</a>
        </div>`)}
      ${N(T,`Giờ mở cửa`,`Giờ đóng cửa sớm hơn giờ mở cửa nghĩa là quán mở qua đêm.`,l`
        <div class="grid gap-5 sm:grid-cols-2">
          ${h(`store-open`,`open_time`,`Giờ mở cửa`,!0,l`<input id="store-open" name="open_time" type="time" step="60" class="input tabular">`)}
          ${h(`store-close`,`close_time`,`Giờ đóng cửa`,!0,l`<input id="store-close" name="close_time" type="time" step="60" class="input tabular">`)}
        </div>
        <p class="flex items-center gap-2 text-sm text-info" hidden data-overnight></p>`)}
      ${P&&N(D,`Ảnh quán`,`Không bắt buộc. Ảnh đầu tiên là ảnh bìa.`,h(`store-images`,`images`,`Ảnh`,!1,l`<div data-images></div>`,`JPEG, PNG hoặc WebP, tối đa 5MB mỗi ảnh.`))}
      <div class="flex flex-col-reverse gap-2 px-5 py-4 sm:flex-row sm:justify-end">
        <button type="button" class="${u()}" data-cancel>Huỷ</button>
        <button type="submit" class="${u(`primary`)}">${y(w)}${k}</button>
      </div>
    </form>`);let F=c.querySelector(`form`),I=F.querySelector(`[type=submit]`),L=F.elements;L.name.value=g?.name??``,L.address.value=g?.address??``,L.phone.value=g?.phone??``,L.place_id.value=g?.place_id??``,L.latitude.value=g?String(g.latitude):``,L.longitude.value=g?String(g.longitude):``,L.open_time.value=g?.open_time??`07:00`,L.close_time.value=g?.close_time??`22:00`;let R=P?i(F.querySelector(`[data-images]`),{id:`store-images`}):null,z=P?null:e(F,I),B=()=>{let e=p(F),n=F.querySelector(`[data-map]`);n.hidden=!!(v(e.latitude,`Vĩ độ`,90)||v(e.longitude,`Kinh độ`,180)),n.href=a(Number(e.latitude),Number(e.longitude));let r=F.querySelector(`[data-overnight]`);r.hidden=!(_.test(e.open_time)&&_.test(e.close_time)&&t(e.open_time,e.close_time)),m(r,l`${y(O)}Quán mở qua đêm: từ ${e.open_time} hôm nay đến ${e.close_time} sáng hôm sau.`)};F.addEventListener(`input`,B),B();let V=F.querySelector(`[data-locate]`);V.addEventListener(`click`,async()=>{r(V,!0);try{let e=await d();L.latitude.value=e.latitude,L.longitude.value=e.longitude,F.dispatchEvent(new Event(`input`))}catch(e){b(e.message,`danger`)}r(V,!1)}),F.querySelector(`[data-cancel]`).addEventListener(`click`,j),F.addEventListener(`submit`,async e=>{e.preventDefault();let t=p(F);if(n(F,{name:t.name?null:`Nhập tên quán`,address:t.address?null:`Nhập địa chỉ`,phone:t.phone&&!M.test(t.phone)?`Số điện thoại chỉ gồm chữ số, dấu +, khoảng trắng, dấu chấm, gạch ngang`:null,latitude:v(t.latitude,`Vĩ độ`,90),longitude:v(t.longitude,`Kinh độ`,180),open_time:_.test(t.open_time)?null:`Chọn giờ mở cửa`,close_time:_.test(t.close_time)?t.close_time===t.open_time?`Giờ đóng cửa phải khác giờ mở cửa`:null:`Chọn giờ đóng cửa`})&&!R?.uploading){m(F.querySelector(`[data-form-error]`),``),r(I,!0);try{await A({...t,image_urls:R?.value??[]})}catch(e){f(e,409)?n(F,{place_id:e.message}):m(F.querySelector(`[data-form-error]`),s(o(e),`danger`))}r(I,!1),z?.update()}})}export{E as a,P as i,A as n,j as r,k as t};