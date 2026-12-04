import{b as p}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"Widgets/Checkbox",parameters:{docs:{description:{component:`Checkbox — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r
  \`span\` > \`input[data-checkbox][type=checkbox]\`\r

The wrapping \`<span>\` is the widget's own (it also hosts the validation\r
message at runtime). \`class=""\` is emitted verbatim when the widget's \`style\`\r
property is empty — reproduced so the DOM matches byte for byte.\r

The visible box is NOT a native checkbox: the platform base layer\r
(.storybook/platform/platform-core.css) hides the input and generates the box\r
with pseudo-element \`content\`, and src/scss/03-widgets/_checkbox.scss then\r
recolours and resizes it. That is why the base layer must load first.`}}}},t=(a,b,u,k=!1)=>`
    <span style="display:flex;align-items:center;gap:8px;">
        <input data-checkbox="" class="" type="checkbox" id="${a}"${u?' checked=""':""}${k?' disabled=""':""}>
        <label data-label="" for="${a}">${b}</label>
    </span>`,s={render:()=>p('<span><input data-checkbox="" class="" type="checkbox" checked=""></span>')},e={render:()=>p(`
            <div style="display:flex;flex-direction:column;gap:12px;">
                ${t("cb-checked","Checked",!0)}
                ${t("cb-unchecked","Unchecked",!1)}
                ${t("cb-checked-disabled","Checked, disabled",!0,!0)}
                ${t("cb-unchecked-disabled","Unchecked, disabled",!1,!0)}
            </div>`)},y=["Default","States"];var c,r,d;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:'{\n  render: () => renderStatic(`<span><input data-checkbox="" class="" type="checkbox" checked=""></span>`)\n}',...(d=(r=s.parameters)==null?void 0:r.docs)==null?void 0:d.source}}};var n,o,i,h,l;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="display:flex;flex-direction:column;gap:12px;">
                \${checkbox('cb-checked', 'Checked', true)}
                \${checkbox('cb-unchecked', 'Unchecked', false)}
                \${checkbox('cb-checked-disabled', 'Checked, disabled', true, true)}
                \${checkbox('cb-unchecked-disabled', 'Unchecked, disabled', false, true)}
            </div>\`)
}`,...(i=(o=e.parameters)==null?void 0:o.docs)==null?void 0:i.source},description:{story:"The same widget across its states. Each row is the captured DOM above with the\r\n`checked` / `disabled` attributes the widget emits for that state, paired with\r\na `[data-label]` so the states are readable in the snapshot.",...(l=(h=e.parameters)==null?void 0:h.docs)==null?void 0:l.description}}};export{s as Default,e as States,y as __namedExportsOrder,f as default};
