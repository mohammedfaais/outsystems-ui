import{b as d}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const g={title:"Widgets/List",parameters:{docs:{description:{component:`List + List Item — the two OutSystems platform **widgets** rendered together,\r
the way they compose at runtime: a List widget (\`.list.list-group\`) wrapping\r
one or more List Item widgets (\`[data-list-item].list-item\`). Each List Item\r
hosts a List Item Content pattern (see Patterns/Content/List Item Content for\r
the content block on its own).\r

CSS-only render — the widget DOM + classes are the styling contract from\r
src/scss/03-widgets/_list.scss and src/scss/03-widgets/_list-item.scss:\r
  \`[data-list].list.list-group\` > \`[data-list-item].list-item(.list-item-selected)\`\r
  > \`.list-item-content\` > \`-left | -center(-title/-text) | -right\`.\r

Each row composes the full Figma layout: a UserAvatar in the left region, the\r
title/text in the center, and a trailing caret in the right region. The\r
caret also exercises \`--osui-list-item-selected-icon-color\`, which recolors\r
it on the selected row.\r

Hover, pressed and selected styling key off the \`.desktop\` body class set by\r
the Storybook preview decorator.`}}}};function r(t){return t.trim().split(/\s+/).map(e=>e[0]??"").join("").slice(0,2).toUpperCase()}const c=t=>`
    <div class="avatar avatar-medium border-radius-rounded background-indigo" role="img"
        aria-label="user initials, ${r(t)}">
        <span class="OSFillParent">${r(t)}</span>
    </div>`,m='<i class="icon ph ph-caret-right" aria-hidden="true"></i>',s=(t,e,l)=>`
    <div data-list-item class="list-item ${t?"list-item-selected":""}">
        <div class="list-item-content">
            <div class="list-item-content-left">${c(e)}</div>
            <div class="list-item-content-center">
                <div class="list-item-content-title">${e}</div>
                <div class="list-item-content-text">${l}</div>
            </div>
            <div class="list-item-content-right">${m}</div>
        </div>
    </div>`,i={render:()=>d(`
            <div data-list="" class="list list-group" style="max-width:420px;">
                ${s(!1,"First item","A tappable row with a title and supporting text.")}
                ${s(!0,"Selected item","This row is selected.")}
                ${s(!1,"Third item","Another row.")}
            </div>`)},u=["Default"];var a,n,o;i.parameters={...i.parameters,docs:{...(a=i.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div data-list="" class="list list-group" style="max-width:420px;">
                \${item(false, 'First item', 'A tappable row with a title and supporting text.')}
                \${item(true, 'Selected item', 'This row is selected.')}
                \${item(false, 'Third item', 'Another row.')}
            </div>\`)
}`,...(o=(n=i.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{i as Default,u as __namedExportsOrder,g as default};
