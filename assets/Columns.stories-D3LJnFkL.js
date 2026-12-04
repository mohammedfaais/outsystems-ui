import{b as H}from"./iframe-C-L5kejL.js";import{e as K,c as U}from"./lowcode-DSD-55wB.js";import{l as V}from"./showcase-CMObrgjk.js";const J={title:"Patterns/Adaptive/Columns",parameters:{docs:{description:{component:`Columns family. Each story's controls mirror the low-code input parameters of the\r
matching OutSystemsUI block (extracted from the library OML), wired into the\r
shipped markup:\r
  Columns2..6           → equal-width columns\r
  Columns Medium L/R    → \`columns-medium-{left|right}\`: 1/3 + 2/3 split (small side flex:1, wide side flex:2)\r
  Columns Small L/R     → \`columns-small-{left|right}\`: 1/4 + 3/4 split (small side flex:1, wide side flex:3)\r

Shared params: GutterSize, TabletBehavior, PhoneBehavior, ExtendedClass.\r
Class mappings come from src/scss/04-patterns/01-adaptive/_columns.scss.\r

GutterSize → gutter-{key}  (keys from $osui-space-token-vars):\r
  None→gutter-none  XSmall→gutter-xs  Small→gutter-s    Base→gutter-base\r
  Medium→gutter-m   Large→gutter-l    XLarge→gutter-xl  XXLarge→gutter-xxl\r

TabletBehavior / PhoneBehavior → {device}-break-{key}:\r
  None→(no class)   BreakFirst→{device}-break-first   BreakLast→{device}-break-last\r
  BreakMiddle→{device}-break-middle   BreakAll→{device}-break-all`}}}},Q=["none","xs","s","base","m","l","xl","xxl"],z=["","first","last","middle","all"],Y={name:"GutterSize",control:"select",options:Q,description:"Size of the gutter (gap) between columns."},Z={name:"TabletBehavior",control:"select",options:z,description:"How columns stack on tablet. None = keep all columns. BreakFirst/Last/Middle/All = specific items break to full width."},ee={name:"PhoneBehavior",control:"select",options:z,description:"How columns stack on phone. None = keep all columns. BreakFirst/Last/Middle/All = specific items break to full width."};function d(e,l){return l!==""&&`${e}-break-${l}`}function se(e){return`<div class="columns-item"><div class="card" style="padding:16px;text-align:center;">${e}</div></div>`}function F(e,l,n){const{gutterSize:m,tabletBehavior:D,phoneBehavior:j,extendedClass:X}=n;return`
        <div class="${U("columns",e,`gutter-${m}`,d("tablet",D),d("phone",j),X)}">
            ${l.map(se).join("")}
        </div>`}function q(e,l){return H(V(e.map(([n,m])=>({label:n,html:`<div style="width:720px;max-width:100%;">${F(n,m,l)}</div>`}))).outerHTML)}const o=e=>Array.from({length:e},(l,n)=>`Column ${n+1}`),p={Columns2:["columns2",o(2)],Columns3:["columns3",o(3)],Columns4:["columns4",o(4)],Columns5:["columns5",o(5)],Columns6:["columns6",o(6)],ColumnsMediumLeft:["columns-medium-left",["Medium column","Wide column"]],ColumnsMediumRight:["columns-medium-right",["Wide column","Medium column"]],ColumnsSmallLeft:["columns-small-left",["Small column","Wide column"]],ColumnsSmallRight:["columns-small-right",["Wide column","Small column"]]},i={args:{gutterSize:"base",tabletBehavior:"all",phoneBehavior:"all",extendedClass:""},argTypes:{gutterSize:Y,tabletBehavior:Z,phoneBehavior:ee,extendedClass:K}},s={args:{block:"Columns2",...i.args},argTypes:{block:{name:"Block",control:"select",options:Object.keys(p),description:"Story-only: which of the nine Columns blocks to render."},...i.argTypes},render:({block:e,...l})=>{const[n,m]=p[e];return H(`<div style="width:720px;max-width:100%;">${F(n,[...m],l)}</div>`)}},r={tags:["docs-example"],...s,name:"Two columns",args:{...s.args,block:"Columns2"}},c={tags:["docs-example"],...s,name:"Medium left",args:{...s.args,block:"ColumnsMediumLeft"}},u={tags:["docs-example"],...s,name:"Small right",args:{...s.args,block:"ColumnsSmallRight"}},a={...i,render:e=>q([["columns2",o(2)],["columns3",o(3)],["columns4",o(4)],["columns5",o(5)],["columns6",o(6)]],e)},t={...i,render:e=>q([["columns-medium-left",["Medium column","Wide column"]],["columns-medium-right",["Wide column","Medium column"]],["columns-small-left",["Small column","Wide column"]],["columns-small-right",["Wide column","Small column"]]],e)},oe=["Playground","Columns2","ColumnsMediumLeft","ColumnsSmallRight","ColumnCounts","AsymmetricSplits"];var g,h,C,b,S;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    block: 'Columns2',
    ...SHARED_ARG_CONFIG.args
  },
  argTypes: {
    block: {
      name: 'Block',
      control: 'select',
      options: Object.keys(BLOCKS),
      description: 'Story-only: which of the nine Columns blocks to render.'
    },
    ...SHARED_ARG_CONFIG.argTypes
  },
  render: ({
    block,
    ...args
  }) => {
    const [variantClass, labels] = BLOCKS[block];
    return renderStatic(\`<div style="width:720px;max-width:100%;">\${columnsMarkup(variantClass, [...labels], args)}</div>\`);
  }
}`,...(C=(h=s.parameters)==null?void 0:h.docs)==null?void 0:C.source},description:{story:"One Columns block at a time, with every shared low-code parameter as a control.",...(S=(b=s.parameters)==null?void 0:b.docs)==null?void 0:S.description}}};var f,k,y,v,x;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  ...Playground,
  name: 'Two columns',
  args: {
    ...Playground.args,
    block: 'Columns2'
  }
}`,...(y=(k=r.parameters)==null?void 0:k.docs)==null?void 0:y.source},description:{story:"Docs-page examples: one fixed block each, same controls as the playground.",...(x=(v=r.parameters)==null?void 0:v.docs)==null?void 0:x.description}}};var B,M,w;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  tags: ['docs-example'],
  ...Playground,
  name: 'Medium left',
  args: {
    ...Playground.args,
    block: 'ColumnsMediumLeft'
  }
}`,...(w=(M=c.parameters)==null?void 0:M.docs)==null?void 0:w.source}}};var A,O,T;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  ...Playground,
  name: 'Small right',
  args: {
    ...Playground.args,
    block: 'ColumnsSmallRight'
  }
}`,...(T=(O=u.parameters)==null?void 0:O.docs)==null?void 0:T.source}}};var R,_,L,P,G;a.parameters={...a.parameters,docs:{...(R=a.parameters)==null?void 0:R.docs,source:{originalSource:`{
  ...SHARED_ARG_CONFIG,
  render: args => columnsBoard([['columns2', equalCols(2)], ['columns3', equalCols(3)], ['columns4', equalCols(4)], ['columns5', equalCols(5)], ['columns6', equalCols(6)]], args)
}`,...(L=(_=a.parameters)==null?void 0:_.docs)==null?void 0:L.source},description:{story:"Columns2 through Columns6, one per line.",...(G=(P=a.parameters)==null?void 0:P.docs)==null?void 0:G.description}}};var W,N,$,E,I;t.parameters={...t.parameters,docs:{...(W=t.parameters)==null?void 0:W.docs,source:{originalSource:`{
  ...SHARED_ARG_CONFIG,
  render: args => columnsBoard([['columns-medium-left', ['Medium column', 'Wide column']], ['columns-medium-right', ['Wide column', 'Medium column']], ['columns-small-left', ['Small column', 'Wide column']], ['columns-small-right', ['Wide column', 'Small column']]], args)
}`,...($=(N=t.parameters)==null?void 0:N.docs)==null?void 0:$.source},description:{story:"The four asymmetric splits (medium = 1/3 + 2/3, small = 1/4 + 3/4), one per line.",...(I=(E=t.parameters)==null?void 0:E.docs)==null?void 0:I.description}}};const ae=Object.freeze(Object.defineProperty({__proto__:null,AsymmetricSplits:t,ColumnCounts:a,Columns2:r,ColumnsMediumLeft:c,ColumnsSmallRight:u,Playground:s,__namedExportsOrder:oe,default:J},Symbol.toStringTag,{value:"Module"}));export{ae as C,r as a,c as b,u as c};
