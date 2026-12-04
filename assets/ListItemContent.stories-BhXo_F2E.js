import{b as d}from"./iframe-C-L5kejL.js";import{e as y,c as f}from"./lowcode-DSD-55wB.js";const $={title:"Patterns/Content/List Item Content",parameters:{docs:{description:{component:`List Item Content — the \`ListItemContent\` block from the OutSystemsUI library OML:\r
a content layout with left / center / right regions that lives *inside* a List Item\r
widget, which in turn lives in a List widget. The story renders that composition\r
(the List and List Item wrappers are the platform widgets' DOM) so the block is\r
shown in the only context where it makes sense; Widgets/List shows a full list.\r

Controls mirror the low-code input parameters of the block:\r
  ExtendedClass → extra classes on the \`.list-item-content\` root\r
Class mappings from src/scss/04-patterns/02-content/_list-item-content.scss.`}}}};function C(t,e,n,l){return`
        <div data-list-item class="list-item">
            <div class="${f("list-item-content",t)}">
                <div class="list-item-content-left">
                    <div class="avatar avatar-medium border-radius-rounded background-indigo" role="img" aria-label="user initials, ${l}">
                        <span class="OSFillParent">${l}</span>
                    </div>
                </div>
                <div class="list-item-content-center">
                    <div class="list-item-content-title">${e}</div>
                    <div class="list-item-content-text">${n}</div>
                </div>
                <div class="list-item-content-right"><i class="icon ph ph-caret-right" aria-hidden="true"></i></div>
            </div>
        </div>`}const s={args:{extendedClass:""},argTypes:{extendedClass:y},render:({extendedClass:t})=>d(`
            <div data-list="" class="list list-group" style="max-width:420px;">
                ${C(t,"Jane Doe","Product designer","JD")}
            </div>
            <p style="max-width:420px;margin-top:16px;color:var(--color-text-subtle);font-size:0.8125rem;">
                Composed example with several rows and a selected item:
                <a href="./?path=/story/widgets-list--default" target="_top">Widgets/List →</a>
            </p>`)};function o(t){return t.trim().split(/\s+/).map(e=>e[0]??"").join("").slice(0,2).toUpperCase()}const I=t=>`
    <div class="avatar avatar-medium border-radius-rounded background-indigo" role="img" aria-label="user initials, ${o(t)}">
        <span class="OSFillParent">${o(t)}</span>
    </div>`,b='<i class="icon ph ph-caret-right" aria-hidden="true"></i>';function r(t,e,n){return`
    <div data-list-item class="list-item ${t?"list-item-selected":""}">
        <div class="list-item-content">
            <div class="list-item-content-left">${I(e)}</div>
            <div class="list-item-content-center">
                <div class="list-item-content-title">${e}</div>
                <div class="list-item-content-text">${n}</div>
            </div>
            <div class="list-item-content-right">${b}</div>
        </div>
    </div>`}const i={tags:["docs-example"],name:"Basic row",parameters:{layout:"padded"},render:()=>d(`<div style="display:flex;justify-content:center;width:100%;"><div class="list list-group" style="max-width:420px;width:100%;">
                ${r(!1,"Jane Doe","Product designer")}
            </div></div>`)},a={tags:["docs-example"],name:"In a list",parameters:{layout:"padded"},render:()=>d(`<div style="display:flex;justify-content:center;width:100%;"><div class="list list-group" style="max-width:420px;width:100%;">
                ${r(!1,"First item","A tappable row with a title and supporting text.")}
                ${r(!0,"Selected item","This row is selected.")}
                ${r(!1,"Third item","Another row.")}
            </div></div>`)},L=["Playground","BasicRow","InList"];var c,m,p;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    extendedClass: ''
  },
  argTypes: {
    extendedClass: extendedClassArgType
  },
  render: ({
    extendedClass
  }) => renderStatic(\`
            <div data-list="" class="list list-group" style="max-width:420px;">
                \${listItemContentMarkup(extendedClass, 'Jane Doe', 'Product designer', 'JD')}
            </div>
            <p style="max-width:420px;margin-top:16px;color:var(--color-text-subtle);font-size:0.8125rem;">
                Composed example with several rows and a selected item:
                <a href="./?path=/story/widgets-list--default" target="_top">Widgets/List →</a>
            </p>\`)
}`,...(p=(m=s.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,v,h;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic row',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="display:flex;justify-content:center;width:100%;"><div class="list list-group" style="max-width:420px;width:100%;">
                \${listItemRow(false, 'Jane Doe', 'Product designer')}
            </div></div>\`)
}`,...(h=(v=i.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var g,w,x;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'In a list',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="display:flex;justify-content:center;width:100%;"><div class="list list-group" style="max-width:420px;width:100%;">
                \${listItemRow(false, 'First item', 'A tappable row with a title and supporting text.')}
                \${listItemRow(true, 'Selected item', 'This row is selected.')}
                \${listItemRow(false, 'Third item', 'Another row.')}
            </div></div>\`)
}`,...(x=(w=a.parameters)==null?void 0:w.docs)==null?void 0:x.source}}};const T=Object.freeze(Object.defineProperty({__proto__:null,BasicRow:i,InList:a,Playground:s,__namedExportsOrder:L,default:$},Symbol.toStringTag,{value:"Module"}));export{i as B,a as I,T as L};
