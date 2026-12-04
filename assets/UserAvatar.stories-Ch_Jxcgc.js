import{b as r}from"./iframe-C-L5kejL.js";import{e as ce,C as me,b as ne,l as oe,c as ie}from"./lowcode-DSD-55wB.js";import{c as pe,l as T}from"./showcase-CMObrgjk.js";const ue="display:flex;justify-content:center;width:100%;",ge="/outsystems-ui/assets/placeholder-card.svg";function M(e,a,d,b,c,m,f=""){const v=ne(d,m),y=m?oe(d):"",I=c?`border-radius-${c}`:"",x=`avatar-${b}`,A=`user initials, ${S(e)}`,C=a?`<img src="${a}" alt="${e}" />`:`<span class="OSFillParent">${S(e)}</span>`;return`<div style="${ue}"><div class="${ie("avatar",x,I,v,y,f)}" role="img" aria-label="${A}">${C}</div></div>`}const he={title:"Patterns/Content/User Avatar"},le=["","small","medium"],de=["none","soft","rounded","circle"];function S(e){return e.trim().split(/\s+/).map(a=>a[0]??"").join("").slice(0,2).toUpperCase()}function i({name:e,image:a,color:d,size:b,shape:c,isLight:m,extendedClass:f}){const v=ne(d,m),y=m?oe(d):"",I=c?`border-radius-${c}`:"",x=b?`avatar-${b}`:"",A=`user initials, ${S(e)}`,C=a?`<img src="${a}" alt="${e}" />`:`<span class="OSFillParent">${S(e)}</span>`;return`<div class="${ie("avatar",x,I,v,y,f)}" role="img" aria-label="${A}">${C}</div>`}const l={name:"John Doe",image:"",color:"primary",size:"medium",shape:"rounded",isLight:!1,extendedClass:""},be="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#94a3b8"/><circle cx="24" cy="18" r="8" fill="#e2e8f0"/><path d="M8 44c0-9 7-14 16-14s16 5 16 14" fill="#e2e8f0"/></svg>'),p={args:{...l},argTypes:{name:{name:"Name",control:"text",description:"Name of the user (used for initials and aria-label)."},image:{name:"Image",control:"text",description:"Image URL of the user. When set, an image is shown instead of initials."},color:{name:"Color",control:"select",options:me,description:"Background color of the Block."},size:{name:"Size",control:"select",options:le,description:"Set the size of the Avatar (small / medium)."},shape:{name:"Shape",control:"select",options:de,description:"Set the shape of the Avatar (border-radius variant)."},isLight:{name:"IsLight",control:"boolean",description:"Use the lightest color version for the background and the darker color version for text."},extendedClass:ce},render:e=>r(i(e))},u={tags:["docs-example"],name:"Initials",parameters:{layout:"padded"},render:()=>r(M("John Doe","","primary","medium","rounded",!1))},g={tags:["docs-example"],name:"With image",parameters:{layout:"padded"},render:()=>r(M("Jane Doe",ge,"primary","medium","circle",!1))},h={tags:["docs-example"],name:"Light style",parameters:{layout:"padded"},render:()=>r(M("Alex Kim","","primary","medium","rounded",!0))},s={parameters:{controls:{disable:!0}},render:()=>r(pe((e,a)=>i({...l,color:e,isLight:a})).outerHTML)},t={parameters:{controls:{disable:!0}},render:()=>r(T(le.map(e=>({label:e||"default",html:i({...l,size:e})})),{direction:"row"}).outerHTML)},n={parameters:{controls:{disable:!0}},render:()=>r(T(de.map(e=>({label:e,html:i({...l,shape:e})})),{direction:"row"}).outerHTML)},o={parameters:{controls:{disable:!0}},render:()=>r(T([{label:"initials",html:i({...l})},{label:"image",html:i({...l,image:be})}],{direction:"row"}).outerHTML)},Se=["Playground","Initials","WithImage","LightStyle","Colors","Sizes","Shapes","Types"];var O,L,k;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  },
  argTypes: {
    name: {
      name: 'Name',
      control: 'text',
      description: 'Name of the user (used for initials and aria-label).'
    },
    image: {
      name: 'Image',
      control: 'text',
      description: 'Image URL of the user. When set, an image is shown instead of initials.'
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
      description: 'Set the size of the Avatar (small / medium).'
    },
    shape: {
      name: 'Shape',
      control: 'select',
      options: SHAPE_OPTIONS,
      description: 'Set the shape of the Avatar (border-radius variant).'
    },
    isLight: {
      name: 'IsLight',
      control: 'boolean',
      description: 'Use the lightest color version for the background and the darker color version for text.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(avatarMarkup(args))
}`,...(k=(L=p.parameters)==null?void 0:L.docs)==null?void 0:k.source}}};var _,$,P;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Initials',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(avatarMarkupDoc('John Doe', '', 'primary', 'medium', 'rounded', false))
}`,...(P=($=u.parameters)==null?void 0:$.docs)==null?void 0:P.source}}};var w,z,D;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'With image',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(avatarMarkupDoc('Jane Doe', CARD_IMG, 'primary', 'medium', 'circle', false))
}`,...(D=(z=g.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var N,B,E;h.parameters={...h.parameters,docs:{...(N=h.parameters)==null?void 0:N.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Light style',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(avatarMarkupDoc('Alex Kim', '', 'primary', 'medium', 'rounded', true))
}`,...(E=(B=h.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var H,R,U,W,J;s.parameters={...s.parameters,docs:{...(H=s.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(colorBoard((color, isLight) => avatarMarkup({
    ...baseArgs,
    color,
    isLight
  })).outerHTML)
}`,...(U=(R=s.parameters)==null?void 0:R.docs)==null?void 0:U.source},description:{story:"Every Color swatch as a solid and an IsLight avatar (initials type).",...(J=(W=s.parameters)==null?void 0:W.docs)==null?void 0:J.description}}};var j,G,Z,F,K;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(SIZE_OPTIONS.map(size => ({
    label: size || 'default',
    html: avatarMarkup({
      ...baseArgs,
      size
    })
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(Z=(G=t.parameters)==null?void 0:G.docs)==null?void 0:Z.source},description:{story:"Default (32px), small and medium sizes side by side.",...(K=(F=t.parameters)==null?void 0:F.docs)==null?void 0:K.description}}};var V,q,Q,X,Y;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(SHAPE_OPTIONS.map(shape => ({
    label: shape,
    html: avatarMarkup({
      ...baseArgs,
      shape
    })
  })), {
    direction: 'row'
  }).outerHTML)
}`,...(Q=(q=n.parameters)==null?void 0:q.docs)==null?void 0:Q.source},description:{story:"The four border-radius shapes at the same size and color.",...(Y=(X=n.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};var ee,ae,re,se,te;o.parameters={...o.parameters,docs:{...(ee=o.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'initials',
    html: avatarMarkup({
      ...baseArgs
    })
  }, {
    label: 'image',
    html: avatarMarkup({
      ...baseArgs,
      image: AVATAR_IMAGE
    })
  }], {
    direction: 'row'
  }).outerHTML)
}`,...(re=(ae=o.parameters)==null?void 0:ae.docs)==null?void 0:re.source},description:{story:"Initials type next to Image type (inline placeholder photo).",...(te=(se=o.parameters)==null?void 0:se.docs)==null?void 0:te.description}}};const Ie=Object.freeze(Object.defineProperty({__proto__:null,Colors:s,Initials:u,LightStyle:h,Playground:p,Shapes:n,Sizes:t,Types:o,WithImage:g,__namedExportsOrder:Se,default:he},Symbol.toStringTag,{value:"Module"}));export{u as I,h as L,Ie as U,g as W};
