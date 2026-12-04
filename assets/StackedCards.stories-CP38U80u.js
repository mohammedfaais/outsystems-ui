import{b as d}from"./iframe-C-L5kejL.js";import{e as M,c as j}from"./lowcode-DSD-55wB.js";import{l as O}from"./showcase-CMObrgjk.js";const l=[["Aurora Station","/outsystems-ui/assets/placeholder-stack-1.svg"],["Basalt Cliffs","/outsystems-ui/assets/placeholder-stack-2.svg"],["Cedar Valley","/outsystems-ui/assets/placeholder-stack-3.svg"]],L={bottom:["","transform: translateY(12px) scale(0.96);","transform: translateY(24px) scale(0.92);"],top:["","transform: translateY(-12px) scale(0.96);","transform: translateY(-24px) scale(0.92);"]},R={title:"Patterns/Interaction/Stacked Cards",argTypes:{overlay:{name:"Overlay preview",control:"inline-radio",options:["none","left","right","top"],description:"Shows one of the swipe-feedback overlays (left = reject/error, right = accept/success, top = info)."},extendedClass:M},args:{overlay:"none",extendedClass:""}};function s({overlay:e,extendedClass:T},n="bottom"){const $=l.map(([i,B],c)=>`
            <div style="${L[n][c]} z-index: ${l.length-c};">
                <div class="card padding-none" style="overflow: hidden;">
                    <img src="${B}" alt="${i}" style="width: 100%; display: block;" />
                    <div style="padding: 12px 16px;">${i}</div>
                    ${e!=="none"&&c===0?`<div class="stackedcards-overlay ${e}" style="opacity: 0.85;"><div>${e==="right"?"Like":e==="left"?"Pass":"Info"}</div></div>`:""}
                </div>
            </div>`).join("");return`
        <div class="${j("stackedcards",`stackedcards-origin-${n}`,T)}" style="max-width: 320px; padding-${n}: 24px;">
            <div class="stackedcards-container">${$}</div>
        </div>`}const a={render:e=>d(s(e))},r={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>StackedOptions</code> Bottom, <code>Rotate</code> True, <code>Items</code> 5, <code>ElementsMargin</code> 5. The front card is the active record; the next ones peek out below it."}}},render:()=>d(s({overlay:"none",extendedClass:""}))},o={tags:["docs-example"],name:"Stack origin",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>StackedOptions</code> Bottom versus Top — the back cards peek out below or above the active card (<code>.stackedcards-origin-bottom</code> / <code>-top</code>). None hides them altogether."}}},render:()=>d(O([{label:"Bottom",html:`<div style="width: 280px;">${s({overlay:"none",extendedClass:""},"bottom")}</div>`},{label:"Top",html:`<div style="width: 280px;">${s({overlay:"none",extendedClass:""},"top")}</div>`}],{direction:"row",wrap:!0}).outerHTML)},t={tags:["docs-example"],name:"Swipe overlays",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"With <code>UseOverlays</code> True the OverlayLeft, OverlayRight and OverlayTop placeholders fade in over the active card as it is dragged: left = reject (error colour), right = accept (success), top = info."}}},render:()=>d(O(["left","right","top"].map(e=>({label:e,html:`<div style="width: 280px;">${s({overlay:e,extendedClass:""})}</div>`})),{direction:"row",wrap:!0}).outerHTML)},_=["Playground","BasicUsage","StackOrigin","Overlays"];var p,m,v;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => renderStatic(stackedCardsMarkup(args))
}`,...(v=(m=a.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};var u,h,y;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>StackedOptions</code> Bottom, <code>Rotate</code> True, <code>Items</code> 5, <code>ElementsMargin</code> 5. The front card is the active record; the next ones peek out below it.'
      }
    }
  },
  render: () => renderStatic(stackedCardsMarkup({
    overlay: 'none',
    extendedClass: ''
  }))
}`,...(y=(h=r.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var g,k,f;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Stack origin',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>StackedOptions</code> Bottom versus Top — the back cards peek out below or above the active card (<code>.stackedcards-origin-bottom</code> / <code>-top</code>). None hides them altogether.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'Bottom',
    html: \`<div style="width: 280px;">\${stackedCardsMarkup({
      overlay: 'none',
      extendedClass: ''
    }, 'bottom')}</div>\`
  }, {
    label: 'Top',
    html: \`<div style="width: 280px;">\${stackedCardsMarkup({
      overlay: 'none',
      extendedClass: ''
    }, 'top')}</div>\`
  }], {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(f=(k=o.parameters)==null?void 0:k.docs)==null?void 0:f.source}}};var x,b,S,w,C;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Swipe overlays',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'With <code>UseOverlays</code> True the OverlayLeft, OverlayRight and OverlayTop placeholders fade in over the active card as it is dragged: left = reject (error colour), right = accept (success), top = info.'
      }
    }
  },
  render: () => renderStatic(labeledBoard((['left', 'right', 'top'] as const).map(overlay => ({
    label: overlay,
    html: \`<div style="width: 280px;">\${stackedCardsMarkup({
      overlay,
      extendedClass: ''
    })}</div>\`
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(S=(b=t.parameters)==null?void 0:b.docs)==null?void 0:S.source},description:{story:"The three swipe-feedback overlays: left = reject, right = accept, top = info.",...(C=(w=t.parameters)==null?void 0:w.docs)==null?void 0:C.description}}};const I=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:r,Overlays:t,Playground:a,StackOrigin:o,__namedExportsOrder:_,default:R},Symbol.toStringTag,{value:"Module"}));export{r as B,t as O,I as S,o as a};
