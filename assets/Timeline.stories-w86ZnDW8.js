import{b as l}from"./iframe-C-L5kejL.js";import{e as _,C as H,c as p}from"./lowcode-DSD-55wB.js";import{l as B,S as q}from"./showcase-CMObrgjk.js";const F={title:"Patterns/Navigation/Timeline",parameters:{docs:{description:{component:"Timeline family. Controls mirror the low-code input parameters of the\r\n`TimelineItem` block (extracted from the library OML), wired into the shipped markup.\r\n\nClass mappings from src/scss/04-patterns/04-navigation/_timeline.scss:\r\n  IsActive → `.is-active` on `.timeline-item`\r\n             NOTE: no explicit `.timeline-item.is-active` rule exists in the compiled\r\n             CSS — the class is a standard OUI state marker but the timeline SCSS\r\n             does not define distinct active styling; the control is wired in case a\r\n             theme or future update targets it.\r\n  Color    → `background-{value}` on `.timeline-icon-container`\r\n             (matches the pattern's color API: background utility classes on the icon circle)"}}}},M={showIcon:{name:"Icon",control:"boolean",description:"Fills the Icon placeholder. When empty, `.timeline-icon-container:empty` collapses to the 8px dot (Figma `Type=No icon`)."},isActive:{name:"IsActive",control:"boolean",description:"Set item as active in the timeline. Adds `.is-active` to `.timeline-item`."},color:{name:"Color",control:"select",options:H,description:"Color of the icon circle. Maps to `background-{value}` on `.timeline-icon-container`."},extendedClass:_},e=({left:t,icon:s,title:a,desc:c,active:P=!1,color:d="primary",extra:E="",showIcon:N=!0})=>`
    <div class="${p("timeline-item",P&&"is-active",E)}" role="listitem">
        <div class="timeline-left OSInline">${t}</div>
        <div class="timeline-icon OSInline">
            <div class="timeline-icon-line OSInline"></div>
            <div class="${p("timeline-icon-container",d&&`background-${d}`,"OSInline")}">${N?`<i class="icon ph ${s}"></i>`:""}</div>
        </div>
        <div class="timeline-content"><div>${a}</div><div class="timeline-content-inner">${c}</div></div>
    </div>`,L=({isActive:t,color:s,showIcon:a,extendedClass:c})=>l(`
        <div class="timeline" role="list" style="max-width:480px;">
            ${e({left:"2019",icon:"ph-archive",title:"Pending approval",desc:"This request requires your approval.",showIcon:a})}
            ${e({left:"2020",icon:"ph-check",title:"Approved",desc:"The request was approved by the manager.",active:t,color:s,extra:c,showIcon:a})}
            ${e({left:"2021",icon:"ph-flag",title:"Closed",desc:"The request lifecycle is complete.",showIcon:a})}
        </div>`),o={args:{isActive:!1,color:"primary",showIcon:!0,extendedClass:""},argTypes:M,render:L},n={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:'Timeline Items stacked inside a Container with role="list". Each item fills the Left (date), Icon, Title and Content placeholders; `Color` defaults to Primary and `IsActive` marks the current step.'}}},render:()=>l(`
            <div class="timeline" role="list" style="max-width:520px;">
                ${e({left:"12 Mar",icon:"ph-shopping-cart",title:"Order placed",desc:"Order #10482 confirmed — 3 items, € 214,90."})}
                ${e({left:"12 Mar",icon:"ph-credit-card",title:"Payment received",desc:"Visa ending 4421 charged successfully."})}
                ${e({left:"14 Mar",icon:"ph-package",title:"Shipped",desc:"Handed to DHL Express. Tracking 4821 0093 17."})}
                ${e({left:"16 Mar",icon:"ph-truck",title:"Out for delivery",desc:"Expected today between 13:00 and 17:00.",active:!0,color:"green"})}
            </div>`)},i={tags:["docs-example"],name:"No icon",parameters:{layout:"padded",docs:{description:{story:"Leave the Icon placeholder empty and the 24px circle collapses to an 8px dot; `Color` still paints it."}}},args:{...o.args,showIcon:!1},argTypes:M,render:L},r={tags:["docs-example"],name:"Colors",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"Every `Color` entity value applied to the icon circle through the matching `background-{value}` utility class."}}},render:()=>l(B(q.map(t=>({label:t,html:`
                        <div class="timeline" role="list" style="width:220px;">
                            ${e({left:"2020",icon:"ph-check",title:"Approved",desc:`background-${t}`,color:t})}
                        </div>`})),{direction:"row",wrap:!0}).outerHTML)},R=["Playground","BasicUsage","NoIcon","Colors"];var m,h,u;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    isActive: false,
    color: 'primary',
    showIcon: true,
    extendedClass: ''
  },
  argTypes: timelineItemArgTypes,
  render: renderTimeline
}`,...(u=(h=o.parameters)==null?void 0:h.docs)==null?void 0:u.source}}};var v,g,y,f,x;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Timeline Items stacked inside a Container with role="list". Each item fills the Left (date), Icon, Title and Content placeholders; \`Color\` defaults to Primary and \`IsActive\` marks the current step.'
      }
    }
  },
  render: () => renderStatic(\`
            <div class="timeline" role="list" style="max-width:520px;">
                \${timelineItem({
    left: '12 Mar',
    icon: 'ph-shopping-cart',
    title: 'Order placed',
    desc: 'Order #10482 confirmed — 3 items, € 214,90.'
  })}
                \${timelineItem({
    left: '12 Mar',
    icon: 'ph-credit-card',
    title: 'Payment received',
    desc: 'Visa ending 4421 charged successfully.'
  })}
                \${timelineItem({
    left: '14 Mar',
    icon: 'ph-package',
    title: 'Shipped',
    desc: 'Handed to DHL Express. Tracking 4821 0093 17.'
  })}
                \${timelineItem({
    left: '16 Mar',
    icon: 'ph-truck',
    title: 'Out for delivery',
    desc: 'Expected today between 13:00 and 17:00.',
    active: true,
    color: 'green'
  })}
            </div>\`)
}`,...(y=(g=n.parameters)==null?void 0:g.docs)==null?void 0:y.source},description:{story:"Order-tracking history: one Timeline Item per event, newest last, the current step active.",...(x=(f=n.parameters)==null?void 0:f.docs)==null?void 0:x.description}}};var T,C,I,b,S;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'No icon',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Leave the Icon placeholder empty and the 24px circle collapses to an 8px dot; \`Color\` still paints it.'
      }
    }
  },
  args: {
    ...Playground.args,
    showIcon: false
  },
  argTypes: timelineItemArgTypes,
  render: renderTimeline
}`,...(I=(C=i.parameters)==null?void 0:C.docs)==null?void 0:I.source},description:{story:"Figma `Type=No icon`. The Icon placeholder is left unfilled, so\r\n`.timeline-icon-container:empty` collapses the 24px circle to an 8px dot\r\n(offset 10px from the top to optically centre it on the first text line).\r\nThe `Color` control still paints the dot via `background-{value}`.",...(S=(b=i.parameters)==null?void 0:b.docs)==null?void 0:S.description}}};var k,O,$,w,A;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Colors',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Every \`Color\` entity value applied to the icon circle through the matching \`background-{value}\` utility class.'
      }
    }
  },
  render: () => renderStatic(labeledBoard(SWATCH_COLORS.map(color => ({
    label: color,
    html: \`
                        <div class="timeline" role="list" style="width:220px;">
                            \${timelineItem({
      left: '2020',
      icon: 'ph-check',
      title: 'Approved',
      desc: \`background-\${color}\`,
      color
    })}
                        </div>\`
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...($=(O=r.parameters)==null?void 0:O.docs)==null?void 0:$.source},description:{story:"Every Color swatch painted on the icon circle (`background-{value}` on `.timeline-icon-container`).",...(A=(w=r.parameters)==null?void 0:w.docs)==null?void 0:A.description}}};const D=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:n,Colors:r,NoIcon:i,Playground:o,__namedExportsOrder:R,default:F},Symbol.toStringTag,{value:"Module"}));export{n as B,r as C,i as N,D as T};
