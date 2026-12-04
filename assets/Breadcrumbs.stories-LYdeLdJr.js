import{b as c}from"./iframe-C-L5kejL.js";import{e as k,c as w}from"./lowcode-DSD-55wB.js";const O={title:"Patterns/Navigation/Breadcrumbs",tags:["!ui-pending","ui-reviewed"],parameters:{docs:{description:{component:`Breadcrumbs — controls mirror the low-code input parameters of the \`Breadcrumbs\`\r
block in the OutSystemsUI library OML.\r
  ExtendedClass :: Text :: ""\r

Class mappings come from src/scss/04-patterns/04-navigation/_breadcrumbs.scss.\r
Shipped: \`nav.breadcrumbs > .breadcrumbs-content > .breadcrumbs-item > .title > a\` +\r
separator \`i.icon.ph.ph-caret-right\`.\r

Each Breadcrumbs Item block has a Title placeholder (\`.title\`, holding a Link for\r
ancestor screens or plain text for the current one) and an Icon placeholder, which\r
is the separator drawn after the title — the last item simply leaves it empty.`}}}},M=e=>`<div aria-hidden="true"><i class="icon ph ${e}"></i></div>`;function U({label:e,href:n,icon:o}){const d=o?`<i class="icon ph ${o} margin-right-xs" aria-hidden="true"></i><span>${e}</span>`:e;return n?`<a href="${n}">${d}</a>`:`<span>${d}</span>`}function i(e,n="ph-caret-right",o=""){const d=e.map((v,B)=>`
                <div class="breadcrumbs-item"><div class="title">${U(v)}</div>${B<e.length-1?M(n):""}</div>`).join("");return`
        <nav aria-label="breadcrumb" class="${w("breadcrumbs",o)}">
            <div class="breadcrumbs-content">${d}
            </div>
        </nav>`}const A=[{label:"Dashboard",href:"#dashboard"},{label:"List",href:"#list"},{label:"Detail"}],T=[{label:"Products",href:"#products"},{label:"Laptops",href:"#laptops"},{label:"ThinkBook 14 Gen 6"}],r={args:{extendedClass:""},argTypes:{extendedClass:k},render:({extendedClass:e})=>c(i(A,"ph-caret-right",e))},a={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Three levels — ancestor screens are Links in the Title placeholder, the current screen is plain text and renders bold without a separator."}}},render:()=>c(i(T))},s={tags:["docs-example"],name:"Custom separator",parameters:{layout:"padded",docs:{description:{story:"The Icon placeholder of each Breadcrumbs Item is the separator — swap the default caret for any icon (here <code>arrow-right</code>)."}}},render:()=>c(i(T,"ph-arrow-right"))},t={tags:["docs-example"],name:"Home icon",parameters:{layout:"padded",docs:{description:{story:'An Icon widget inside the first Title placeholder, before the link text — the root crumb reads as "Home" at a glance.'}}},render:()=>c(i([{label:"Home",href:"#home",icon:"ph-house"},{label:"Orders",href:"#orders"},{label:"Order #48213"}]))},_=["Playground","BasicUsage","CustomSeparator","HomeIcon"];var l,p,m;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    extendedClass: ''
  },
  argTypes: {
    extendedClass: extendedClassArgType
  },
  render: ({
    extendedClass
  }) => renderStatic(breadcrumbsMarkup(PLAYGROUND_CRUMBS, 'ph-caret-right', extendedClass))
}`,...(m=(p=r.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var h,u,b;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Three levels — ancestor screens are Links in the Title placeholder, the current screen is plain text and renders bold without a separator.'
      }
    }
  },
  render: () => renderStatic(breadcrumbsMarkup(CATALOGUE_CRUMBS))
}`,...(b=(u=a.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var g,f,y;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Custom separator',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The Icon placeholder of each Breadcrumbs Item is the separator — swap the default caret for any icon (here <code>arrow-right</code>).'
      }
    }
  },
  render: () => renderStatic(breadcrumbsMarkup(CATALOGUE_CRUMBS, 'ph-arrow-right'))
}`,...(y=(f=s.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var x,C,S;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Home icon',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'An Icon widget inside the first Title placeholder, before the link text — the root crumb reads as "Home" at a glance.'
      }
    }
  },
  render: () => renderStatic(breadcrumbsMarkup([{
    label: 'Home',
    href: '#home',
    icon: 'ph-house'
  }, {
    label: 'Orders',
    href: '#orders'
  }, {
    label: 'Order #48213'
  }]))
}`,...(S=(C=t.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};const $=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:a,CustomSeparator:s,HomeIcon:t,Playground:r,__namedExportsOrder:_,default:O},Symbol.toStringTag,{value:"Module"}));export{$ as B,s as C,t as H,a};
