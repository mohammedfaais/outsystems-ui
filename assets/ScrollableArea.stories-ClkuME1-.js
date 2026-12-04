import{b as L}from"./iframe-C-L5kejL.js";import{e as R,c as _}from"./lowcode-DSD-55wB.js";const P=["Horizontal","Vertical"],B=["Default","Compact","None"],j={Horizontal:"horizontal-scroll",Vertical:"vertical-scroll"},W={Default:"",Compact:"compact",None:"none"},F={orientation:{name:"Orientation",control:"inline-radio",options:[...P],description:"Choose from Horizontal or Vertical orientation."},scrollbarStyle:{name:"ScrollbarStyle",control:"inline-radio",options:[...B],description:"`None` hides the scrollbar; the area still scrolls."},height:{name:"Height",control:"text",description:"Height of the component. If empty, the height of the parent is used."},width:{name:"Width",control:"text",description:"Width of the component. If empty, the width of the parent is used."},extendedClass:R},U={title:"Patterns/Interaction/Scrollable Area",argTypes:F,args:{orientation:"Horizontal",scrollbarStyle:"Compact",height:"",width:"360px",extendedClass:""}};function M({height:e,width:t}){return _(e&&`--scrollable-area-height: ${e};`,t&&`--scrollable-area-width: ${t};`)}function D(e,t){return`
        <div data-block="Interaction.ScrollableArea">
            <div class="scrollable-area-content ${_(j[e.orientation],W[e.scrollbarStyle],e.extendedClass)}" style="${M(e)}">${t}</div>
        </div>`}const l=(e,t)=>L(D(e,t));function c(e,t){const i=t==="Horizontal"?"width: 160px;":"margin-block-end: 8px;";return Array.from({length:e},(p,d)=>`<div class="card" style="${i}">Item ${d+1}</div>`).join("")}const r={render:e=>l(e,c(12,e.orientation))};function Q(e){const t=[["Q3 revenue report","Edited 2 hours ago"],["Onboarding checklist","Edited yesterday"],["Brand guidelines","Edited 3 days ago"],["Roadmap 2026","Edited last week"],["Customer interviews","Edited last week"],["Pricing experiments","Edited 2 weeks ago"],["Support playbook","Edited 3 weeks ago"],["Hiring plan","Edited last month"]],i="width: 180px;";return t.map(([p,d])=>`<div class="card" style="${i}"><div class="font-semi-bold">${p}</div><div class="font-size-s text-neutral-7">${d}</div></div>`).join("")}const s={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Orientation Horizontal with the Default scrollbar: the cards sit on one line and the area scrolls sideways within the Width you set."}}},render:()=>l({orientation:"Horizontal",scrollbarStyle:"Default",height:"",width:"360px",extendedClass:""},Q())},o={tags:["docs-example"],name:"Vertical orientation",parameters:{layout:"padded",docs:{description:{story:"Orientation Vertical: the content stacks and scrolls up and down inside the Height you set — without a Height the area grows with its content and nothing scrolls."}}},args:{orientation:"Vertical",height:"320px",width:"320px"},render:e=>l(e,c(12,e.orientation))},a={tags:["docs-example"],name:"Scrollbar styles",parameters:{layout:"padded",docs:{description:{story:"The three ScrollbarStyle values side by side: Default keeps the native scrollbar, Compact shows a slim thumb on hover, None hides it while the area still scrolls with gestures."}}},args:{orientation:"Horizontal",width:"320px"},argTypes:{scrollbarStyle:{control:!1,table:{disable:!0}}},render:e=>L(B.map(t=>`
                    <div style="margin-block-end: 24px;">
                        <p class="text-neutral-7" style="margin-block-end: 8px;">ScrollbarStyle = ${t}</p>
                        ${D({...e,scrollbarStyle:t},c(10,e.orientation))}
                    </div>`).join(""))},n={args:{orientation:"Horizontal",width:"360px"},render:e=>l(e,`<div class="list list-group">${c(12,e.orientation)}</div>`)},q=["Playground","BasicUsage","Vertical","ScrollbarStyles","HorizontalWithList"];var h,m,g,u,y;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: args => scrollableArea(args, cards(12, args.orientation))
}`,...(g=(m=r.parameters)==null?void 0:m.docs)==null?void 0:g.source},description:{story:"Loose widgets dropped straight into the Content placeholder — styled by\r\n`.horizontal-scroll > *:not(table)`.",...(y=(u=r.parameters)==null?void 0:u.docs)==null?void 0:y.description}}};var b,S,w;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Orientation Horizontal with the Default scrollbar: the cards sit on one line and the area scrolls sideways within the Width you set.'
      }
    }
  },
  render: () => scrollableArea({
    orientation: 'Horizontal',
    scrollbarStyle: 'Default',
    height: '',
    width: '360px',
    extendedClass: ''
  }, recentFiles('Horizontal'))
}`,...(w=(S=s.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var x,f,v,H,z;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Vertical orientation',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Orientation Vertical: the content stacks and scrolls up and down inside the Height you set — without a Height the area grows with its content and nothing scrolls.'
      }
    }
  },
  args: {
    orientation: 'Vertical',
    height: '320px',
    width: '320px'
  },
  render: args => scrollableArea(args, cards(12, args.orientation))
}`,...(v=(f=o.parameters)==null?void 0:f.docs)==null?void 0:v.source},description:{story:"Vertical orientation. The scroll comes from `Height` constraining the area below its\r\ncontent height, so this story pins one.",...(z=(H=o.parameters)==null?void 0:H.docs)==null?void 0:z.description}}};var O,C,A,k,T;a.parameters={...a.parameters,docs:{...(O=a.parameters)==null?void 0:O.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Scrollbar styles',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The three ScrollbarStyle values side by side: Default keeps the native scrollbar, Compact shows a slim thumb on hover, None hides it while the area still scrolls with gestures.'
      }
    }
  },
  args: {
    orientation: 'Horizontal',
    width: '320px'
  },
  // Each area below pins its own style, so the shared control has nothing to drive.
  argTypes: {
    scrollbarStyle: {
      control: false,
      table: {
        disable: true
      }
    }
  },
  render: args => renderStatic(SCROLLBAR_OPTIONS.map(style => \`
                    <div style="margin-block-end: 24px;">
                        <p class="text-neutral-7" style="margin-block-end: 8px;">ScrollbarStyle = \${style}</p>
                        \${scrollableAreaHtml({
    ...args,
    scrollbarStyle: style
  }, cards(10, args.orientation))}
                    </div>\`).join(''))
}`,...(A=(C=a.parameters)==null?void 0:C.docs)==null?void 0:A.source},description:{story:"The three ScrollbarStyle records side by side: `Default` (native scrollbar),\r\n`Compact` (slim, revealed on hover) and `None` (hidden, still scrollable).",...(T=(k=a.parameters)==null?void 0:k.docs)==null?void 0:T.description}}};var $,V,N,E,I;n.parameters={...n.parameters,docs:{...($=n.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    orientation: 'Horizontal',
    width: '360px'
  },
  render: args => scrollableArea(args, \`<div class="list list-group">\${cards(12, args.orientation)}</div>\`)
}`,...(N=(V=n.parameters)==null?void 0:V.docs)==null?void 0:N.source},description:{story:"Content wrapped in a List widget — the common shape, and a separate code path:\r\nthe scroll and the inline layout are handed down to `.list.list-group` and\r\n`.horizontal-scroll > .list > *` rather than applying to the children directly.",...(I=(E=n.parameters)==null?void 0:E.docs)==null?void 0:I.description}}};const K=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:s,HorizontalWithList:n,Playground:r,ScrollbarStyles:a,Vertical:o,__namedExportsOrder:q,default:U},Symbol.toStringTag,{value:"Module"}));export{s as B,K as S,o as V,a};
