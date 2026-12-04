import{r as i}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const c={title:"Widgets/Link",parameters:{docs:{description:{component:`Link — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r
  \`a[data-link][aria-disabled][href]\`\r

The live widget routes through react-router (the old story had to wrap it in a\r
\`MemoryRouter\` for that reason). Routing has no DOM footprint beyond \`href\`, so\r
transcribing it also drops this story's last non-platform dependency —\r
react-router-dom is no longer needed by the Storybook at all.\r

A disabled Link emits \`aria-disabled="true"\` and drops \`href\`.\r

The click handler below only calls \`preventDefault()\`. \`href\` is real markup and\r
is kept, but a bare \`<a href="/somewhere">\` inside the Storybook iframe would\r
navigate the canvas to a 404 — the live widget never did that, because\r
react-router intercepted the click (the old story wrapped it in a\r
\`MemoryRouter\` for exactly this reason). Swallowing the navigation is the\r
static equivalent of that interception, and it changes no attribute.`}}}},e={render:()=>i('<a data-link="" aria-disabled="false" class="" href="/somewhere">Go to page</a>',o=>{var t;(t=o.querySelector("[data-link]"))==null||t.addEventListener("click",s=>s.preventDefault())})},u=["Default"];var r,a,n;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => renderPattern(\`<a data-link="" aria-disabled="false" class="" href="/somewhere">Go to page</a>\`, root => {
    root.querySelector<HTMLElement>('[data-link]')?.addEventListener('click', e => e.preventDefault());
  })
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as Default,u as __namedExportsOrder,c as default};
