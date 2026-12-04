import{b as u}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const y={title:"Widgets/Switch",tags:["!ui-pending","ui-reviewed"],parameters:{docs:{description:{component:`Switch — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r
  \`span\` > \`input[data-switch][type=checkbox]\`\r

Structurally identical to Checkbox — only the data attribute differs. The\r
track and thumb are pseudo-element \`content\` from the platform base layer\r
(.storybook/platform/platform-core.css); src/scss/03-widgets/_switch.scss\r
repaints them (notably to OUI blue rather than the base layer's legacy green),\r
which is exactly the override this story is here to catch.`}}}},t=(a,f,h,m=!1)=>`
    <span style="display:flex;align-items:center;gap:8px;">
        <input data-switch="" class="" type="checkbox" id="${a}"${h?' checked=""':""}${m?' disabled=""':""}>
        <label data-label="" for="${a}">${f}</label>
    </span>`,s={render:()=>u('<span><input data-switch="" class="" type="checkbox" checked=""></span>')},e={render:()=>u(`
            <div style="display:flex;flex-direction:column;gap:12px;">
                ${t("sw-on","On",!0)}
                ${t("sw-off","Off",!1)}
                ${t("sw-on-disabled","On, disabled",!0,!0)}
                ${t("sw-off-disabled","Off, disabled",!1,!0)}
            </div>`)},g=["Default","States"];var r,n,i;s.parameters={...s.parameters,docs:{...(r=s.parameters)==null?void 0:r.docs,source:{originalSource:'{\n  render: () => renderStatic(`<span><input data-switch="" class="" type="checkbox" checked=""></span>`)\n}',...(i=(n=s.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var c,o,d,l,p;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="display:flex;flex-direction:column;gap:12px;">
                \${sw('sw-on', 'On', true)}
                \${sw('sw-off', 'Off', false)}
                \${sw('sw-on-disabled', 'On, disabled', true, true)}
                \${sw('sw-off-disabled', 'Off, disabled', false, true)}
            </div>\`)
}`,...(d=(o=e.parameters)==null?void 0:o.docs)==null?void 0:d.source},description:{story:"The widget's four states, same captured DOM with the attributes it emits for each.",...(p=(l=e.parameters)==null?void 0:l.docs)==null?void 0:p.description}}};export{s as Default,e as States,g as __namedExportsOrder,y as default};
