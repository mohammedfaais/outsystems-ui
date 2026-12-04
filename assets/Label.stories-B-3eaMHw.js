import{b as s}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const d={title:"Widgets/Label",parameters:{docs:{description:{component:`Label — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r
  \`label[data-label][for=<target input id>]\`\r

\`mandatory: true\` appends \` mandatory\` to the className — hence the leading\r
space in \`class=" mandatory"\`, which is emitted verbatim and reproduced. The\r
asterisk is drawn by CSS on \`.mandatory\`, not by markup.\r

\`for=""\` is reproduced as emitted: the platform resolves it from the target\r
widget's generated id, which the React capture harness stubbed out. Nothing is\r
gained by inventing an id for a label that has no input beside it — the story\r
exists to snapshot the \`.mandatory\` treatment, and Widgets/Form covers a label\r
genuinely bound to an input.`}}}},e={render:()=>s('<label data-label="" class=" mandatory" for="">Email address</label>')},i=["Default"];var t,a,r;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:'{\n  render: () => renderStatic(`<label data-label="" class=" mandatory" for="">Email address</label>`)\n}',...(r=(a=e.parameters)==null?void 0:a.docs)==null?void 0:r.source}}};export{e as Default,i as __namedExportsOrder,d as default};
