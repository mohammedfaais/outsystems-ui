import{b as s}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const o={title:"Widgets/Input",parameters:{docs:{description:{component:'Input — the OutSystems platform **widget**, transcribed to static markup\r\n(see Widgets/Button for why the Widgets group is static; ADR-0009).\r\n\nCaptured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r\n  `span.input-text` > `input[data-input].<style>[type][placeholder][maxlength][aria-required]`\r\n\nThe `span.input-text` wrapper is the widget\'s own — it is where the validation\r\nmessage is appended at runtime, and OUI styles through it. `mandatory: true`\r\nadds `required` plus `aria-required="true"` (see Widgets/Form).\r\n\nCSS contract: `.form-control[data-input]` from\r\nsrc/scss/03-widgets/_inputs-and-textareas.scss.'}}}},t={render:()=>s(`
            <span class="input-text">
                <input data-input="" class="form-control" type="text" placeholder="Enter your name"
                    aria-required="false" maxlength="100" value="">
            </span>`)},p=["Default"];var e,r,a;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <span class="input-text">
                <input data-input="" class="form-control" type="text" placeholder="Enter your name"
                    aria-required="false" maxlength="100" value="">
            </span>\`)
}`,...(a=(r=t.parameters)==null?void 0:r.docs)==null?void 0:a.source}}};export{t as Default,p as __namedExportsOrder,o as default};
