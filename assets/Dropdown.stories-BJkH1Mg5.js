import{b as L,r as S}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const C={title:"Widgets/Dropdown",parameters:{docs:{description:{component:'Dropdown — the OutSystems platform **widget**, transcribed to static markup\r\n(see Widgets/Button for why the Widgets group is static; ADR-0009).\r\n\nThe widget has two modes and they emit different DOM. Captured from\r\n@outsystems/runtime-widgets-js@6.25.4 under React 17:\r\n\n  Custom (`dropdownMode: 1`) — a div-based control the platform drives itself:\r\n    collapsed → `div[data-dropdown].dropdown-container`\r\n                  > `div.dropdown-display[tabindex=0]` > `div.dropdown-display-content`\r\n    expanded  → root gains `.dropdown-expanded.dropdown-expanded-down` and two siblings:\r\n                  > `.dropdown-list` (inline `left`/`top`)\r\n                      > `.scrollable-list.scrollable-list-with-scroll`\r\n                          > `.dropdown-popup-row.drowpdown-empty-value-row` > `span`\r\n                          > `.dropdown-popup-row(.dropdown-popup-row-selected)`\r\n                  > `.dropdown-background-window` ← transparent click-catcher (z-index only)\r\n\n  Native (`dropdownMode: 0`) — a real `<select>`:\r\n    `div[data-dropdown].dropdown-container#<id>-container`\r\n      > `select.dropdown-display#<id>` > `option[value=-1|0..n]`\r\n    The empty value is `value="-1"`; real options are indexed, not keyed by\r\n    their own value. Being a native control it needs no re-wiring.\r\n\n`drowpdown-empty-value-row` is spelled that way by the platform. It is a\r\nselector we may one day have to match, so it is reproduced verbatim, typo and\r\nall — do not "fix" it here.\r\n\nThree deliberate departures from the raw capture, the only places this file is\r\nnot a byte-for-byte transcription:\r\n  1. `id`s are real. The React harness stubbed the platform\'s id service, so the\r\n     capture contained artefacts (`id=""`, `id="-container"`). No OUI selector\r\n     targets an id, so real ids are safe and make `label[for]` work.\r\n  2. The native `<select>` carries `selected` on its current option. React sets\r\n     selection through the DOM `value` property, which never appears in\r\n     `innerHTML` — so the capture lost it and static markup has to state it.\r\n  3. `.dropdown-background-window` is `position: fixed` at full viewport size.\r\n     It is invisible (the platform base layer gives it z-index and nothing\r\n     else), but it is only added while expanded, exactly as the widget does it.'}}}},b=["Apple","Banana","Cherry"],s="-- Select --",M=(o,e)=>`
    <div id="${o}-container" class="dropdown-container" data-dropdown="">
        <select class="dropdown-display " aria-disabled="false" id="${o}">
            <option value="-1">${s}</option>
            ${b.map((a,t)=>`<option value="${t}"${t===e?' selected=""':""}>${a}</option>`).join(`
			`)}
        </select>
    </div>`,E=o=>`
    <div data-dropdown="" class="dropdown-container">
        <div class="dropdown-display" tabindex="0">
            <div class="dropdown-display-content">${o}</div>
        </div>
    </div>`,g=o=>`
    <div class="dropdown-list" style="left: 0px; top: 0px;">
        <div class="scrollable-list scrollable-list-with-scroll">
            <div class="dropdown-popup-row drowpdown-empty-value-row " tabindex="0"><span>${s}</span></div>
            ${b.map(e=>e===o?`<div class="dropdown-popup-row dropdown-popup-row-selected" tabindex="0">${e}</div>`:`<div class="dropdown-popup-row">${e}</div>`).join(`
			`)}
        </div>
    </div>
    <div class="dropdown-background-window" style="width: 100%; height: 100%; position: fixed; top: 0px; left: 0px;"></div>`,d={render:()=>S(`<div style="display:flex;gap:40px;padding:20px;position:relative;">
                <div style="flex:1;overflow:visible;position:relative;">
                    <h3>Custom (Mode 1)</h3>
                    ${E("Banana")}
                </div>
                <div style="flex:1;">
                    <h3>Native (Mode 0)</h3>
                    ${M("dropdown-native",1)}
                </div>
            </div>`,o=>{const e=o.querySelector("[data-dropdown]"),a=e.querySelector(".dropdown-display"),t=e.querySelector(".dropdown-display-content"),i=()=>{var n,p;e.className="dropdown-container",(n=e.querySelector(".dropdown-list"))==null||n.remove(),(p=e.querySelector(".dropdown-background-window"))==null||p.remove()},k=()=>{e.className="dropdown-container dropdown-expanded dropdown-expanded-down",e.insertAdjacentHTML("beforeend",g(t.textContent??""));for(const n of e.querySelectorAll(".dropdown-popup-row"))n.addEventListener("click",()=>{t.textContent=n.classList.contains("drowpdown-empty-value-row")?s:n.textContent??"",i()});e.querySelector(".dropdown-background-window").addEventListener("click",i)};a.addEventListener("click",()=>e.classList.contains("dropdown-expanded")?i():k())})},r={render:()=>L(`
            <div style="padding:20px;position:relative;height:260px;">
                <div data-dropdown="" class="dropdown-container dropdown-expanded dropdown-expanded-down">
                    <div class="dropdown-display" tabindex="0">
                        <div class="dropdown-display-content">Banana</div>
                    </div>
                    ${g("Banana")}
                </div>
            </div>`)},q=["Default","CustomExpanded"];var l,c,w,v,u;d.parameters={...d.parameters,docs:{...(l=d.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => renderPattern(\`<div style="display:flex;gap:40px;padding:20px;position:relative;">
                <div style="flex:1;overflow:visible;position:relative;">
                    <h3>Custom (Mode 1)</h3>
                    \${customDisplay('Banana')}
                </div>
                <div style="flex:1;">
                    <h3>Native (Mode 0)</h3>
                    \${nativeSelect('dropdown-native', 1)}
                </div>
            </div>\`, root => {
    const container = root.querySelector<HTMLElement>('[data-dropdown]')!;
    const display = container.querySelector<HTMLElement>('.dropdown-display')!;
    const content = container.querySelector<HTMLElement>('.dropdown-display-content')!;
    const collapse = (): void => {
      container.className = 'dropdown-container';
      container.querySelector('.dropdown-list')?.remove();
      container.querySelector('.dropdown-background-window')?.remove();
    };
    const expand = (): void => {
      container.className = 'dropdown-container dropdown-expanded dropdown-expanded-down';
      container.insertAdjacentHTML('beforeend', customList(content.textContent ?? ''));
      for (const row of container.querySelectorAll<HTMLElement>('.dropdown-popup-row')) {
        row.addEventListener('click', () => {
          // Empty-value row clears the display, as the widget's emptyValue does.
          content.textContent = row.classList.contains('drowpdown-empty-value-row') ? EMPTY_LABEL : row.textContent ?? '';
          collapse();
        });
      }
      // The widget collapses through its own in-DOM click-catcher, not a
      // document listener — so there is nothing to tear down here.
      container.querySelector<HTMLElement>('.dropdown-background-window')!.addEventListener('click', collapse);
    };
    display.addEventListener('click', () => container.classList.contains('dropdown-expanded') ? collapse() : expand());
  })
}`,...(w=(c=d.parameters)==null?void 0:c.docs)==null?void 0:w.source},description:{story:`Both modes side by side. The custom one is re-wired: expand on click, pick a\r
row, collapse on the background click-catcher — the same three class/DOM\r
mutations the widget makes, and nothing more. The native \`<select>\` is a real\r
form control and already works.`,...(u=(v=d.parameters)==null?void 0:v.docs)==null?void 0:u.description}}};var h,m,y,x,f;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => renderStatic(\`
            <div style="padding:20px;position:relative;height:260px;">
                <div data-dropdown="" class="dropdown-container dropdown-expanded dropdown-expanded-down">
                    <div class="dropdown-display" tabindex="0">
                        <div class="dropdown-display-content">Banana</div>
                    </div>
                    \${customList('Banana')}
                </div>
            </div>\`)
}`,...(y=(m=r.parameters)==null?void 0:m.docs)==null?void 0:y.source},description:{story:"Custom mode pinned open. Chromatic photographs the initial render, so without\r\nthis story the expanded DOM — `.dropdown-list`, `.dropdown-popup-row(-selected)`,\r\n`.scrollable-list`, i.e. the bulk of `_dropdown.scss` — would never be\r\nsnapshotted, which was true even while this story mounted the live widget.",...(f=(x=r.parameters)==null?void 0:x.docs)==null?void 0:f.description}}};export{r as CustomExpanded,d as Default,q as __namedExportsOrder,C as default};
