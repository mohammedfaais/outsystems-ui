import{b as m,u as O}from"./iframe-C-L5kejL.js";import{e as _,c as P}from"./lowcode-DSD-55wB.js";import{l as N}from"./showcase-CMObrgjk.js";import{P as q,p as D,a as W}from"./phone-v8LqIvq7.js";const j={width:q,height:560},S=[["New message","ph-envelope"],["Add contact","ph-user-plus"],["Schedule","ph-calendar-plus"]];function R(e,o,a,r=""){return`
        <div class="floating-actions-item" style="--delay: ${a}">
            <span >${e}</span>
            <div class="floating-actions-item-button"${r} role="button" tabindex="0" aria-label="${e}">
                <i class="icon ph ${o}"></i>
            </div>
        </div>`}const U={title:"Patterns/Interaction/Floating Actions",tags:["!ui-pending","ui-reviewed"],argTypes:{isExpanded:{name:"IsExpanded",control:"boolean",description:"When true, the floating actions start expanded."},isHover:{name:"IsHover",control:"boolean",description:"When true, the actions open on hover instead of click."},extendedClass:_},args:{isExpanded:!1,isHover:!1,extendedClass:""}},z=[["Ana Martins","Product design"],["Bruno Costa","Engineering"],["Carla Nunes","Customer success"],["Diogo Reis","Sales"],["Eva Lopes","Finance"]];function n(e,o,a=j,r){const f=S.map(([g,t],b)=>R(g,t,S.length-b,r==="item"&&b===0?' data-pseudo="item-hover"':"")).join(""),i=r==="button"?' data-pseudo="fab-hover"':"",s=`
        <div class="floating-overlay"></div>
        <div id="${O("floating-actions")}" class="${P("floating-actions-wrapper",e&&"is--open",o)}">
            <div class="floating-items" aria-hidden="${!e}">${f}</div>
            <div class="floating-button"${i} role="button" tabindex="0" aria-expanded="${e}" aria-label="Toggle actions">
                <i class="icon ph ph-plus"></i>
            </div>
        </div>`;return D({title:"Contacts",content:W(z),overlay:s,...a})}function v(e,o){const a=e.querySelector(".floating-actions-wrapper"),r=e.querySelector(".floating-overlay"),f=e.querySelector(".floating-items"),i=e.querySelector(".floating-button"),s=t=>{a.classList.toggle("is--open",t),r.classList.toggle("is--open",t),i.setAttribute("aria-expanded",String(t)),f.setAttribute("aria-hidden",String(!t))},g=()=>s(!a.classList.contains("is--open"));return o?(a.addEventListener("mouseenter",()=>s(!0)),a.addEventListener("mouseleave",()=>s(!1)),i.addEventListener("focus",()=>s(!0))):i.addEventListener("click",g),r.addEventListener("click",()=>s(!1)),a.addEventListener("keydown",t=>{t.key==="Escape"&&s(!1),(t.key==="Enter"||t.key===" ")&&t.target===i&&(t.preventDefault(),g())}),e}const d={render:({isExpanded:e,isHover:o,extendedClass:a})=>v(m(n(e,a)),o)},c={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>IsExpanded</code> False and <code>IsHover</code> False. The main button toggles the three Floating Actions Items on click; Esc or a click on the overlay closes them."}}},render:()=>v(m(n(!1,"")),!1)},l={tags:["docs-example"],name:"Starts expanded",parameters:{layout:"padded",docs:{description:{story:"<code>IsExpanded</code> True — the items are visible as soon as the screen renders (<code>.is--open</code>) and the main button shows the close rotation."}}},render:()=>v(m(n(!0,"")),!1)},p={tags:["docs-example"],name:"Hover trigger",parameters:{layout:"padded",docs:{description:{story:"<code>IsHover</code> True — moving the pointer over the stack (or focusing the main button) opens it, leaving closes it. No click is needed."}}},render:()=>v(m(n(!1,"")),!0)},h={width:260,height:340},u={parameters:{controls:{disable:!0},pseudo:{hover:['[data-pseudo="fab-hover"]','[data-pseudo="item-hover"]']}},render:()=>m(N([{label:"closed",html:n(!1,"",h)},{label:"hover (button)",html:n(!1,"",h,"button")},{label:"open (is--open)",html:n(!0,"",h)},{label:"open + item hover",html:n(!0,"",h,"item")}],{direction:"row",wrap:!0}).outerHTML)},G=["Playground","BasicUsage","StartsExpanded","HoverTrigger","OpenStates"];var y,A,x;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: ({
    isExpanded,
    isHover,
    extendedClass
  }) => wireFloatingActions(renderStatic(floatingActionsMarkup(isExpanded, extendedClass)), isHover)
}`,...(x=(A=d.parameters)==null?void 0:A.docs)==null?void 0:x.source}}};var k,E,L;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>IsExpanded</code> False and <code>IsHover</code> False. The main button toggles the three Floating Actions Items on click; Esc or a click on the overlay closes them.'
      }
    }
  },
  render: () => wireFloatingActions(renderStatic(floatingActionsMarkup(false, '')), false)
}`,...(L=(E=c.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};var M,w,T;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Starts expanded',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsExpanded</code> True — the items are visible as soon as the screen renders (<code>.is--open</code>) and the main button shows the close rotation.'
      }
    }
  },
  render: () => wireFloatingActions(renderStatic(floatingActionsMarkup(true, '')), false)
}`,...(T=(w=l.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var F,H,I;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Hover trigger',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsHover</code> True — moving the pointer over the stack (or focusing the main button) opens it, leaving closes it. No click is needed.'
      }
    }
  },
  render: () => wireFloatingActions(renderStatic(floatingActionsMarkup(false, '')), true)
}`,...(I=(H=p.parameters)==null?void 0:H.docs)==null?void 0:I.source}}};var C,$,B;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    pseudo: {
      hover: ['[data-pseudo="fab-hover"]', '[data-pseudo="item-hover"]']
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'closed',
    html: floatingActionsMarkup(false, '', SMALL)
  }, {
    label: 'hover (button)',
    html: floatingActionsMarkup(false, '', SMALL, 'button')
  }, {
    label: 'open (is--open)',
    html: floatingActionsMarkup(true, '', SMALL)
  }, {
    label: 'open + item hover',
    html: floatingActionsMarkup(true, '', SMALL, 'item')
  }], {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(B=($=u.parameters)==null?void 0:$.docs)==null?void 0:B.source}}};const X=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:c,HoverTrigger:p,OpenStates:u,Playground:d,StartsExpanded:l,__namedExportsOrder:G,default:U},Symbol.toStringTag,{value:"Module"}));export{c as B,X as F,p as H,l as S};
