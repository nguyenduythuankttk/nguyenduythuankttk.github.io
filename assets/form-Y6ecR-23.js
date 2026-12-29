import{t as e}from"./save-bIvGFop8.js";import{B as t,F as n,I as r,L as i,P as a,S as o,X as s,a as c,b as l,c as u,g as d,j as f,p,q as m,tt as h,w as g,x as _}from"./ui-CZqDZ9Lt.js";import{n as v,t as y}from"./dish-code-BB4M4nWZ.js";var b=e=>l`
  <label class="flex min-h-11 cursor-pointer items-start gap-2.5 rounded-tile border border-line px-4 py-2.5">
    <input type="checkbox" id="${e}" name="not_dish" class="mt-1 size-4 shrink-0" aria-describedby="${e}-hint">
    <span class="min-w-0"><span class="block">Không phải món ăn</span>
      <span class="hint block" id="${e}-hint">Nhóm để dạy AI khỏi nhận nhầm, ví dụ đồ điện tử. Khách không thấy nhóm này, quét trúng thì báo “Chưa rõ”.</span></span>
  </label>`;function x(x,{food:S,initial:C,submitLabel:w,onSubmit:T,onCancel:E}){let D=!S,O=S??C;f(x,l`<form novalidate class="space-y-5">
      <div class="grid gap-5 md:grid-cols-2">
        ${p(`food-name`,`name`,`Tên món`,!0,l`<input id="food-name" name="name" maxlength="255" placeholder="Phở bò" class="input">`)}
        ${p(`food-label`,`label`,`Nhãn AI`,!0,l`<input id="food-label" name="label" maxlength="255" placeholder="pho_bo" spellcheck="false" class="input font-mono">`,`Nhãn riêng cho từng món, khớp với AI. Phở bò → pho_bo.`)}
      </div>
      ${p(`food-search-key`,`search_key`,`Từ khoá tìm kiếm`,!0,l`<div data-tags></div>`,`Nhấn Enter hoặc dấu phẩy để thêm.`)}
      ${p(`food-description`,`description`,`Mô tả`,!1,l`<textarea id="food-description" name="description" rows="4" placeholder="Giới thiệu ngắn về món ăn" class="input"></textarea>`)}
      ${b(`food-not-dish`)}
      ${D&&l`
        <fieldset class="space-y-2">
          <legend class="label">Kích cỡ <span class="text-danger">*</span></legend>
          <div data-sizes>${g(`Đang tải kích cỡ…`,`py-6`)}</div>
          <p class="field-error" data-error="sizes" role="alert"></p>
        </fieldset>
        ${p(`food-images`,`images`,`Ảnh món`,!0,l`<div data-images></div>`,`JPEG, PNG hoặc WebP, tối đa 5 MB/ảnh. Ảnh đầu là ảnh bìa.`)}`}
      <div class="scroll-my-24 empty:hidden" data-form-error></div>
      <div class="flex flex-col-reverse gap-2 border-t border-line pt-5 sm:flex-row sm:justify-end">
        <button type="button" class="${u()}" data-cancel>Huỷ</button>
        <button type="submit" class="${u(`primary`)}">${_(e)}${w}</button>
      </div>
    </form>`);let k=x.querySelector(`form`),A=k.querySelector(`[type=submit]`);k.elements.name.value=O?.name??``,k.elements.label.value=O?.label??``,k.elements.description.value=O?.description??``,k.elements.not_dish.checked=!!O?.not_dish;let j=i(k.querySelector(`[data-tags]`),{id:`food-search-key`,value:O?.search_key??[],placeholder:`pho, pho bo, bun pho…`,onChange:()=>P?.update()});k.querySelector(`[data-cancel]`).addEventListener(`click`,E);let M=k.elements.label,N=()=>{M.value=v(M.value,S?.label),P?.update()};M.addEventListener(`blur`,N);let P,F;if(D){F=o(k.querySelector(`[data-images]`),{id:`food-images`,value:C?.image_urls??[]});let e=k.querySelector(`[data-sizes]`);A.disabled=!0;let t=async()=>{f(e,g(`Đang tải kích cỡ…`,`py-6`));try{let t=await m(`/sizes`,{auth:!1});if(!t.length)return f(e,c(`Chưa có kích cỡ nào. Vui lòng thử lại sau.`));f(e,l`<div class="flex flex-wrap gap-3">${t.map(e=>l`<label class="flex min-h-11 cursor-pointer items-center gap-2 rounded-tile border border-line px-4 py-2"><input type="checkbox" data-size value="${e.code}"><span>${e.code} – ${e.name}</span></label>`)}</div>`),A.disabled=!1}catch(r){n(e,r,t)}};t()}else P=t(k,A,()=>j.value);k.addEventListener(`submit`,async e=>{if(e.preventDefault(),N(),F?.busy())return;let t=d(k),n={name:t.name,label:t.label,search_key:j.value,description:t.description,not_dish:t.not_dish,sizes:[...k.querySelectorAll(`[data-size]:checked`)].map(e=>e.value),image_urls:F?.value??[]};if(r(k,{name:n.name?null:`Nhập tên món`,label:n.label?M.value!==S?.label&&!y(n.label)?`Nhãn phải có chữ cái hoặc chữ số không dấu (a–z, 0–9)`:null:`Nhập nhãn AI`,search_key:n.search_key.length?null:`Thêm ít nhất 1 từ khoá tìm kiếm`,description:n.description.length>2e4?`Mô tả tối đa 20.000 ký tự`:null,sizes:D&&!n.sizes.length?`Chọn ít nhất 1 kích cỡ`:null,images:D&&!n.image_urls.length?`Thêm ít nhất 1 ảnh cho món`:null})){f(k.querySelector(`[data-form-error]`),``),a(A,!0);try{await T(n)}catch(e){a(A,!1),P?.rebase(``),h(e,409)?r(k,{label:e.message}):f(k.querySelector(`[data-form-error]`),c(s(e),`danger`)).scrollIntoView({block:`nearest`})}}})}export{b as n,x as t};