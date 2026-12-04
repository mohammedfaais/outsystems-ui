import{r as f,b as k}from"./iframe-C-L5kejL.js";import"./preload-helper-Dp1pzeXC.js";const D={title:"Widgets/Popover",parameters:{docs:{description:{component:'Popover — the OutSystems platform **widget**, transcribed to static markup\r\n(see Widgets/Button for why the Widgets group is static; ADR-0009).\r\n\nCaptured from @outsystems/runtime-widgets-js@6.25.4 under React 17, in both\r\nstates (the expanded one by dispatching a real click before reading the DOM).\r\nThe widget renders its two placeholders into two regions and toggles a class\r\non the root:\r\n\n  collapsed → `div[data-popover].""`\r\n                > `.popover-top`      ← trigger placeholder\r\n  expanded  → `div[data-popover]." popover-expanded"`\r\n                > `.popover-top`\r\n                > `.popover-bottom.align-center` (inline `width` from `popoverWidth`)\r\n\nThe leading space in `class=" popover-expanded"` is emitted verbatim (empty\r\n`style` + appended state class) and reproduced.\r\n\n`Default` re-wires the toggle — expand on trigger click, collapse on an outside\r\nclick, matching the widget\'s own behaviour — by adding and removing exactly the\r\ncaptured `.popover-bottom` node and the `popover-expanded` class. `Expanded` is\r\nthe state pinned open, because Chromatic photographs the initial render only:\r\nwithout it the expanded DOM would never be snapshotted, which is how\r\n`_popover.scss` / `_popover-odc.scss` went untested even while this story\r\nmounted the live widget.'}}}},h='<div class="popover-top"><button class="btn" type="button">Open popover ▾</button></div>',x=`
        <div class="popover-bottom align-center" style="width: 220px;">
            <div>
                <div class="dropdown-item" style="padding:8px 12px;cursor:pointer;">Edit</div>
                <div class="dropdown-item" style="padding:8px 12px;cursor:pointer;">Duplicate</div>
                <div class="dropdown-item" style="padding:8px 12px;cursor:pointer;">Delete</div>
            </div>
        </div>`,w=r=>`<div style="padding:20px;min-height:220px;text-align:center;">${r}</div>`,n={render:()=>f(w(`<div data-popover="" class="">${h}</div>`),(r,y)=>{const e=r.querySelector("[data-popover]"),b=e.querySelector(".popover-top"),s=o=>{var d;e.className=o?" popover-expanded":"",(d=e.querySelector(".popover-bottom"))==null||d.remove(),o&&e.insertAdjacentHTML("beforeend",x)};b.addEventListener("click",()=>s(!e.classList.contains("popover-expanded")));const p=o=>{e.contains(o.target)||s(!1)};document.addEventListener("click",p),y(()=>document.removeEventListener("click",p))})},t={render:()=>k(w(`<div data-popover="" class=" popover-expanded">
                    ${h}
                    ${x}
                </div>`))},L=["Default","Expanded"];var a,i,c;n.parameters={...n.parameters,docs:{...(a=n.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => renderPattern(stage(\`<div data-popover="" class="">\${trigger}</div>\`), (root, register) => {
    const popover = root.querySelector<HTMLElement>('[data-popover]')!;
    const top = popover.querySelector<HTMLElement>('.popover-top')!;
    const setOpen = (open: boolean): void => {
      // The widget appends/removes the content region rather than hiding it,
      // and its root className keeps the leading space from an empty \`style\`.
      popover.className = open ? ' popover-expanded' : '';
      popover.querySelector('.popover-bottom')?.remove();
      if (open) {
        popover.insertAdjacentHTML('beforeend', content);
      }
    };
    top.addEventListener('click', () => setOpen(!popover.classList.contains('popover-expanded')));

    // Outside click collapses, as the live widget does via a document listener.
    // Registered for teardown so it does not survive a story switch.
    const onDocClick = (e: MouseEvent): void => {
      if (!popover.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    register(() => document.removeEventListener('click', onDocClick));
  })
}`,...(c=(i=n.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var v,l,m,g,u;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => renderStatic(stage(\`<div data-popover="" class=" popover-expanded">
                    \${trigger}
                    \${content}
                </div>\`))
}`,...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source},description:{story:"Pinned open — the state that carries the widget's own CSS, so Chromatic sees it.",...(u=(g=t.parameters)==null?void 0:g.docs)==null?void 0:u.description}}};export{n as Default,t as Expanded,L as __namedExportsOrder,D as default};
