import{t as e}from"./locate-fixed-VmLvslF5.js";import{t}from"./map-pin-C5yFh6st.js";import{t as n}from"./save-bIvGFop8.js";import{B as r,C as i,I as a,P as o,S as s,T as c,X as l,a as u,b as d,c as f,d as p,et as m,g as h,j as g,ot as _,p as v,s as y,t as b,u as x,x as S,z as C}from"./ui-C7sNaqKP.js";import{a as w}from"./layout-CBeBNjfE.js";var T=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],E=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],D=[[`path`,{d:`m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16`}],[`path`,{d:`M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2`}],[`circle`,{cx:`13`,cy:`7`,r:`1`,fill:`currentColor`}],[`rect`,{x:`8`,y:`2`,width:`14`,height:`14`,rx:`2`}]],O=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],k=e=>e.is_open?y(`Đang mở cửa`,`success`):y(`Đã đóng cửa`),A=e=>d`<span class="inline-flex items-center gap-1.5 tabular">${e.open_time} – ${e.close_time}${i(e.open_time,e.close_time)&&d`<span title="mở qua đêm">${S(O,`size-3.5 text-info`)}<span class="sr-only">mở qua đêm</span></span>`}</span>`,j=e=>e.rating_count?d`<span class="inline-flex items-center gap-1 tabular">${S(_,`size-3.5 fill-sun text-ink`)}${e.rating.toFixed(1)}<span class="text-muted">(${e.rating_count})</span></span>`:d`<span class="text-muted">Chưa có đánh giá</span>`,M=/^\+?[\d\s.-]+$/,N=(e,t,n,r)=>d`
  <div class="grid gap-5 px-5 py-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
    <div>
      <h2 class="flex items-center gap-2 text-sm font-semibold text-fg">${S(e,`size-4 text-muted`)}${t}</h2>
      <p class="mt-1 text-xs text-muted">${n}</p>
    </div>
    <div class="space-y-5">${r}</div>
  </div>`;function P(_,{store:y,submitLabel:k,onSubmit:A,onCancel:j}){let P=!y;g(_,d`<form novalidate class="card divide-y divide-line">
      <div class="px-5 pt-5 empty:hidden" data-form-error></div>
      ${N(w,`Thông tin chung`,`Tên và địa chỉ hiển thị trong ứng dụng.`,d`
        ${v(`store-name`,`name`,`Tên quán`,!0,d`<input id="store-name" name="name" maxlength="255" placeholder="Phở Thìn Bờ Hồ" class="input">`)}
        ${v(`store-address`,`address`,`Địa chỉ`,!0,d`<input id="store-address" name="address" maxlength="255" placeholder="13 Lò Đúc, Hai Bà Trưng, Hà Nội" class="input">`)}
        <div class="grid gap-5 sm:grid-cols-2">
          ${v(`store-phone`,`phone`,`Số điện thoại`,!1,d`<input id="store-phone" name="phone" type="tel" inputmode="tel" maxlength="20" placeholder="0901 234 567" class="input">`)}
          ${v(`store-place-id`,`place_id`,`Google Place ID`,!1,d`<input id="store-place-id" name="place_id" maxlength="255" placeholder="ChIJ…" spellcheck="false" class="input font-mono">`,`Mỗi Place ID chỉ dùng cho một quán.`)}
        </div>`)}
      ${N(t,`Vị trí`,`Giúp khách tìm quán gần đây.`,d`
        <div class="grid gap-5 sm:grid-cols-2">
          ${v(`store-lat`,`latitude`,`Vĩ độ`,!0,d`<input id="store-lat" name="latitude" inputmode="decimal" placeholder="21.028511" class="input tabular">`)}
          ${v(`store-lng`,`longitude`,`Kinh độ`,!0,d`<input id="store-lng" name="longitude" inputmode="decimal" placeholder="105.804817" class="input tabular">`)}
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="${f(`secondary`,`sm`)}" data-locate>${S(e)}Dùng vị trí hiện tại</button>
          <a target="_blank" rel="noreferrer noopener" hidden data-map class="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium text-primary transition-colors duration-200 hover:bg-primary-soft">${S(E)}Kiểm tra trên Google Maps</a>
        </div>`)}
      ${N(T,`Giờ mở cửa`,`Giờ đóng sớm hơn giờ mở được tính sang hôm sau.`,d`
        <div class="grid gap-5 sm:grid-cols-2">
          ${v(`store-open`,`open_time`,`Giờ mở cửa`,!0,d`<input id="store-open" name="open_time" type="time" step="60" class="input tabular">`)}
          ${v(`store-close`,`close_time`,`Giờ đóng cửa`,!0,d`<input id="store-close" name="close_time" type="time" step="60" class="input tabular">`)}
        </div>
        <p class="flex items-center gap-2 text-sm text-info" hidden data-overnight></p>`)}
      ${P&&N(D,`Ảnh quán`,`Không bắt buộc. Ảnh đầu tiên là ảnh bìa.`,v(`store-images`,`images`,`Ảnh`,!1,d`<div data-images></div>`,`JPEG, PNG hoặc WebP, tối đa 5MB mỗi ảnh.`))}
      <div class="flex flex-col-reverse gap-2 px-5 py-4 sm:flex-row sm:justify-end">
        <button type="button" class="${f()}" data-cancel>Huỷ</button>
        <button type="submit" class="${f(`primary`)}">${S(n)}${k}</button>
      </div>
    </form>`);let F=_.querySelector(`form`),I=F.querySelector(`[type=submit]`),L=F.elements;L.name.value=y?.name??``,L.address.value=y?.address??``,L.phone.value=y?.phone??``,L.place_id.value=y?.place_id??``,L.latitude.value=y?String(y.latitude):``,L.longitude.value=y?String(y.longitude):``,L.open_time.value=y?.open_time??`07:00`,L.close_time.value=y?.close_time??`22:00`;let R=P?s(F.querySelector(`[data-images]`),{id:`store-images`}):null,z=P?null:r(F,I),B=()=>{let e=h(F),t=F.querySelector(`[data-map]`);t.hidden=!!(x(e.latitude,`Vĩ độ`,90)||x(e.longitude,`Kinh độ`,180)),t.href=c(Number(e.latitude),Number(e.longitude));let n=F.querySelector(`[data-overnight]`);n.hidden=!(b.test(e.open_time)&&b.test(e.close_time)&&i(e.open_time,e.close_time)),g(n,d`${S(O)}Quán mở qua đêm: từ ${e.open_time} hôm nay đến ${e.close_time} sáng hôm sau.`)};F.addEventListener(`input`,B),B();let V=F.querySelector(`[data-locate]`);V.addEventListener(`click`,async()=>{o(V,!0);try{let e=await p();L.latitude.value=e.latitude,L.longitude.value=e.longitude,F.dispatchEvent(new Event(`input`))}catch(e){C(e.message,`danger`)}o(V,!1)}),F.querySelector(`[data-cancel]`).addEventListener(`click`,j),F.addEventListener(`submit`,async e=>{e.preventDefault();let t=h(F);if(a(F,{name:t.name?null:`Nhập tên quán`,address:t.address?null:`Nhập địa chỉ`,phone:t.phone&&!M.test(t.phone)?`Số điện thoại chỉ gồm chữ số, dấu +, khoảng trắng, dấu chấm, gạch ngang`:null,latitude:x(t.latitude,`Vĩ độ`,90),longitude:x(t.longitude,`Kinh độ`,180),open_time:b.test(t.open_time)?null:`Chọn giờ mở cửa`,close_time:b.test(t.close_time)?t.close_time===t.open_time?`Giờ đóng cửa phải khác giờ mở cửa`:null:`Chọn giờ đóng cửa`})&&!R?.uploading){g(F.querySelector(`[data-form-error]`),``),o(I,!0);try{await A({...t,image_urls:R?.value??[]})}catch(e){m(e,409)?a(F,{place_id:e.message}):g(F.querySelector(`[data-form-error]`),u(l(e),`danger`))}o(I,!1),z?.update()}})}export{E as a,P as i,A as n,j as r,k as t};