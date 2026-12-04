import{b as l}from"./iframe-C-L5kejL.js";import{e as _,c as F}from"./lowcode-DSD-55wB.js";import{l as $}from"./showcase-CMObrgjk.js";const O={title:"Patterns/Utilities/Center Content",argTypes:{showHeader:{name:"Header slot",control:"boolean",description:"Story-only: whether the Header placeholder has content."},showBottom:{name:"Bottom slot",control:"boolean",description:"Story-only: whether the Bottom placeholder has content."},extendedClass:_},args:{showHeader:!0,showBottom:!0,extendedClass:""}};function n(e,t,r=""){return`
        <div style="height: 320px; width: 420px; max-width: 100%; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft);">
            <div class="${F("center-content",r)}">
                ${e?'<div class="center-content-header" style="padding: 12px 16px; color: var(--color-text-subtle);">Header slot</div>':""}
                <div class="center-content-container">
                    <div style="text-align: center;">
                        <div class="card" style="display: inline-block; padding: 16px 24px;">Vertically + horizontally centered</div>
                    </div>
                </div>
                ${t?'<div class="center-content-bottom" style="padding: 12px 16px; color: var(--color-text-subtle);">Bottom slot</div>':""}
            </div>
        </div>`}const P=`
    <div style="text-align: center; padding: 0 24px;">
        <i class="icon ph ph-tray" aria-hidden="true" style="font-size: 40px; color: var(--color-neutral-6);"></i>
        <h5 style="margin: 12px 0 4px;">Your inbox is empty</h5>
        <p style="margin: 0; color: var(--color-text-subtle);">New messages will show up here as soon as they arrive.</p>
    </div>`;function k(e={}){const{top:t="",bottom:r="",center:M=P,height:z=320}=e;return`
        <div style="height: ${z}px; width: 420px; max-width: 100%; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft);">
            <div class="center-content">
                ${t?`<div class="center-content-header">${t}</div>`:""}
                <div class="center-content-container">${M}</div>
                ${r?`<div class="center-content-bottom">${r}</div>`:""}
            </div>
        </div>`}const a={render:({showHeader:e,showBottom:t,extendedClass:r})=>l(n(e,t,r))},s={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Only the Center placeholder is filled: <code>.center-content-container</code> stretches to the parent height (the dashed frame) and centres the empty-state card on both axes."}}},render:()=>l(k())},d={tags:["docs-example"],name:"Top and Bottom slots",parameters:{layout:"padded",docs:{description:{story:"The Top and Bottom placeholders pin content to the edges while the Center placeholder keeps the remaining space and stays centred in it."}}},render:()=>l(k({top:'<div style="padding: 12px 16px; border-bottom: 1px solid var(--color-border); font-weight: 600;">Inbox</div>',bottom:'<div style="padding: 12px 16px; border-top: 1px solid var(--color-border); text-align: center;"><button class="btn btn-primary" type="button">Compose message</button></div>'}))},i={tags:["docs-example"],name:"Fixed height",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"Set <code>Height</code> (in pixels) when there is no sized parent to fill — the block then sizes itself. 0 (the default) adjusts to the parent instead."}}},render:()=>l($([160,280].map(e=>({label:`Height = ${e}`,html:`
                        <div style="width: 320px; max-width: 100%; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft);">
                            <div class="center-content" style="height: ${e}px;">
                                <div class="center-content-container">
                                    <div style="text-align: center;">
                                        <span class="tag background-primary">${e}px tall</span>
                                    </div>
                                </div>
                            </div>
                        </div>`})),{direction:"row",gap:24,wrap:!0}).outerHTML)},o={parameters:{controls:{disable:!0}},render:()=>l($([{label:"header + bottom",html:n(!0,!0)},{label:"header only",html:n(!0,!1)},{label:"bottom only",html:n(!1,!0)},{label:"no slots",html:n(!1,!1)}],{direction:"row",gap:24,wrap:!0}).outerHTML)},j=["Playground","BasicUsage","TopAndBottom","FixedHeight","Slots"];var c,p,h;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: ({
    showHeader,
    showBottom,
    extendedClass
  }) => renderStatic(centerContentMarkup(showHeader, showBottom, extendedClass))
}`,...(h=(p=a.parameters)==null?void 0:p.docs)==null?void 0:h.source}}};var m,u,b;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Only the Center placeholder is filled: <code>.center-content-container</code> stretches to the parent height (the dashed frame) and centres the empty-state card on both axes.'
      }
    }
  },
  render: () => renderStatic(centerContentDemo())
}`,...(b=(u=s.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var x,g,v;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Top and Bottom slots',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The Top and Bottom placeholders pin content to the edges while the Center placeholder keeps the remaining space and stays centred in it.'
      }
    }
  },
  render: () => renderStatic(centerContentDemo({
    top: '<div style="padding: 12px 16px; border-bottom: 1px solid var(--color-border); font-weight: 600;">Inbox</div>',
    bottom: '<div style="padding: 12px 16px; border-top: 1px solid var(--color-border); text-align: center;"><button class="btn btn-primary" type="button">Compose message</button></div>'
  }))
}`,...(v=(g=d.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var y,w,f;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Fixed height',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Set <code>Height</code> (in pixels) when there is no sized parent to fill — the block then sizes itself. 0 (the default) adjusts to the parent instead.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([160, 280].map(height => ({
    label: \`Height = \${height}\`,
    html: \`
                        <div style="width: 320px; max-width: 100%; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft);">
                            <div class="center-content" style="height: \${height}px;">
                                <div class="center-content-container">
                                    <div style="text-align: center;">
                                        <span class="tag background-primary">\${height}px tall</span>
                                    </div>
                                </div>
                            </div>
                        </div>\`
  })), {
    direction: 'row',
    gap: 24,
    wrap: true
  }).outerHTML)
}`,...(f=(w=i.parameters)==null?void 0:w.docs)==null?void 0:f.source}}};var C,B,S,T,H;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'header + bottom',
    html: centerContentMarkup(true, true)
  }, {
    label: 'header only',
    html: centerContentMarkup(true, false)
  }, {
    label: 'bottom only',
    html: centerContentMarkup(false, true)
  }, {
    label: 'no slots',
    html: centerContentMarkup(false, false)
  }], {
    direction: 'row',
    gap: 24,
    wrap: true
  }).outerHTML)
}`,...(S=(B=o.parameters)==null?void 0:B.docs)==null?void 0:S.source},description:{story:"Every slot combination: both, header only, bottom only, neither.",...(H=(T=o.parameters)==null?void 0:T.docs)==null?void 0:H.description}}};const D=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:s,FixedHeight:i,Playground:a,Slots:o,TopAndBottom:d,__namedExportsOrder:j,default:O},Symbol.toStringTag,{value:"Module"}));export{s as B,D as C,i as F,d as T};
