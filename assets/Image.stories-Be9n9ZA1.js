import{b as r}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const n={title:"Widgets/Image",parameters:{docs:{description:{component:`Image — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17 with\r
\`type: 1\` (External):\r
  \`img[data-image][src][alt=""]\`\r

The widget's three \`type\` values (Static 0, External 1, Binary 2) only change\r
how \`src\` is resolved — Binary builds a data URI from a runtime BinaryData\r
object — so they share this one DOM shape.\r

The inline height is what the platform writes when the widget's Height is set; it keeps the 1292px-wide\r
logo SVG from overflowing the canvas (and the Chromatic snapshot).`}}}},e={render:()=>r('<img data-image="" class="" src="/outsystems-ui/assets/logo_outsystems-ui-opaque-bg.svg" alt="" style="height: 80px;">')},m=["Default"];var t,s,a;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:'{\n  render: () => renderStatic(`<img data-image="" class="" src="/outsystems-ui/assets/logo_outsystems-ui-opaque-bg.svg" alt="" style="height: 80px;">`)\n}',...(a=(s=e.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{e as Default,m as __namedExportsOrder,n as default};
