import{b as r}from"./iframe-C-L5kejL.js";import{e as re,C as ae,b as G,l as J,c as K}from"./lowcode-DSD-55wB.js";import{c as se,l as Q}from"./showcase-CMObrgjk.js";const f="display:flex;justify-content:center;width:100%;";function x(e,a,p,n,g,h=""){const S=G(e,n),y=n?J(e):"",b=`border-radius-${p}`,ee=`tag-${a}`;return`<div class="${K("tag",ee,b,S,y,"OSInline",h)}">${g}</div>`}const te={title:"Patterns/Content/Tag"},X=["","small","medium"],Y=["none","soft","rounded","circle"];function m({color:e,size:a,shape:p,isLight:n,extendedClass:g}){const h=G(e,n),S=n?J(e):"",y=p?`border-radius-${p}`:"",b=a?`tag-${a}`:"";return`<div class="${K("tag",b,y,h,S,"OSInline",g)}">Label</div>`}const u={color:"primary",size:"medium",shape:"rounded",isLight:!1,extendedClass:""},d={args:{...u},argTypes:{color:{name:"Color",control:"select",options:ae,description:"Background color of the Block."},size:{name:"Size",control:"select",options:X,description:"Set the size of the Tag (small / medium)."},shape:{name:"Shape",control:"select",options:Y,description:"Set the shape of the Tag (border-radius variant)."},isLight:{name:"IsLight",control:"boolean",description:"Use the lightest color version for the background and the darker color version for text."},extendedClass:re},render:e=>r(m(e))},i={tags:["docs-example"],name:"Default style",parameters:{layout:"padded"},render:()=>r(`<div style="${f}">${x("primary","medium","rounded",!1,"Label")}</div>`)},l={tags:["docs-example"],name:"Light style",parameters:{layout:"padded"},render:()=>r(`<div style="${f}">${x("primary","medium","rounded",!0,"Label")}</div>`)},c={tags:["docs-example"],name:"Colour variants",parameters:{layout:"padded"},render:()=>r(`<div style="${f}display:flex;flex-wrap:wrap;gap:8px;max-width:480px;">${["primary","success","warning","error","info"].map(e=>x(e,"medium","rounded",!1,e)).join("")}</div>`)},s={parameters:{controls:{disable:!0}},render:()=>r(se((e,a)=>m({...u,color:e,isLight:a})).outerHTML)},t={parameters:{controls:{disable:!0}},render:()=>r(Q(X.map(e=>({label:e||"default",html:m({...u,size:e})})),{direction:"row"}).outerHTML)},o={parameters:{controls:{disable:!0}},render:()=>r(Q(Y.map(e=>({label:e,html:m({...u,shape:e})})),{direction:"row"}).outerHTML)},oe=["Playground","DefaultStyle","LightStyle","ColourVariants","Colors","Sizes","Shapes"];var C,O,T;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  },
  argTypes: {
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
      description: 'Set the size of the Tag (small / medium).'
    },
    shape: {
      name: 'Shape',
      control: 'select',
      options: SHAPE_OPTIONS,
      description: 'Set the shape of the Tag (border-radius variant).'
    },
    isLight: {
      name: 'IsLight',
      control: 'boolean',
      description: 'Use the lightest color version for the background and the darker color version for text.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(tagMarkup(args))
}`,...(T=(O=d.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var v,L,M;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Default style',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="\${DEMO_WRAP}">\${tagMarkupDoc('primary', 'medium', 'rounded', false, 'Label')}</div>\`)
}`,...(M=(L=i.parameters)==null?void 0:L.docs)==null?void 0:M.source}}};var P,$,k;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Light style',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="\${DEMO_WRAP}">\${tagMarkupDoc('primary', 'medium', 'rounded', true, 'Label')}</div>\`)
}`,...(k=($=l.parameters)==null?void 0:$.docs)==null?void 0:k.source}}};var _,I,z;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Colour variants',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="\${DEMO_WRAP}display:flex;flex-wrap:wrap;gap:8px;max-width:480px;">\${['primary', 'success', 'warning', 'error', 'info'].map(c => tagMarkupDoc(c, 'medium', 'rounded', false, c)).join('')}</div>\`)
}`,...(z=(I=c.parameters)==null?void 0:I.docs)==null?void 0:z.source}}};var w,A,D,E,B;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(colorBoard((color, isLight) => tagMarkup({
    ...baseArgs,
    color,
    isLight
  })).outerHTML)
}`,...(D=(A=s.parameters)==null?void 0:A.docs)==null?void 0:D.source},description:{story:"Every Color swatch as a solid and an IsLight tag.",...(B=(E=s.parameters)==null?void 0:E.docs)==null?void 0:B.description}}};var H,N,R,j,W;t.parameters={...t.parameters,docs:{...(H=t.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(SIZE_OPTIONS.map(size => ({
    label: size || 'default',
    html: tagMarkup({
      ...baseArgs,
      size
    })
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(R=(N=t.parameters)==null?void 0:N.docs)==null?void 0:R.source},description:{story:"Default (compact), small and medium sizes side by side.",...(W=(j=t.parameters)==null?void 0:j.docs)==null?void 0:W.description}}};var Z,U,V,q,F;o.parameters={...o.parameters,docs:{...(Z=o.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(SHAPE_OPTIONS.map(shape => ({
    label: shape,
    html: tagMarkup({
      ...baseArgs,
      shape
    })
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(V=(U=o.parameters)==null?void 0:U.docs)==null?void 0:V.source},description:{story:"The four border-radius shapes at the same size and color.",...(F=(q=o.parameters)==null?void 0:q.docs)==null?void 0:F.description}}};const le=Object.freeze(Object.defineProperty({__proto__:null,Colors:s,ColourVariants:c,DefaultStyle:i,LightStyle:l,Playground:d,Shapes:o,Sizes:t,__namedExportsOrder:oe,default:te},Symbol.toStringTag,{value:"Module"}));export{c as C,i as D,l as L,le as T};
