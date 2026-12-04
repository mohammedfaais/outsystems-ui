import{c as p,e as A}from"./lowcode-DSD-55wB.js";import{b as s}from"./iframe-C-L5kejL.js";import{l as H}from"./showcase-CMObrgjk.js";function N(){return`<div class="floating-content-demo-screen">
		<p class="floating-content-demo-screen__hint">Page content scrolls behind the floating block.</p>
		<div class="floating-content-demo-skeleton" aria-hidden="true"></div>
		<div class="floating-content-demo-skeleton" aria-hidden="true"></div>
		<div class="floating-content-demo-skeleton" aria-hidden="true"></div>
	</div>`}function D(e=!1){return`<div class="${p("floating-content-demo-panel",e&&"floating-content-demo-panel--full")}">Floating content</div>`}function g(e,{useMargin:l=!0,fullWidth:i=!1,fullHeight:d=!1,extendedClass:c=""}={}){return`<div class="floating-content-demo-wrap">
		${N()}
		<div class="${p("floating-content",`floating-content-${e}`,l&&"floating-content-margin",i&&"floating-content-full-width",d&&"floating-content-full-height",c)}">
			${D(i)}
		</div>
	</div>`}const _=["top-left","top","top-right","left","center","right","bottom-left","bottom","bottom-right"],T={position:"bottom-right",useMargin:!0,fullWidth:!1,fullHeight:!1,extendedClass:""},j={title:"Patterns/Content/Floating Content",argTypes:{position:{name:"Position",control:"select",options:_,description:"Where the content floats over the screen."},useMargin:{name:"UseMargin",control:"boolean",description:"Adds an outer margin to the floating block."},fullWidth:{name:"FullWidth",control:"boolean",description:"Stretches the block across the full width."},fullHeight:{name:"FullHeight",control:"boolean",description:"Stretches the block across the full height."},extendedClass:A},args:{...T}};function B({position:e,useMargin:l,fullWidth:i,fullHeight:d,extendedClass:c},W="height: 360px;",I="Floating content"){return`
        <div style="position: relative; transform: translateZ(0); overflow: hidden; ${W} --header-size: 0px; border-radius: var(--border-radius-soft); background: var(--color-background-body);">
            <div style="padding: 16px; color: var(--color-text-subtle);">Screen content scrolls behind the floating block.</div>
            <div class="${p("floating-content",`floating-content-${e}`,l&&"floating-content-margin",i&&"floating-content-full-width",d&&"floating-content-full-height",c)}">
                <div class="card" style="padding: 12px 16px;">${I}</div>
            </div>
        </div>`}const n={render:e=>s(B(e))},o={tags:["docs-example"],name:"Bottom right",parameters:{layout:"padded"},render:()=>s(g("bottom-right"))},r={tags:["docs-example"],name:"Center",parameters:{layout:"padded"},render:()=>s(g("center"))},a={tags:["docs-example"],name:"Full width",parameters:{layout:"padded"},render:()=>s(g("top",{useMargin:!1,fullWidth:!0}))},t={parameters:{controls:{disable:!0}},render:()=>s(H(_.map(e=>({label:e,html:`<div style="width: 240px;">${B({...T,position:e},"height: 180px;",e)}</div>`})),{direction:"row",wrap:!0}).outerHTML)},z=["Playground","BottomRight","Center","FullWidth","Positions"];var m,u,f;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => renderStatic(floatingContentMarkup(args))
}`,...(f=(u=n.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var h,b,v;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Bottom right',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(floatingContentMarkupDoc('bottom-right'))
}`,...(v=(b=o.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var x,S,y;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Center',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(floatingContentMarkupDoc('center'))
}`,...(y=(S=r.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var k,C,M;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Full width',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(floatingContentMarkupDoc('top', {
    useMargin: false,
    fullWidth: true
  }))
}`,...(M=(C=a.parameters)==null?void 0:C.docs)==null?void 0:M.source}}};var w,P,$,F,O;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(POSITION_OPTIONS.map(position => ({
    label: position,
    html: \`<div style="width: 240px;">\${floatingContentMarkup({
      ...baseArgs,
      position
    }, 'height: 180px;', position)}</div>\`
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...($=(P=t.parameters)==null?void 0:P.docs)==null?void 0:$.source},description:{story:"All nine anchor positions in a grid of compact demo boxes.",...(O=(F=t.parameters)==null?void 0:F.docs)==null?void 0:O.description}}};const U=Object.freeze(Object.defineProperty({__proto__:null,BottomRight:o,Center:r,FullWidth:a,Playground:n,Positions:t,__namedExportsOrder:z,default:j},Symbol.toStringTag,{value:"Module"}));export{o as B,r as C,U as F,a};
