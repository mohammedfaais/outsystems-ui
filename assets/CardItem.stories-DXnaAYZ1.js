import{d as v,m as g}from"./card-markup-DhRHxmv-.js";import{b as t}from"./iframe-C-L5kejL.js";import{e as y,c as x}from"./lowcode-DSD-55wB.js";const C={title:"Patterns/Content/Card Item",parameters:{docs:{description:{component:"Card Item — list row with left, center and right slots. Controls mirror the low-code\r\ninput parameters of the `CardItem` block (ExtendedClass); class mappings from\r\nsrc/scss/04-patterns/02-content/_card-item.scss."}}}},e={args:{extendedClass:""},argTypes:{extendedClass:y},render:({extendedClass:u})=>t(`
            <div class="${x("card card-detail",u)}" style="max-width:360px;">
                <div class="card-detail-left"><div class="avatar avatar-small border-radius-rounded background-primary" role="img" aria-label="user initials, JD"><span class="OSFillParent">JD</span></div></div>
                <div class="card-detail-center">
                    <div class="card-detail-title">Jane Doe</div>
                    <div class="card-detail-text">Product designer</div>
                </div>
                <div class="card-detail-right"><div class="badge border-radius-rounded background-primary OSInline"><span class="OSFillParent">3</span></div></div>
            </div>`)},a={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Card Item row with circular avatar, title, subtitle, and an Active status Tag."}}},render:()=>t(v())},r={tags:["docs-example"],name:"Metric row",parameters:{layout:"padded",docs:{description:{story:"Card Item with a ticket icon tile, event title, and tickets-sold metric."}}},render:()=>t(g())},b=["Playground","BasicUsage","MetricRow"];var s,d,i;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    extendedClass: ''
  },
  argTypes: {
    extendedClass: extendedClassArgType
  },
  render: ({
    extendedClass
  }) => renderStatic(\`
            <div class="\${cls('card card-detail', extendedClass)}" style="max-width:360px;">
                <div class="card-detail-left"><div class="avatar avatar-small border-radius-rounded background-primary" role="img" aria-label="user initials, JD"><span class="OSFillParent">JD</span></div></div>
                <div class="card-detail-center">
                    <div class="card-detail-title">Jane Doe</div>
                    <div class="card-detail-text">Product designer</div>
                </div>
                <div class="card-detail-right"><div class="badge border-radius-rounded background-primary OSInline"><span class="OSFillParent">3</span></div></div>
            </div>\`)
}`,...(i=(d=e.parameters)==null?void 0:d.docs)==null?void 0:i.source}}};var n,c,l;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Card Item row with circular avatar, title, subtitle, and an Active status Tag.'
      }
    }
  },
  render: () => renderStatic(detailItemMarkup())
}`,...(l=(c=a.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var o,m,p;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Metric row',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Card Item with a ticket icon tile, event title, and tickets-sold metric.'
      }
    }
  },
  render: () => renderStatic(metricDetailItemMarkup())
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const k=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:a,MetricRow:r,Playground:e,__namedExportsOrder:b,default:C},Symbol.toStringTag,{value:"Module"}));export{a as B,k as C,r as M};
