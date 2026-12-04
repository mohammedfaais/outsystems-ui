import{u as m,r as c,o as D,P as E,c as $}from"./iframe-C-L5kejL.js";import{l as L}from"./showcase-CMObrgjk.js";const C=["none","xs","s","base","m","l","xl","xxl"],j={title:"Patterns/Adaptive/Gallery",argTypes:{rowItemsDesktop:{control:{type:"number",min:1,max:8},name:"RowItemsDesktop",description:"Number of items per row on desktop."},rowItemsTablet:{control:{type:"number",min:1,max:8},name:"RowItemsTablet",description:"Number of items per row on tablets."},rowItemsPhone:{control:{type:"number",min:1,max:8},name:"RowItemsPhone",description:"Number of items per row on phones."},itemsGap:{options:[...C],control:{type:"select",labels:{none:"None",xs:"Extra Small",s:"Small",base:"Base",m:"Medium",l:"Large",xl:"Extra Large",xxl:"XXLarge"}},name:"ItemsGap",description:"Gap between items (Space static entity), mapped to the `--space-*` variables."}},args:{rowItemsDesktop:3,rowItemsTablet:2,rowItemsPhone:1,itemsGap:"base"}},M="https://fastly.picsum.photos/id/58/1280/853.jpg?hmac=YO3QnOm9TpyM5DqsJjoM4CHg8oIq4cMWLpd9ALoP908";function B(e){const t=Array.from({length:6},()=>`<div data-container=""><img data-image="" style="height:100%;" src="${M}" alt=""></div>`).join("");return`<div ${D(e)} class="osui-gallery"><div class="list">${t}</div></div>`}function p(e,t,a){const s=E();s.GalleryAPI.Create(e,$({RowItemsDesktop:3,RowItemsTablet:2,RowItemsPhone:1,ItemsGap:"base",...t})),s.GalleryAPI.Initialize(e),a(()=>{var o,i;return(i=(o=s.GalleryAPI).Dispose)==null?void 0:i.call(o,e)})}const l={render:e=>{const t=m("gallery");return c(B(t),(a,s)=>p(t,{RowItemsDesktop:e.rowItemsDesktop,RowItemsTablet:e.rowItemsTablet,RowItemsPhone:e.rowItemsPhone,ItemsGap:e.itemsGap},s))}},O=[{name:"Sintra ridge loop",length:"12 km",level:"Moderate"},{name:"Arrábida coast path",length:"8 km",level:"Easy"},{name:"Peneda-Gerês lakes",length:"21 km",level:"Hard"},{name:"Douro vineyard walk",length:"6 km",level:"Easy"},{name:"Serra da Estrela summit",length:"15 km",level:"Hard"},{name:"Alentejo cork forest",length:"9 km",level:"Moderate"},{name:"Azores crater rim",length:"11 km",level:"Moderate"},{name:"Madeira levada trail",length:"14 km",level:"Moderate"}];function N(e){const t=O.map(a=>`
            <div data-container="">
                <div class="card card-sectioned flex-direction-column">
                    <div class="card-image"><img data-image="" src="${M}" alt="" style="aspect-ratio:3/2;object-fit:cover;width:100%;display:block;"></div>
                    <div class="card-sectioned-top flex-direction-column">
                        <div class="card-title">${a.name}</div>
                        <div class="card-content">${a.length} · ${a.level}</div>
                    </div>
                </div>
            </div>`).join("");return`<div ${D(e)} class="osui-gallery"><div class="list">${t}</div></div>`}const d={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults: <code>RowItemsDesktop</code> 4, <code>RowItemsTablet</code> 3, <code>RowItemsPhone</code> 1 and <code>ItemsGap</code> Base. A List inside the Content placeholder supplies the items; the Gallery turns them into a responsive grid."}}},render:()=>{const e=m("gallery");return c(N(e),(t,a)=>p(e,{RowItemsDesktop:4,RowItemsTablet:3,RowItemsPhone:1,ItemsGap:"base"},a))}};function A(e){const t=e.map(s=>({...s,id:m("gallery")})),a=L(t.map(({label:s,id:o})=>({label:s,html:`<div style="width:560px;">${B(o)}</div>`})),{direction:"row",gap:24,wrap:!0,zoom:.5});return c(a.outerHTML,(s,o)=>{for(const{id:i,overrides:_}of t)p(i,_,o)})}const r={tags:["docs-example"],name:"Items per row",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>RowItemsDesktop</code> at 2, 3 and 4 (with <code>RowItemsTablet</code> matching). Each device parameter writes its own CSS variable, so the same list reflows per breakpoint without extra markup."}}},render:()=>A([2,3,4].map(e=>({label:`${e} columns`,overrides:{RowItemsDesktop:e,RowItemsTablet:e}})))},n={tags:["docs-example"],name:"Items gap",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>ItemsGap</code> at Small, Base and ExtraLarge. The value is a Space entity record and resolves to the matching <code>--space-*</code> variable for both row and column gaps."}}},render:()=>A(["s","base","xl"].map(e=>({label:e,overrides:{ItemsGap:e}})))},z=["Playground","BasicUsage","Columns","Gaps"];var u,g,I;l.parameters={...l.parameters,docs:{...(u=l.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => {
    const id = uid('gallery');
    return renderPattern(galleryMarkup(id), (_root, register) => initGallery(id, {
      RowItemsDesktop: args.rowItemsDesktop,
      RowItemsTablet: args.rowItemsTablet,
      RowItemsPhone: args.rowItemsPhone,
      ItemsGap: args.itemsGap
    }, register));
  }
}`,...(I=(g=l.parameters)==null?void 0:g.docs)==null?void 0:I.source}}};var w,h,y;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults: <code>RowItemsDesktop</code> 4, <code>RowItemsTablet</code> 3, <code>RowItemsPhone</code> 1 and <code>ItemsGap</code> Base. A List inside the Content placeholder supplies the items; the Gallery turns them into a responsive grid.'
      }
    }
  },
  render: () => {
    const id = uid('gallery');
    return renderPattern(trailGalleryMarkup(id), (_root, register) => initGallery(id, {
      RowItemsDesktop: 4,
      RowItemsTablet: 3,
      RowItemsPhone: 1,
      ItemsGap: 'base'
    }, register));
  }
}`,...(y=(h=d.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};var b,v,k,G,R;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Items per row',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>RowItemsDesktop</code> at 2, 3 and 4 (with <code>RowItemsTablet</code> matching). Each device parameter writes its own CSS variable, so the same list reflows per breakpoint without extra markup.'
      }
    }
  },
  render: () => galleryBoard([2, 3, 4].map(columns => ({
    label: \`\${columns} columns\`,
    overrides: {
      RowItemsDesktop: columns,
      RowItemsTablet: columns
    }
  })))
}`,...(k=(v=r.parameters)==null?void 0:v.docs)==null?void 0:k.source},description:{story:"RowItemsDesktop at 2 / 3 / 4 columns.",...(R=(G=r.parameters)==null?void 0:G.docs)==null?void 0:R.description}}};var x,P,f,T,S;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Items gap',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>ItemsGap</code> at Small, Base and ExtraLarge. The value is a Space entity record and resolves to the matching <code>--space-*</code> variable for both row and column gaps.'
      }
    }
  },
  render: () => galleryBoard(['s', 'base', 'xl'].map(gap => ({
    label: gap,
    overrides: {
      ItemsGap: gap
    }
  })))
}`,...(f=(P=n.parameters)==null?void 0:P.docs)==null?void 0:f.source},description:{story:"The ItemsGap scale at s / base / xl.",...(S=(T=n.parameters)==null?void 0:T.docs)==null?void 0:S.description}}};const U=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:d,Columns:r,Gaps:n,Playground:l,__namedExportsOrder:z,default:j},Symbol.toStringTag,{value:"Module"}));export{d as B,r as C,U as G,n as a};
