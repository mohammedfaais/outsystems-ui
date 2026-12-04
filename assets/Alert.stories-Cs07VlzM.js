import{b as s}from"./iframe-C-L5kejL.js";import{e as Y,c}from"./lowcode-DSD-55wB.js";const L=["success","info","warning","error"];function v(e,a,p=!1,m=""){return`
        <div class="${c("alert",`alert-${e}`,p&&"vivid")}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0"${m?` style="${m}"`:""}>
            <div class="alert-icon OSInline" aria-hidden="true"></div>
            <div class="alert-message"><span>${a}</span></div>
        </div>`}const R={title:"Patterns/Content/Alert",tags:["!ui-pending","ui-reviewed"]},r={success:"Success! Your changes were saved.",warning:"Warning — double-check this before continuing.",error:"Something went wrong. Please try again.",info:"Heads up — this is an informational alert."},M=["info","success","warning","error"],t={args:{alertType:"success",vivid:!1,extendedClass:""},argTypes:{alertType:{name:"AlertType",control:"select",options:["success","info","warning","error"],description:"Type of the alert message. Maps to `.alert-{success|info|warning|error}` on the root element."},vivid:{name:"Vivid",control:"boolean",description:"Solid-fill look. Maps to `.vivid` on the root (typically passed via ExtendedClass)."},extendedClass:Y},render:({alertType:e,vivid:a,extendedClass:p})=>s(`
            <div class="${c("alert",e&&`alert-${e}`,a&&"vivid",p)}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0">
                <div class="alert-icon OSInline" aria-hidden="true"></div>
                <div class="alert-message"><span>${r[e]??r.info}</span></div>
            </div>`)},i={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default success alert — <code>AlertType</code> maps to <code>.alert-success</code> on the root."}}},render:()=>s(v("success",r.success))},n={tags:["docs-example"],name:"All severities",parameters:{layout:"padded",docs:{description:{story:"All four severity types — each sets background, border, and icon colour via the matching <code>.alert-*</code> modifier."}}},render:()=>s(L.map(e=>v(e,r[e],!1,"margin-bottom:12px;")).join(""))},o={tags:["docs-example"],name:"Vivid",parameters:{layout:"padded",docs:{description:{story:"Solid-fill look — add <code>vivid</code> via <code>ExtendedClass</code>. Warning keeps dark text on the yellow background."}}},render:()=>s(L.map(e=>v(e,`${r[e]} (vivid)`,!0,"margin-bottom:12px;")).join(""))},j={info:"Saved to Clipboard. 'https://outsystemsui-dev.outsystemsenterprise.com/TaskSample_DEV_ROU12826/TestScreen_OSUITheme#Alert'",error:"Upload failed for /mnt/shared/outsystems/development/attachments/2026/q4/quarterly-revenue-consolidated-final.xlsx — the file exceeds the configured limit.",warning:"Your changes to the application theme have been published and are now live for every environment in the deployment pipeline, including production."},d={render:()=>s(["info","error","warning"].map(e=>`
                <div class="${c("alert",`alert-${e}`)}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0" style="max-width:480px;margin-bottom:12px;">
                    <div class="alert-icon OSInline" aria-hidden="true"></div>
                    <div class="alert-message"><span>${j[e]}</span></div>
                </div>`).join(""))},l={render:()=>s(M.flatMap(e=>[!1,!0].map(a=>`
            <div class="${c("alert",`alert-${e}`,a&&"vivid")}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0" style="margin-bottom:12px;">
                <div class="alert-icon OSInline" aria-hidden="true"></div>
                <div class="alert-message"><span>${r[e]}${a?" (vivid)":""}</span></div>
            </div>`)).join(""))},V=["Playground","BasicUsage","AllSeverities","Vivid","LongText","AllVariants"];var u,g,y;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    alertType: 'success',
    vivid: false,
    extendedClass: ''
  },
  argTypes: {
    alertType: {
      name: 'AlertType',
      control: 'select',
      options: ['success', 'info', 'warning', 'error'],
      description: 'Type of the alert message. Maps to \`.alert-{success|info|warning|error}\` on the root element.'
    },
    vivid: {
      name: 'Vivid',
      control: 'boolean',
      description: 'Solid-fill look. Maps to \`.vivid\` on the root (typically passed via ExtendedClass).'
    },
    extendedClass: extendedClassArgType
  },
  render: ({
    alertType,
    vivid,
    extendedClass
  }) => renderStatic(\`
            <div class="\${cls('alert', alertType && \`alert-\${alertType}\`, vivid && 'vivid', extendedClass)}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0">
                <div class="alert-icon OSInline" aria-hidden="true"></div>
                <div class="alert-message"><span>\${ALERT_COPY[alertType] ?? ALERT_COPY.info}</span></div>
            </div>\`)
}`,...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var f,x,h;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default success alert — <code>AlertType</code> maps to <code>.alert-success</code> on the root.'
      }
    }
  },
  render: () => renderStatic(alertMarkup('success', ALERT_COPY.success))
}`,...(h=(x=i.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};var S,T,b;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'All severities',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'All four severity types — each sets background, border, and icon colour via the matching <code>.alert-*</code> modifier.'
      }
    }
  },
  render: () => renderStatic(ALERT_TYPES_DOC.map(type => alertMarkup(type, ALERT_COPY[type], false, 'margin-bottom:12px;')).join(''))
}`,...(b=(T=n.parameters)==null?void 0:T.docs)==null?void 0:b.source}}};var A,$,C;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Vivid',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Solid-fill look — add <code>vivid</code> via <code>ExtendedClass</code>. Warning keeps dark text on the yellow background.'
      }
    }
  },
  render: () => renderStatic(ALERT_TYPES_DOC.map(type => alertMarkup(type, \`\${ALERT_COPY[type]} (vivid)\`, true, 'margin-bottom:12px;')).join(''))
}`,...(C=($=o.parameters)==null?void 0:$.docs)==null?void 0:C.source}}};var O,_,E;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => renderStatic((['info', 'error', 'warning'] as const).map(type => \`
                <div class="\${cls('alert', \`alert-\${type}\`)}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0" style="max-width:480px;margin-bottom:12px;">
                    <div class="alert-icon OSInline" aria-hidden="true"></div>
                    <div class="alert-message"><span>\${LONG_COPY[type]}</span></div>
                </div>\`).join(''))
}`,...(E=(_=d.parameters)==null?void 0:_.docs)==null?void 0:E.source}}};var w,P,k;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => renderStatic(ALERT_TYPES.flatMap(type => [false, true].map(vivid => \`
            <div class="\${cls('alert', \`alert-\${type}\`, vivid && 'vivid')}" role="alert" aria-live="polite" aria-atomic="true" tabindex="0" style="margin-bottom:12px;">
                <div class="alert-icon OSInline" aria-hidden="true"></div>
                <div class="alert-message"><span>\${ALERT_COPY[type]}\${vivid ? ' (vivid)' : ''}</span></div>
            </div>\`)).join(''))
}`,...(k=(P=l.parameters)==null?void 0:P.docs)==null?void 0:k.source}}};const B=Object.freeze(Object.defineProperty({__proto__:null,AllSeverities:n,AllVariants:l,BasicUsage:i,LongText:d,Playground:t,Vivid:o,__namedExportsOrder:V,default:R},Symbol.toStringTag,{value:"Module"}));export{B as A,i as B,o as V,n as a};
