import{b as C,c as h}from"./card-markup-DhRHxmv-.js";import{b as d}from"./iframe-C-L5kejL.js";import{e as y,u as x,c as w}from"./lowcode-DSD-55wB.js";const f={title:"Patterns/Content/Card",parameters:{docs:{description:{component:`Card — simple bordered surface. Controls mirror the low-code input parameters of\r
the \`Card\` block (UsePadding, ExtendedClass), wired into the shipped markup; class\r
mappings from src/scss/04-patterns/02-content/_card.scss.\r

Card Sectioned, Card Background and Card Item are separate blocks with their own\r
stories (CardSectioned / CardBackground / CardItem).`}}}},e={args:{usePadding:!0,extendedClass:""},argTypes:{usePadding:x,extendedClass:y},render:({usePadding:u,extendedClass:g})=>d(`<div class="${w("card",!u&&"padding-none",g)}" style="max-width:320px;">A simple card surface with border, radius, shadow and padding.</div>`)},a={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default Card with padding — set <code>UsePadding</code> to False to remove inner spacing."}}},render:()=>d(C())},r={tags:["docs-example"],name:"Card composition",parameters:{layout:"padded",docs:{description:{story:"Compose a richer layout inside a Card — header, highlighted row, summary lines, and a full-width action."}}},render:()=>d(h())},P=["Playground","BasicUsage","CardComposition"];var s,n,o;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    usePadding: true,
    extendedClass: ''
  },
  argTypes: {
    usePadding: usePaddingArgType,
    extendedClass: extendedClassArgType
  },
  render: ({
    usePadding,
    extendedClass
  }) => renderStatic(\`<div class="\${cls('card', !usePadding && 'padding-none', extendedClass)}" style="max-width:320px;">A simple card surface with border, radius, shadow and padding.</div>\`)
}`,...(o=(n=e.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};var t,i,c;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default Card with padding — set <code>UsePadding</code> to False to remove inner spacing.'
      }
    }
  },
  render: () => renderStatic(basicCardMarkup())
}`,...(c=(i=a.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var p,m,l;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Card composition',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Compose a richer layout inside a Card — header, highlighted row, summary lines, and a full-width action.'
      }
    }
  },
  render: () => renderStatic(composedCardMarkup())
}`,...(l=(m=r.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};const v=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:a,CardComposition:r,Playground:e,__namedExportsOrder:P,default:f},Symbol.toStringTag,{value:"Module"}));export{a as B,v as C,r as a};
