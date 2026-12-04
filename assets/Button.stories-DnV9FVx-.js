import{b as r}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const x={title:"Widgets/Button",parameters:{docs:{description:{component:"Button — the OutSystems platform **widget**, transcribed to static markup.\r\n\nThis is not the real React component. The platform widget packages\r\n(`@outsystems/runtime-*-js`) ship only on the internal Azure Artifacts feed and\r\nthis repository is public, so every Widgets story renders the exact DOM the\r\nwidget emits rather than mounting it — see docs-internal/adr/ADR-0009 for the\r\ncapture method and the refresh trigger.\r\n\nCaptured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r\n  `button[data-button][type=button].<style>` — the `style` property becomes the\r\n  className verbatim, and `enabled: false` becomes the `disabled` attribute.\r\n\nCSS contract: `.btn` and its variants from src/scss/03-widgets/_btn.scss."}}}},e=(u,h,f=!1,y="")=>`<button data-button="" class="${u}" type="button"${f?' disabled=""':""}>${y}${h}</button>`,t={render:()=>r(`
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                ${e("btn btn-primary","Primary")}
                ${e("btn","Secondary")}
                ${e("btn btn-cancel","Cancel")}
                ${e("btn btn-success","Confirm")}
                ${e("btn btn-error","Delete")}
                ${e("btn btn-primary","Disabled",!0)}
            </div>`)},a={render:()=>r(`
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                ${e("btn btn-primary","Primary",!1,'<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                ${e("btn","Secondary",!1,'<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                ${e("btn btn-cancel","Cancel",!1,'<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                ${e("btn btn-success","Confirm",!1,'<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                ${e("btn btn-error","Delete",!1,'<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                ${e("btn btn-primary","Disabled",!0,'<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
            </div>`)},n={render:()=>r(`
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                ${e("btn btn-primary btn-small","Small",!1)}
                ${e("btn btn-primary","Default",!1)}
                ${e("btn btn-primary btn-large","Large",!1)}
            </div>`)},S=["Variants","WithIcon","Sizes"];var s,i,l;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                \${btn('btn btn-primary', 'Primary')}
                \${btn('btn', 'Secondary')}
                \${btn('btn btn-cancel', 'Cancel')}
                \${btn('btn btn-success', 'Confirm')}
                \${btn('btn btn-error', 'Delete')}
                \${btn('btn btn-primary', 'Disabled', true)}
            </div>\`)
}`,...(l=(i=t.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var p,d,c;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                \${btn('btn btn-primary', 'Primary', false, '<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                \${btn('btn', 'Secondary', false, '<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                \${btn('btn btn-cancel', 'Cancel', false, '<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                \${btn('btn btn-success', 'Confirm', false, '<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                \${btn('btn btn-error', 'Delete', false, '<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
                \${btn('btn btn-primary', 'Disabled', true, '<i class="ph ph-plus" aria-hidden="true" data-icon=""></i>')}
            </div>\`)
}`,...(c=(d=a.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var b,o,m;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                \${btn('btn btn-primary btn-small', 'Small', false)}
                \${btn('btn btn-primary', 'Default', false)}
                \${btn('btn btn-primary btn-large', 'Large', false)}
            </div>\`)
}`,...(m=(o=n.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{n as Sizes,t as Variants,a as WithIcon,S as __namedExportsOrder,x as default};
