import{b as o}from"./iframe-C-L5kejL.js";import{e as D,c as I}from"./lowcode-DSD-55wB.js";import{l as R}from"./showcase-CMObrgjk.js";const W="/outsystems-ui/assets/blank-slate-empty-projects.png",G="/outsystems-ui/assets/blank-slate-empty-files.png";function L(e){return`<img class="sb-bs-illust-img" src="${e}" alt="" aria-hidden="true" />`}function N(){return L(W)}function z(){return L(G)}function Y(e,t){return`<div class="sb-blank-slate-title">${e}</div>
        <p class="sb-blank-slate-lead">${t}</p>`}function U(e){return`<div class="blank-slate-actions sb-blank-slate-actions">${e.map(({label:d,variant:c,icon:i})=>{const p=c==="primary"?"btn btn-primary":"btn",u=i?`<i class="icon ph ${i}" aria-hidden="true"></i>`:"";return`<button data-button class="${p}" type="button">${u}<span>${d}</span></button>`}).join("")}</div>`}function h({fullHeight:e=!1,title:t,description:d,withActions:c=!0,actions:i=[{label:"Create project",variant:"primary"}],illustration:p=N(),wrapperStyle:u,extendedClass:O}){const P=c?U(i):"",m=`
        <div class="${I("blank-slate",e&&"large",O)}">
            <div>
                <div class="blank-slate-icon sb-blank-slate-illust">${p}</div>
                <div class="blank-slate-description">${Y(t,d)}</div>
                ${P}
            </div>
        </div>`,b=u??(e?"height:360px;width:100%;box-sizing:border-box":void 0);return b?`<div style="${b}">${m}</div>`:m}const K="height:360px;width:100%;box-sizing:border-box;border:1px solid var(--color-border);border-radius:8px;overflow:hidden;background:var(--color-background-surface);",j={title:"No projects yet",description:"Create a project to organize tasks, files, and conversations in one place.",actions:[{label:"Create project",variant:"primary",icon:"ph-plus"}],illustration:N()},J={title:"No files found",description:"Your search did not match any projects. Try different keywords or clear the search.",illustration:z()},q={title:"Patterns/Content/Blank Slate"};function g({fullHeight:e,extendedClass:t}){return`
        <div class="${I("blank-slate",e&&"large",t)}" style="max-width:420px;text-align:center;">
            <div>
                <div class="blank-slate-icon"><i class="icon ph ph-tray"></i></div>
                <div class="blank-slate-description">No records have been added yet.</div>
                <div class="blank-slate-actions"><button class="btn btn-primary"><span>Create item</span></button></div>
            </div>
        </div>`}const n={args:{fullHeight:!0,extendedClass:""},argTypes:{fullHeight:{name:"FullHeight",control:"boolean",description:"When True, displays a larger BlankSlate taking full page height. Maps to `.large` on the root element."},extendedClass:D},render:e=>o(g(e))},r={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"First-use empty state — illustration in the Icon placeholder, title and lead in Description, primary action in Actions. <code>FullHeight</code> is False."}}},render:()=>o(h({fullHeight:!1,...j}))},s={tags:["docs-example"],name:"Full height",parameters:{layout:"padded",docs:{description:{story:"<code>FullHeight</code> is True — the root gets <code>.large</code> and fills the available height with a bigger illustration."}}},render:()=>o(h({fullHeight:!0,...j,wrapperStyle:K}))},l={tags:["docs-example"],name:"Without actions",parameters:{layout:"padded",docs:{description:{story:"Search with no results — leave the Actions placeholder empty when no call to action is needed."}}},render:()=>o(h({fullHeight:!1,withActions:!1,...J}))},a={parameters:{controls:{disable:!0}},render:()=>o(R([{label:"default",html:g({fullHeight:!1,extendedClass:""})},{label:"large (FullHeight)",html:g({fullHeight:!0,extendedClass:""})}],{direction:"row",gap:48}).outerHTML)},Q=["Playground","BasicUsage","FullHeight","WithoutActions","Sizes"];var f,y,k;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    fullHeight: true,
    extendedClass: ''
  },
  argTypes: {
    fullHeight: {
      name: 'FullHeight',
      control: 'boolean',
      description: 'When True, displays a larger BlankSlate taking full page height. Maps to \`.large\` on the root element.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(blankSlateMarkup(args))
}`,...(k=(y=n.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var S,v,H;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'First-use empty state — illustration in the Icon placeholder, title and lead in Description, primary action in Actions. <code>FullHeight</code> is False.'
      }
    }
  },
  render: () => renderStatic(blankSlateMarkupDoc({
    fullHeight: false,
    ...ONBOARDING
  }))
}`,...(H=(v=r.parameters)==null?void 0:v.docs)==null?void 0:H.source}}};var x,A,F;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Full height',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>FullHeight</code> is True — the root gets <code>.large</code> and fills the available height with a bigger illustration.'
      }
    }
  },
  render: () => renderStatic(blankSlateMarkupDoc({
    fullHeight: true,
    ...ONBOARDING,
    wrapperStyle: FULL_HEIGHT_AREA
  }))
}`,...(F=(A=s.parameters)==null?void 0:A.docs)==null?void 0:F.source}}};var M,T,C;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Without actions',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Search with no results — leave the Actions placeholder empty when no call to action is needed.'
      }
    }
  },
  render: () => renderStatic(blankSlateMarkupDoc({
    fullHeight: false,
    withActions: false,
    ...SEARCH_EMPTY
  }))
}`,...(C=(T=l.parameters)==null?void 0:T.docs)==null?void 0:C.source}}};var _,w,B,E,$;a.parameters={...a.parameters,docs:{...(_=a.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'default',
    html: blankSlateMarkup({
      fullHeight: false,
      extendedClass: ''
    })
  }, {
    label: 'large (FullHeight)',
    html: blankSlateMarkup({
      fullHeight: true,
      extendedClass: ''
    })
  }], {
    direction: 'row',
    gap: 48
  }).outerHTML)
}`,...(B=(w=a.parameters)==null?void 0:w.docs)==null?void 0:B.source},description:{story:"Compact (FullHeight off) next to the `.large` full-height variant.",...($=(E=a.parameters)==null?void 0:E.docs)==null?void 0:$.description}}};const ee=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:r,FullHeight:s,Playground:n,Sizes:a,WithoutActions:l,__namedExportsOrder:Q,default:q},Symbol.toStringTag,{value:"Module"}));export{ee as B,s as F,l as W,r as a};
