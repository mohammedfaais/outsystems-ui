import{b as n}from"./iframe-C-L5kejL.js";import{e as v,c as y}from"./lowcode-DSD-55wB.js";const b={title:"Patterns/Utilities/Margin Container",argTypes:{extendedClass:v},args:{extendedClass:""}};function m(t,h=""){return`
        <div style="max-width: 420px; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft);">
            <div class="${y("margin-container",h)}">${t}</div>
        </div>`}const e={render:({extendedClass:t})=>n(m('<div class="card" style="padding: 16px;">Content inside a Margin Container keeps the standard screen padding (dashed line = container edge).</div>',t))},r={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"A Card dropped into the MarginContainer placeholder — the padding between the dashed frame and the card is the theme screen margin (<code>$token-scale-600</code>)."}}},render:()=>n(m(`
                <div class="card" style="padding: 16px;">
                    <h5 style="margin: 0 0 4px;">Quarterly summary</h5>
                    <p style="margin: 0; color: var(--color-text-subtle);">Revenue is up 12% against the previous quarter, driven by renewals.</p>
                </div>`))},a={tags:["docs-example"],name:"Inside a layout",parameters:{layout:"padded",docs:{description:{story:"A typical screen: an edge-to-edge header strip and a full-bleed image stay outside, while the text content sits in a Margin Container so it never touches the screen edge."}}},render:()=>n(`
            <div style="max-width: 420px; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft); overflow: hidden;">
                <div style="background: var(--color-primary); color: var(--color-text-light); padding: 12px 16px; font-weight: 600;">Trip details</div>
                <div style="height: 120px; background: linear-gradient(135deg, var(--token-bg-primary-subtle-press, #d0d7fa), var(--token-bg-primary-subtle-default, #f0f2ff));" aria-hidden="true"></div>
                <div class="margin-container">
                    <h5 style="margin: 0 0 4px;">Lisbon to Porto</h5>
                    <p style="margin: 0 0 12px; color: var(--color-text-subtle);">Friday, 14 Nov · 08:30 – 11:15 · Alfa Pendular</p>
                    <button class="btn btn-primary" type="button">Check in</button>
                </div>
            </div>`)},x=["Playground","BasicUsage","InsideLayout"];var d,s,i;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: ({
    extendedClass
  }) => renderStatic(marginContainerMarkup('<div class="card" style="padding: 16px;">Content inside a Margin Container keeps the standard screen padding (dashed line = container edge).</div>', extendedClass))
}`,...(i=(s=e.parameters)==null?void 0:s.docs)==null?void 0:i.source}}};var o,l,c;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A Card dropped into the MarginContainer placeholder — the padding between the dashed frame and the card is the theme screen margin (<code>$token-scale-600</code>).'
      }
    }
  },
  render: () => renderStatic(marginContainerMarkup(\`
                <div class="card" style="padding: 16px;">
                    <h5 style="margin: 0 0 4px;">Quarterly summary</h5>
                    <p style="margin: 0; color: var(--color-text-subtle);">Revenue is up 12% against the previous quarter, driven by renewals.</p>
                </div>\`))
}`,...(c=(l=r.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var p,g,u;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Inside a layout',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A typical screen: an edge-to-edge header strip and a full-bleed image stay outside, while the text content sits in a Margin Container so it never touches the screen edge.'
      }
    }
  },
  render: () => renderStatic(\`
            <div style="max-width: 420px; border: 1px dashed var(--color-border); border-radius: var(--border-radius-soft); overflow: hidden;">
                <div style="background: var(--color-primary); color: var(--color-text-light); padding: 12px 16px; font-weight: 600;">Trip details</div>
                <div style="height: 120px; background: linear-gradient(135deg, var(--token-bg-primary-subtle-press, #d0d7fa), var(--token-bg-primary-subtle-default, #f0f2ff));" aria-hidden="true"></div>
                <div class="margin-container">
                    <h5 style="margin: 0 0 4px;">Lisbon to Porto</h5>
                    <p style="margin: 0 0 12px; color: var(--color-text-subtle);">Friday, 14 Nov · 08:30 – 11:15 · Alfa Pendular</p>
                    <button class="btn btn-primary" type="button">Check in</button>
                </div>
            </div>\`)
}`,...(u=(g=a.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};const k=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:r,InsideLayout:a,Playground:e,__namedExportsOrder:x,default:b},Symbol.toStringTag,{value:"Module"}));export{r as B,a as I,k as M};
