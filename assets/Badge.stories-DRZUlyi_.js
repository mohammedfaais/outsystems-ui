import{b as t}from"./iframe-C-L5kejL.js";import{e as G,C as J,b as K,l as Q,c as V}from"./lowcode-DSD-55wB.js";import{c as W,l as p}from"./showcase-CMObrgjk.js";const X={title:"Patterns/Numbers/Badge",parameters:{docs:{description:{component:`Badge — low-code input parameters from the library OML wired as Storybook controls.\r
Class mappings come from src/scss/04-patterns/05-numbers/_badge.scss.\r

  Number   → text content of the badge span\r
  Color    → background-{value} (or background-{value}-lightest when IsLight=true)\r
  Size     → badge-small | badge-medium (no class = default size)\r
  Shape    → border-radius-none | border-radius-soft | border-radius-rounded | border-radius-circle\r
  IsLight  → appends -lightest to the background class (\`transparent\` has no variant)`}}}},$=["","small","medium"],U=["none","soft","rounded","circle"];function o({number:e,color:l,size:m,shape:u,isLight:g,extendedClass:D}){const Z=K(l,g),j=g?Q(l):"",F=u?`border-radius-${u}`:"",q=m?`badge-${m}`:"";return`<div class="${V("badge",q,F,Z,j,"OSInline",D)}"><span class="OSFillParent">${e}</span></div>`}const r={number:3,color:"primary",size:"medium",shape:"rounded",isLight:!1,extendedClass:""},d={args:{...r},argTypes:{number:{name:"Number",control:{type:"number",min:0,step:1},description:"Number to be displayed."},color:{name:"Color",control:"select",options:J,description:"Background color of the Block."},size:{name:"Size",control:"select",options:$,description:"Set the size of the Badge (small / medium)."},shape:{name:"Shape",control:"select",options:U,description:"Set the shape of the Badge (border-radius variant)."},isLight:{name:"IsLight",control:"boolean",description:"Use the lightest color version for the background and the darker color version for text."},extendedClass:G},render:e=>t(o(e))},Y=["primary","green","orange","red"],c={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Studio defaults — <code>Number</code> 3, <code>Color</code> Primary, <code>Shape</code> Rounded and no <code>Size</code> (the compact 20px pill)."}}},render:()=>t(o({...r,size:""}))},i={tags:["docs-example"],name:"Light style",parameters:{layout:"padded",docs:{description:{story:"Solid colour above, <code>IsLight</code> True below: the background switches to the <code>-lightest</code> tint and the text to the darker tone of the same family."}}},render:()=>t(p(Y.map(e=>({label:e,html:`<div style="display:flex;gap:8px;align-items:center;">${o({...r,size:"",color:e})}${o({...r,size:"",color:e,isLight:!0})}</div>`})),{direction:"row"}).outerHTML)},a={tags:["docs-example"],name:"Sizes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"The three <code>Size</code> values: empty (default, 20px), Small (<code>.badge-small</code>, 16px) and Medium (<code>.badge-medium</code>, 28px)."}}},render:()=>t(p($.map(e=>({label:e||"default",html:o({...r,size:e})})),{direction:"row"}).outerHTML)},s={tags:["docs-example"],name:"Shapes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>Shape</code> Sharp, SoftRounded and Rounded map to <code>border-radius-none</code>, <code>-soft</code> and <code>-rounded</code>; the last cell adds <code>border-radius-circle</code> through <code>ExtendedClass</code>."}}},render:()=>t(p(U.map(e=>({label:e,html:o({...r,shape:e})})),{direction:"row"}).outerHTML)},n={parameters:{controls:{disable:!0}},render:()=>t(W((e,l)=>o({...r,color:e,isLight:l})).outerHTML)},ee=["Playground","BasicUsage","LightStyle","Sizes","Shapes","Colors"];var h,b,S;d.parameters={...d.parameters,docs:{...(h=d.parameters)==null?void 0:h.docs,source:{originalSource:`{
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
      description: 'Background color of the Block.'
    },
    size: {
      name: 'Size',
      control: 'select',
      options: SIZE_OPTIONS,
      description: 'Set the size of the Badge (small / medium).'
    },
    shape: {
      name: 'Shape',
      control: 'select',
      options: SHAPE_OPTIONS,
      description: 'Set the shape of the Badge (border-radius variant).'
    },
    isLight: {
      name: 'IsLight',
      control: 'boolean',
      description: 'Use the lightest color version for the background and the darker color version for text.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(badgeMarkup(args))
}`,...(S=(b=d.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var y,f,x;c.parameters={...c.parameters,docs:{...(y=c.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Studio defaults — <code>Number</code> 3, <code>Color</code> Primary, <code>Shape</code> Rounded and no <code>Size</code> (the compact 20px pill).'
      }
    }
  },
  render: () => renderStatic(badgeMarkup({
    ...baseArgs,
    size: ''
  }))
}`,...(x=(f=c.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var O,L,C;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Light style',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Solid colour above, <code>IsLight</code> True below: the background switches to the <code>-lightest</code> tint and the text to the darker tone of the same family.'
      }
    }
  },
  render: () => renderStatic(labeledBoard(DOC_COLORS.map(color => ({
    label: color,
    html: \`<div style="display:flex;gap:8px;align-items:center;">\${badgeMarkup({
      ...baseArgs,
      size: '',
      color
    })}\${badgeMarkup({
      ...baseArgs,
      size: '',
      color,
      isLight: true
    })}</div>\`
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(C=(L=i.parameters)==null?void 0:L.docs)==null?void 0:C.source}}};var z,T,k,B,v;a.parameters={...a.parameters,docs:{...(z=a.parameters)==null?void 0:z.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Sizes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'The three <code>Size</code> values: empty (default, 20px), Small (<code>.badge-small</code>, 16px) and Medium (<code>.badge-medium</code>, 28px).'
      }
    }
  },
  render: () => renderStatic(labeledBoard(SIZE_OPTIONS.map(size => ({
    label: size || 'default',
    html: badgeMarkup({
      ...baseArgs,
      size
    })
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(k=(T=a.parameters)==null?void 0:T.docs)==null?void 0:k.source},description:{story:"Default (compact), small and medium sizes side by side.",...(v=(B=a.parameters)==null?void 0:B.docs)==null?void 0:v.description}}};var M,I,P,_,N;s.parameters={...s.parameters,docs:{...(M=s.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Shapes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Shape</code> Sharp, SoftRounded and Rounded map to <code>border-radius-none</code>, <code>-soft</code> and <code>-rounded</code>; the last cell adds <code>border-radius-circle</code> through <code>ExtendedClass</code>.'
      }
    }
  },
  render: () => renderStatic(labeledBoard(SHAPE_OPTIONS.map(shape => ({
    label: shape,
    html: badgeMarkup({
      ...baseArgs,
      shape
    })
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(P=(I=s.parameters)==null?void 0:I.docs)==null?void 0:P.source},description:{story:"The four border-radius shapes at the same size and color.",...(N=(_=s.parameters)==null?void 0:_.docs)==null?void 0:N.description}}};var w,A,H,E,R;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(colorBoard((color, isLight) => badgeMarkup({
    ...baseArgs,
    color,
    isLight
  })).outerHTML)
}`,...(H=(A=n.parameters)==null?void 0:A.docs)==null?void 0:H.source},description:{story:"Every Color swatch as a solid and an IsLight badge.",...(R=(E=n.parameters)==null?void 0:E.docs)==null?void 0:R.description}}};const se=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:c,Colors:n,LightStyle:i,Playground:d,Shapes:s,Sizes:a,__namedExportsOrder:ee,default:X},Symbol.toStringTag,{value:"Module"}));export{se as B,i as L,a as S,c as a,s as b};
