import{b as T}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const i=[{name:"Black and grey headphones",category:"Headphones",price:"$99.90",maxStock:250,threshold:"50%"},{name:"Black and grey laptop",category:"Laptops",price:"$1,499.24",maxStock:200,threshold:"10%"},{name:"Black and grey pro laptop",category:"Laptops",price:"$1,433.95",maxStock:458,threshold:"10%"},{name:"Black and silver headphones",category:"Headphones",price:"$150.99",maxStock:500,threshold:"100%"},{name:"Smartwatch with black strap",category:"Smartwatches",price:"$249.00",maxStock:120,threshold:"25%"}],A="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 42 42"><rect width="42" height="42" fill="#d9dde3"/><rect x="11" y="13" width="20" height="14" rx="2" fill="#8a929c"/><rect x="8" y="28" width="26" height="2" rx="1" fill="#8a929c"/></svg>'),v=(e,t,a,s=!1)=>`<span><input data-checkbox="" class="checkbox${s?" checkbox-intermediate":""}" type="checkbox" title="${t}" id="${e}"${a?' checked=""':""}></span>`,c=(e,t=!1)=>`<th class="sortable" tabindex="0"${t?' style="text-align: right;"':""}>${e}<div class="sortable-icon"></div></th>`,C=(e,t,a)=>`
    <tr class="table-row${a?" table-row-selected":""}">
        <td data-header="">${v(`bulk-row-${t}`,"Select item",a)}</td>
        <td data-header="Name">
            <div data-block="Utilities.AlignCenter" class="OSBlockWidget">
                <div class="vertical-align flex-direction-row">
                    <img data-image="" class="border-radius-soft margin-right-base" alt="${e.name}" src="${A}" style="width: 42px; height: 42px;"><span data-expression="">${e.name}</span>
                </div>
            </div>
        </td>
        <td data-header="Category"><span data-expression="">${e.category}</span></td>
        <td data-header="Price"><div data-container="" style="text-align: right;"><span data-expression="">${e.price}</span></div></td>
        <td data-header="Max Stock"><div data-container="" style="text-align: right;"><span data-expression="">${e.maxStock}</span></div></td>
        <td data-header="Stock Threshold" style="text-align: right;"><span data-expression="">${e.threshold}</span></td>
    </tr>`,B=e=>{const t=e.filter(Boolean).length;return{all:t>0&&t===e.length,some:t>0&&t<e.length}},P=e=>{const{all:t,some:a}=B(e);return`
        <table class="table margin-top-base" role="grid">
            <thead>
                <tr class="table-header">
                    <th class="">${v("bulk-select-all","Select All",t,a)}</th>
                    ${c("Name")}
                    ${c("Category")}
                    ${c("Price",!0)}
                    ${c("Max Stock",!0)}
                    ${c("Stock Threshold",!0)}
                </tr>
            </thead>
            <tbody>
                ${i.map((s,r)=>C(s,r,e[r])).join("")}
            </tbody>
        </table>`},U=(e,t)=>{const{all:a,some:s}=B(t),r=e.querySelector("#bulk-select-all");r.checked=a,r.classList.toggle("checkbox-intermediate",s),e.querySelectorAll("tbody tr").forEach((o,p)=>{o.classList.toggle("table-row-selected",t[p]),o.querySelector("input[data-checkbox]").checked=t[p]})},h=e=>{const t=[...e],a=T(P(t));return a.addEventListener("change",s=>{const r=s.target;if(r.id==="bulk-select-all"){const o=!t.some(Boolean);t.fill(o)}else{const o=Number(r.id.replace("bulk-row-",""));t[o]=r.checked}U(a,t)}),a},O={title:"Widgets/Bulk Actions"},l={render:()=>h([!0,!1,!0,!1,!1])},d={render:()=>h(i.map(()=>!0))},n={render:()=>h(i.map(()=>!1))},R=["PartialSelection","AllSelected","NoneSelected"];var m,g,u,x,k;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => render([true, false, true, false, false])
}`,...(u=(g=l.parameters)==null?void 0:g.docs)==null?void 0:u.source},description:{story:"Two rows selected — the header shows the indeterminate dash and stays unchecked.",...(k=(x=l.parameters)==null?void 0:x.docs)==null?void 0:k.description}}};var b,S,y;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => render(PRODUCTS.map(() => true))
}`,...(y=(S=d.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var $,w,f;n.parameters={...n.parameters,docs:{...($=n.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => render(PRODUCTS.map(() => false))
}`,...(f=(w=n.parameters)==null?void 0:w.docs)==null?void 0:f.source}}};export{d as AllSelected,n as NoneSelected,l as PartialSelection,R as __namedExportsOrder,O as default};
