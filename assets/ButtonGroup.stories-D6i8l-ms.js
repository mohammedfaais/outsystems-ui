import{r as h,b as $}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const S={title:"Widgets/Button Group",tags:["!ui-pending","ui-reviewed"],parameters:{docs:{description:{component:`Button Group — the OutSystems platform **widget**, transcribed to static markup\r
(see Widgets/Button for why the Widgets group is static; ADR-0009).\r

Captured from @outsystems/runtime-widgets-js@6.25.4 under React 17:\r
  \`div[data-button-group].button-group[role=radiogroup]\`\r
    > \`div\`                              ← the widget's own inner wrapper\r
      > \`button[data-button-group-item].button-group-item[role=radio][aria-checked]\`\r

v3.0.0 visual contract: Figma node 20015249:20 — pill items on a neutral subtle\r
track; selected item is white with a default border, not primary-filled.\r

CSS contract: src/scss/03-widgets/_button-group.scss, plus the flex layout the\r
platform base layer puts on \`[data-button-group] > div\`.`}}}},r=(o,e,n=!1,t=0)=>`<button data-button-group-item="" class="button-group-item${e?" button-group-selected-item":""}"
        aria-checked="${e}" role="radio" tabindex="${t}"${n?' disabled=""':""}>${o}</button>`,s=(o,e="")=>`<div data-button-group="" class="button-group${e?` ${e}`:""}" role="radiogroup">
        <div>${o}</div>
    </div>`,d=(o,e=!1)=>Array.from({length:6},(n,t)=>r("Button",t===o,e,t===0?0:-1)).join(""),a={render:()=>h(s(r("Day",!1)+r("Week",!0)+r("Month",!1)),o=>{const e=[...o.querySelectorAll("[data-button-group-item]")],n=t=>{for(const u of e){const l=u===t;u.classList.toggle("button-group-selected-item",l),u.setAttribute("aria-checked",String(l))}};for(const t of e)t.addEventListener("click",()=>n(t))})},i={render:()=>$(`
            <div style="display:flex;flex-direction:column;gap:16px;">
                ${s(d(0))}
                ${s(d(2))}
                ${s(d(5))}
                ${s(r("Only",!0))}
                ${s(r("Enabled",!1)+r("Selected disabled",!0,!0)+r("Disabled",!1,!0))}
            </div>`)},x=["Default","States"];var c,p,m;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => renderPattern(group(item('Day', false) + item('Week', true) + item('Month', false)), root => {
    const items = [...root.querySelectorAll<HTMLElement>('[data-button-group-item]')];
    const select = (chosen: HTMLElement): void => {
      for (const el of items) {
        const isChosen = el === chosen;
        el.classList.toggle('button-group-selected-item', isChosen);
        el.setAttribute('aria-checked', String(isChosen));
      }
    };
    for (const el of items) {
      el.addEventListener('click', () => select(el));
    }
  })
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var g,f,b;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="display:flex;flex-direction:column;gap:16px;">
                \${group(sixItems(0))}
                \${group(sixItems(2))}
                \${group(sixItems(5))}
                \${group(item('Only', true))}
                \${group(item('Enabled', false) + item('Selected disabled', true, true) + item('Disabled', false, true))}
            </div>\`)
}`,...(b=(f=i.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{a as Default,i as States,x as __namedExportsOrder,S as default};
