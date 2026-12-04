import{b as t}from"./iframe-C-L5kejL.js";import{e as A,C as _,b as P,c as l}from"./lowcode-DSD-55wB.js";import{c as H,l as w}from"./showcase-CMObrgjk.js";const U={title:"Patterns/Numbers/Icon Badge",parameters:{docs:{description:{component:`IconBadge — low-code input parameters from the library OML wired as Storybook controls.\r
Class mappings come from src/scss/04-patterns/05-numbers/_icon-badge.scss and _badge.scss.\r

  Number   → text content of the inner badge span\r
  Color    → background-{value} on the inner .badge (or background-{value}-lightest when IsLight=true)\r
  IsLight  → appends -lightest to the background class (\`transparent\` has no variant)`}}}};function d({number:e,color:i,isLight:M,extendedClass:O}){const N=P(i,M);return`
        <div class="${l("icon-badge",O)}">
            <div><i class="icon ph ph-bell" style="font-size: 2em;"></i></div>
            <div class="${l("badge","border-radius-rounded",N,"OSInline")}"><span class="OSFillParent">${e}</span></div>
        </div>`}const c={number:3,color:"primary",isLight:!1,extendedClass:""},o={args:{...c},argTypes:{number:{name:"Number",control:{type:"number",min:0,step:1},description:"Number to be displayed."},color:{name:"Color",control:"select",options:_,description:"Background color of the Badge."},isLight:{name:"IsLight",control:"boolean",description:"Use the lightest color version for the background and the darker color version for text."},extendedClass:A},render:e=>t(d(e))},n={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"A bell icon in the Icon placeholder with <code>Number</code> 3 on its top-right corner, in the Primary <code>Color</code>."}}},render:()=>t(d({...c}))},a={tags:["docs-example"],name:"Counts",parameters:{layout:"padded",docs:{description:{story:"The badge keeps a 16px minimum and grows with the <code>Number</code>; the ring (<code>--osui-icon-badge-ring-color</code>) separates it from the icon."}}},render:()=>t(w([7,42,128].map(e=>({label:String(e),html:d({...c,number:e})})),{direction:"row",gap:32}).outerHTML)},s={tags:["docs-example"],name:"Light style",parameters:{layout:"padded",docs:{description:{story:"<code>IsLight</code> True on three <code>Color</code> families — the badge takes the subtle tint and the darker text of the same colour."}}},render:()=>t(w(["primary","green","red"].map(e=>({label:e,html:d({...c,color:e,isLight:!0})})),{direction:"row",gap:32}).outerHTML)},r={parameters:{controls:{disable:!0}},render:()=>t(H((e,i)=>d({...c,color:e,isLight:i})).outerHTML)},$=["Playground","BasicUsage","Counts","LightStyle","Colors"];var p,m,g;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  },
  argTypes: {
    number: {
      name: 'Number',
      control: {
        type: 'number',
        min: 0,
        step: 1
      },
      description: 'Number to be displayed.'
    },
    color: {
      name: 'Color',
      control: 'select',
      options: COLOR_OPTIONS,
      description: 'Background color of the Badge.'
    },
    isLight: {
      name: 'IsLight',
      control: 'boolean',
      description: 'Use the lightest color version for the background and the darker color version for text.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(iconBadgeMarkup(args))
}`,...(g=(m=o.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var u,h,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A bell icon in the Icon placeholder with <code>Number</code> 3 on its top-right corner, in the Primary <code>Color</code>.'
      }
    }
  },
  render: () => renderStatic(iconBadgeMarkup({
    ...baseArgs
  }))
}`,...(b=(h=n.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var y,L,C;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Counts',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The badge keeps a 16px minimum and grows with the <code>Number</code>; the ring (<code>--osui-icon-badge-ring-color</code>) separates it from the icon.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([7, 42, 128].map(number => ({
    label: String(number),
    html: iconBadgeMarkup({
      ...baseArgs,
      number
    })
  })), {
    direction: 'row',
    gap: 32
  }).outerHTML)
}`,...(C=(L=a.parameters)==null?void 0:L.docs)==null?void 0:C.source}}};var f,k,B;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Light style',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsLight</code> True on three <code>Color</code> families — the badge takes the subtle tint and the darker text of the same colour.'
      }
    }
  },
  render: () => renderStatic(labeledBoard(['primary', 'green', 'red'].map(color => ({
    label: color,
    html: iconBadgeMarkup({
      ...baseArgs,
      color,
      isLight: true
    })
  })), {
    direction: 'row',
    gap: 32
  }).outerHTML)
}`,...(B=(k=s.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var S,x,T,I,v;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(colorBoard((color, isLight) => iconBadgeMarkup({
    ...baseArgs,
    color,
    isLight
  })).outerHTML)
}`,...(T=(x=r.parameters)==null?void 0:x.docs)==null?void 0:T.source},description:{story:"Every Color swatch on the inner badge, solid and IsLight.",...(v=(I=r.parameters)==null?void 0:I.docs)==null?void 0:v.description}}};const R=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:n,Colors:r,Counts:a,LightStyle:s,Playground:o,__namedExportsOrder:$,default:U},Symbol.toStringTag,{value:"Module"}));export{n as B,a as C,R as I,s as L};
