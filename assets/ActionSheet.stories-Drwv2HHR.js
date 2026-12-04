import{b as p}from"./iframe-C-L5kejL.js";import{e as B,c as _}from"./lowcode-DSD-55wB.js";import{l as P}from"./showcase-CMObrgjk.js";import{P as E,p as H}from"./phone-v8LqIvq7.js";const h=["Share","Add to favorites","Delete"],L={width:E,height:560},N={title:"Patterns/Interaction/Action Sheet",tags:["!ui-pending","ui-reviewed"],argTypes:{showCancel:{name:"ShowCancel",control:"boolean",description:"Renders the cancel row below the actions."},extendedClass:B},args:{showCancel:!0,extendedClass:""}},F=`
    <div style="display: grid; gap: 16px; padding: 16px;">
        <div style="aspect-ratio: 4 / 3; border-radius: var(--border-radius-md, 16px); background: linear-gradient(135deg, var(--color-neutral-3, #e8e8e8), var(--color-neutral-5, #b8b8b8));"></div>
        <div>
            <div class="font-semi-bold">Lisbon, March 2026</div>
            <div class="font-size-s text-neutral-7">4,032 × 3,024 · 2.4 MB</div>
        </div>
        <button type="button" class="btn btn-primary" data-open>More options</button>
    </div>`;function i({showCancel:e,extendedClass:a},n=!1,d=h,l=L){const s=`
        <div class="${_("action-sheet-container","action-sheet-container--animatable",n&&"action-sheet-container--visible",a)}">
            <div class="action-sheet">
                <div class="action-sheet-buttons">
                    ${d.map(M=>`<div class="action-sheet-actions"><button type="button" class="btn">${M}</button></div>`).join("")}
                </div>
                ${e?'<div class="action-sheet-cancel"><button type="button" class="btn" data-cancel>Cancel</button></div>':""}
            </div>
        </div>`;return H({title:"Photos",content:F,overlay:s,...l})}function u(e){var d,l;const a=e.querySelector(".action-sheet-container"),n=s=>{a.classList.toggle("action-sheet-container--visible",s)};return(d=e.querySelector("[data-open]"))==null||d.addEventListener("click",()=>n(!0)),(l=e.querySelector("[data-cancel]"))==null||l.addEventListener("click",()=>n(!1)),a.addEventListener("click",s=>{s.target===a&&n(!1)}),e}const r={render:e=>u(p(i(e)))},I=["Share photo","Save to album","Delete photo"],o={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Three actions for a selected photo. <code>IsOpen</code> is False until the button sets it, then the backdrop fades in and the sheet slides up; Cancel or a backdrop tap closes it."}}},render:()=>u(p(i({showCancel:!0,extendedClass:""},!1,I)))},c={tags:["docs-example"],name:"Open state",parameters:{layout:"padded",docs:{description:{story:"<code>IsOpen</code> is True, so the sheet renders already open (<code>.action-sheet-container--visible</code>). Bind IsOpen to a Boolean variable and reset it in <code>OnClose</code>."}}},render:()=>u(p(i({showCancel:!0,extendedClass:""},!0,I)))},t={parameters:{controls:{disable:!0}},render:()=>p(P([{label:"with cancel",html:i({showCancel:!0,extendedClass:""},!0,h,{width:300,height:400})},{label:"without cancel",html:i({showCancel:!1,extendedClass:""},!0,h,{width:300,height:400})}],{direction:"row",wrap:!0}).outerHTML)},D=["Playground","BasicUsage","OpenState","OpenStates"];var m,b,S;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => wireActionSheet(renderStatic(actionSheetMarkup(args)))
}`,...(S=(b=r.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var v,g,w;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Three actions for a selected photo. <code>IsOpen</code> is False until the button sets it, then the backdrop fades in and the sheet slides up; Cancel or a backdrop tap closes it.'
      }
    }
  },
  render: () => wireActionSheet(renderStatic(actionSheetMarkup({
    showCancel: true,
    extendedClass: ''
  }, false, PHOTO_ACTIONS)))
}`,...(w=(g=o.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};var C,O,y;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Open state',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsOpen</code> is True, so the sheet renders already open (<code>.action-sheet-container--visible</code>). Bind IsOpen to a Boolean variable and reset it in <code>OnClose</code>.'
      }
    }
  },
  render: () => wireActionSheet(renderStatic(actionSheetMarkup({
    showCancel: true,
    extendedClass: ''
  }, true, PHOTO_ACTIONS)))
}`,...(y=(O=c.parameters)==null?void 0:O.docs)==null?void 0:y.source}}};var f,x,T,A,k;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'with cancel',
    html: actionSheetMarkup({
      showCancel: true,
      extendedClass: ''
    }, true, ACTIONS, {
      width: 300,
      height: 400
    })
  }, {
    label: 'without cancel',
    html: actionSheetMarkup({
      showCancel: false,
      extendedClass: ''
    }, true, ACTIONS, {
      width: 300,
      height: 400
    })
  }], {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(T=(x=t.parameters)==null?void 0:x.docs)==null?void 0:T.source},description:{story:"Sheet pinned open (`--visible`), with and without the cancel row.",...(k=(A=t.parameters)==null?void 0:A.docs)==null?void 0:k.description}}};const U=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:o,OpenState:c,OpenStates:t,Playground:r,__namedExportsOrder:D,default:N},Symbol.toStringTag,{value:"Module"}));export{U as A,o as B,c as O};
