import{u as h,o as f,r as z,P as U,c as v}from"./iframe-C-L5kejL.js";const L=["Introduction","Installation","Usage"].map(e=>({title:e,body:`Content for ${e.toLowerCase()}.`})),S=[{title:"Profile",body:"Your name, photo and the e-mail address other members see next to your activity."},{title:"Notifications",body:"Choose which events reach your inbox and which stay as in-app badges."},{title:"Security",body:"Two-factor authentication, active sessions and the recovery codes for your account."},{title:"Billing",body:"Plan, payment method and the invoices of the last twelve months."},{title:"Integrations",body:"Connected calendars, chat tools and the API tokens issued to them."}];function p(e,B,A){const d=h("section-index"),c=e.map(()=>h("section-index-item")),u=e.map(()=>h("section-target")),D=e.map(({title:l},t)=>`<div ${f(c[t])} class="osui-section-index-item" data-item="${u[t]}">${l}</div>`).join(""),x=e.map(({title:l,body:t},o)=>`<section id="${u[o]}" style="min-height:160px;padding:12px;border-bottom:1px solid var(--color-border-subtle);"><h3>${l}</h3><p>${t}</p></section>`).join(""),g=`<nav ${f(d)} class="osui-section-index" style="flex:0 0 200px;align-self:flex-start;">${D}</nav>`,j=A==="split"?`
            <div style="display:flex;gap:24px;" class="osui-main-content">
                ${g}
                <div style="flex:1;max-height:480px;overflow:auto;">${x}</div>
            </div>`:`
            <div style="max-height:480px;overflow:auto;" class="osui-main-content">
                <div style="display:flex;gap:24px;align-items:flex-start;">
                    ${g}
                    <div style="flex:1;">${x}</div>
                </div>
            </div>`;return z(j,(l,t)=>{const o=U();o.SectionIndexAPI.Create(d,v(B)),c.forEach((s,m)=>o.SectionIndexItemAPI.Create(s,v({ScrollToWidgetId:u[m]}))),o.SectionIndexAPI.Initialize(d),c.forEach(s=>o.SectionIndexItemAPI.Initialize(s)),t(()=>{var s,m;c.forEach(G=>{var I,y;return(y=(I=o.SectionIndexItemAPI).Dispose)==null?void 0:y.call(I,G)}),(m=(s=o.SectionIndexAPI).Dispose)==null||m.call(s,d)})})}const M={title:"Patterns/Navigation/Section Index",argTypes:{smoothScrolling:{control:"boolean",name:"SmoothScrolling",description:"If True, navigation to the destination is animated."},isFixed:{control:"boolean",name:"IsFixed",description:"If True, the Section Index Pattern is always in the same position on the screen."}},args:{smoothScrolling:!0,isFixed:!1}},n={render:e=>p(L,{SmoothScrolling:e.smoothScrolling,IsFixed:e.isFixed},"split")},i={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>SmoothScrolling</code> True, <code>IsFixed</code> False. Click an item to scroll its section into view; the runtime marks it <code>--is-active</code>."}}},render:()=>p(S,{SmoothScrolling:!0,IsFixed:!1},"split")},a={tags:["docs-example"],name:"Fixed position",parameters:{layout:"padded",docs:{description:{story:"<code>IsFixed</code> True adds <code>.osui-section-index--is-sticky</code>: the index stays put while the content scrolls past it (here inside one scroll container holding both)."}}},render:()=>p(S,{SmoothScrolling:!0,IsFixed:!0},"scroll")},r={tags:["docs-example"],name:"Instant scrolling",parameters:{layout:"padded",docs:{description:{story:"<code>SmoothScrolling</code> False jumps to the target section without animation — useful when the app honours a reduced-motion preference."}}},render:()=>p(S,{SmoothScrolling:!1,IsFixed:!1},"split")},R=["Playground","BasicUsage","FixedPosition","InstantScrolling"];var F,T,b;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: args => sectionIndexDemo(SECTIONS, {
    SmoothScrolling: args.smoothScrolling,
    IsFixed: args.isFixed
  }, 'split')
}`,...(b=(T=n.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var P,w,C;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>SmoothScrolling</code> True, <code>IsFixed</code> False. Click an item to scroll its section into view; the runtime marks it <code>--is-active</code>.'
      }
    }
  },
  render: () => sectionIndexDemo(SETTINGS_SECTIONS, {
    SmoothScrolling: true,
    IsFixed: false
  }, 'split')
}`,...(C=(w=i.parameters)==null?void 0:w.docs)==null?void 0:C.source}}};var E,$,N;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Fixed position',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsFixed</code> True adds <code>.osui-section-index--is-sticky</code>: the index stays put while the content scrolls past it (here inside one scroll container holding both).'
      }
    }
  },
  render: () => sectionIndexDemo(SETTINGS_SECTIONS, {
    SmoothScrolling: true,
    IsFixed: true
  }, 'scroll')
}`,...(N=($=a.parameters)==null?void 0:$.docs)==null?void 0:N.source}}};var _,k,O;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Instant scrolling',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>SmoothScrolling</code> False jumps to the target section without animation — useful when the app honours a reduced-motion preference.'
      }
    }
  },
  render: () => sectionIndexDemo(SETTINGS_SECTIONS, {
    SmoothScrolling: false,
    IsFixed: false
  }, 'split')
}`,...(O=(k=r.parameters)==null?void 0:k.docs)==null?void 0:O.source}}};const Y=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:i,FixedPosition:a,InstantScrolling:r,Playground:n,__namedExportsOrder:R,default:M},Symbol.toStringTag,{value:"Module"}));export{i as B,a as F,r as I,Y as S};
