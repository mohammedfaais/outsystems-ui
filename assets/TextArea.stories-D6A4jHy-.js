import{b as s}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const c={title:"Widgets/Text Area",parameters:{docs:{description:{component:"Text Area — the OutSystems platform **widget**, transcribed to static markup\r\n(see Widgets/Button for why the Widgets group is static; ADR-0009).\r\n\nCaptured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r\n  `span` > `textarea[data-textarea].<style>[rows][placeholder][maxlength]`\r\n\n`textLines` becomes `rows`. Unlike Input the wrapper `<span>` carries no\r\n`.input-text` class — a real asymmetry in the widget, reproduced as emitted.\r\n\nCSS contract: `[data-textarea]` from\r\nsrc/scss/03-widgets/_inputs-and-textareas.scss. Note the platform base layer\r\nstyles `[data-input]` but not `[data-textarea]`, so this control's look is\r\nentirely OUI's."}}}},t={render:()=>s(`
            <span>
                <textarea data-textarea="" class="form-control" rows="3" placeholder="Write a comment…"
                    maxlength="500"></textarea>
            </span>`)},d=["Default"];var e,a,r;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <span>
                <textarea data-textarea="" class="form-control" rows="3" placeholder="Write a comment…"
                    maxlength="500"></textarea>
            </span>\`)
}`,...(r=(a=t.parameters)==null?void 0:a.docs)==null?void 0:r.source}}};export{t as Default,d as __namedExportsOrder,c as default};
