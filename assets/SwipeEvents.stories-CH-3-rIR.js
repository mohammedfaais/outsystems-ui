import{u as h,r as v,o as y,P as L,c as m}from"./iframe-C-L5kejL.js";const z={title:"Patterns/Utilities/Swipe Events",parameters:{docs:{description:{component:"SwipeEvents — a gesture utility (no visuals of its own). It attaches touch\r\nlisteners to the element named by `WidgetId`. Best exercised on a touch\r\ndevice / device-emulation; here we wire it to the demo box and log swipes."}}}},l={render:()=>{const t=h("swipe"),c=`
            <div ${y(t)} style="display:flex;align-items:center;justify-content:center;min-height:200px;background:var(--color-neutral-2);border-radius:8px;user-select:none;touch-action:none;">
                <span data-output>Swipe inside this box (touch device / emulation)</span>
            </div>`;return v(c,(a,e)=>{const r=L();r.SwipeEventsAPI.Create(t,m({WidgetId:t})),r.SwipeEventsAPI.Initialize(t);const i=a.querySelector("[data-output]");["SwipeUp","SwipeDown","SwipeLeft","SwipeRight"].forEach(o=>{var n,s;return(s=(n=r.SwipeEventsAPI).RegisterCallback)==null?void 0:s.call(n,t,o,()=>i.textContent=`${o} 👆`)}),e(()=>{var o,n;return(n=(o=r.SwipeEventsAPI).Dispose)==null?void 0:n.call(o,t)})})}},q=["SwipeUp","SwipeDown","SwipeLeft","SwipeRight"],j="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:220px;background:var(--color-neutral-2, #eef);border:1px dashed var(--color-neutral-5, #ccd);border-radius:8px;user-select:none;touch-action:none;text-align:center;";function k(t,c,a){var o,n;const e=L(),r=t,i=t;e.SwipeEventsAPI.Create(r,m({WidgetId:t})),e.SwipeEventsAPI.Initialize(r),q.forEach(s=>{var d,p;return(p=(d=e.SwipeEventsAPI).RegisterCallback)==null?void 0:p.call(d,r,s,()=>a(s))}),e.TouchEventsAPI.Create(i,m({WidgetId:t})),e.TouchEventsAPI.Initialize(i),(n=(o=e.TouchEventsAPI).RegisterCallback)==null||n.call(o,i,"End",(s,d,p,g,D)=>e.SwipeEventsAPI.GestureEnd(r,p,g,D)),c(()=>{var s,d,p,g;(d=(s=e.TouchEventsAPI).Dispose)==null||d.call(s,i),(g=(p=e.SwipeEventsAPI).Dispose)==null||g.call(p,r)})}function W(t,c,a,e){t.style.transform=`translateX(${c==="SwipeLeft"?"-110%":"110%"})`,t.style.opacity="0",setTimeout(()=>{t.hidden=!0,e.hidden=a.querySelectorAll("[data-row]:not([hidden])").length>0},250)}function S(t,c,a,e,r){c.forEach(i=>{const o=t.querySelector(`#${i}`);o&&k(i,a,n=>{(n==="SwipeLeft"||n==="SwipeRight")&&W(o,n,e,r)})})}const U={SwipeUp:"↑",SwipeDown:"↓",SwipeLeft:"←",SwipeRight:"→"},u={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"The block points at a Container through <code>WidgetId</code>; each gesture on it raises <code>SwipeUp</code>, <code>SwipeDown</code>, <code>SwipeLeft</code> or <code>SwipeRight</code>. The surface shows the last event and keeps a short log. Use a touch device or browser device emulation."}}},render:()=>{const t=h("swipe-area"),c=`
            <div style="display:grid;gap:12px;max-width:480px;">
                <div ${y(t)} style="${j}">
                    <span data-arrow style="font-size:40px;line-height:1;" aria-hidden="true">☝</span>
                    <strong data-output>Swipe in any direction</strong>
                    <span style="font-size:12px;color:var(--color-neutral-7, #667);">Touch device or device emulation</span>
                </div>
                <ol data-log aria-live="polite" style="margin:0;padding-inline-start:20px;font-size:13px;min-height:4.5em;color:var(--color-neutral-8, #445);"></ol>
            </div>`;return v(c,(a,e)=>{const r=a.querySelector("[data-arrow]"),i=a.querySelector("[data-output]"),o=a.querySelector("[data-log]");k(t,e,n=>{var d;r.textContent=U[n],i.textContent=`${n} fired`;const s=document.createElement("li");for(s.textContent=`${new Date().toLocaleTimeString()} — ${n}`,o.prepend(s);o.children.length>4;)(d=o.lastElementChild)==null||d.remove()})})}},M=[{from:"Maria Lopes",subject:"Q3 budget approved",preview:"Finance signed off this morning — we can start hiring."},{from:"Dev Patel",subject:"Release 3.2 notes",preview:"Changelog is in the shared folder, please review by Friday."},{from:"Ana Ribeiro",subject:"Design review moved",preview:"Thursday 15:00 instead of Wednesday, same room."}],w={tags:["docs-example"],name:"Swipe to dismiss",parameters:{layout:"padded",docs:{description:{story:"One Swipe Events block per list row, each with <code>WidgetId</code> set to that row. <code>SwipeLeft</code> and <code>SwipeRight</code> slide the row out of the list; the other two events are left unhandled."}}},render:()=>{const t=M.map(e=>({...e,id:h("swipe-row")})),a=`
            <div style="display:grid;gap:8px;max-width:480px;">
                <p style="margin:0;font-size:13px;color:var(--color-neutral-7, #667);">Swipe a message left or right to archive it.</p>
                <div data-list style="display:grid;gap:8px;">${t.map(e=>`
                <div ${y(e.id)} data-row style="display:grid;gap:2px;padding:12px 16px;background:var(--color-neutral-0, #fff);border:1px solid var(--color-neutral-4, #ddd);border-radius:8px;user-select:none;touch-action:pan-y;transition:transform .25s ease, opacity .25s ease;">
                    <strong>${e.from}</strong>
                    <span>${e.subject}</span>
                    <span style="font-size:13px;color:var(--color-neutral-7, #667);">${e.preview}</span>
                </div>`).join("")}</div>
                <p data-empty hidden style="margin:0;text-align:center;color:var(--color-neutral-7, #667);">Inbox zero.</p>
                <button type="button" data-reset class="btn" style="justify-self:start;">Restore messages</button>
            </div>`;return v(a,(e,r)=>{const i=e.querySelector("[data-list]"),o=e.querySelector("[data-empty]"),n=i.innerHTML,s=t.map(({id:d})=>d);S(e,s,r,i,o),e.querySelector("[data-reset]").addEventListener("click",()=>{i.innerHTML=n,o.hidden=!0,S(e,s,r,i,o)})})}},_=["Playground","BasicUsage","SwipeToDismiss"];var f,x,b,E,I;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => {
    const id = uid('swipe');
    const template = \`
            <div \${osuiRoot(id)} style="display:flex;align-items:center;justify-content:center;min-height:200px;background:var(--color-neutral-2);border-radius:8px;user-select:none;touch-action:none;">
                <span data-output>Swipe inside this box (touch device / emulation)</span>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const P = Patterns();
      P.SwipeEventsAPI.Create(id, cfg({
        WidgetId: id
      }));
      P.SwipeEventsAPI.Initialize(id);
      const out = root.querySelector('[data-output]')!;
      ['SwipeUp', 'SwipeDown', 'SwipeLeft', 'SwipeRight'].forEach(evt => P.SwipeEventsAPI.RegisterCallback?.(id, evt, () => out.textContent = \`\${evt} 👆\`));
      register(() => P.SwipeEventsAPI.Dispose?.(id));
    });
  }
}`,...(b=(x=l.parameters)==null?void 0:x.docs)==null?void 0:b.source},description:{story:"The block's only input parameter is `WidgetId` (the demo box, wired here), so the\r\nplayground has no controls — it logs the four swipe events instead.",...(I=(E=l.parameters)==null?void 0:E.docs)==null?void 0:I.description}}};var P,R,T;u.parameters={...u.parameters,docs:{...(P=u.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The block points at a Container through <code>WidgetId</code>; each gesture on it raises <code>SwipeUp</code>, <code>SwipeDown</code>, <code>SwipeLeft</code> or <code>SwipeRight</code>. The surface shows the last event and keeps a short log. Use a touch device or browser device emulation.'
      }
    }
  },
  render: () => {
    const id = uid('swipe-area');
    const template = \`
            <div style="display:grid;gap:12px;max-width:480px;">
                <div \${osuiRoot(id)} style="\${SURFACE_STYLE}">
                    <span data-arrow style="font-size:40px;line-height:1;" aria-hidden="true">☝</span>
                    <strong data-output>Swipe in any direction</strong>
                    <span style="font-size:12px;color:var(--color-neutral-7, #667);">Touch device or device emulation</span>
                </div>
                <ol data-log aria-live="polite" style="margin:0;padding-inline-start:20px;font-size:13px;min-height:4.5em;color:var(--color-neutral-8, #445);"></ol>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const arrow = root.querySelector('[data-arrow]')!;
      const out = root.querySelector('[data-output]')!;
      const log = root.querySelector('[data-log]')!;
      initSwipeEvents(id, register, evt => {
        arrow.textContent = ARROWS[evt];
        out.textContent = \`\${evt} fired\`;
        const entry = document.createElement('li');
        entry.textContent = \`\${new Date().toLocaleTimeString()} — \${evt}\`;
        log.prepend(entry);
        while (log.children.length > 4) log.lastElementChild?.remove();
      });
    });
  }
}`,...(T=(R=u.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};var $,C,A;w.parameters={...w.parameters,docs:{...($=w.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Swipe to dismiss',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'One Swipe Events block per list row, each with <code>WidgetId</code> set to that row. <code>SwipeLeft</code> and <code>SwipeRight</code> slide the row out of the list; the other two events are left unhandled.'
      }
    }
  },
  render: () => {
    const rows = INBOX.map(mail => ({
      ...mail,
      id: uid('swipe-row')
    }));
    const rowMarkup = rows.map(mail => \`
                <div \${osuiRoot(mail.id)} data-row style="display:grid;gap:2px;padding:12px 16px;background:var(--color-neutral-0, #fff);border:1px solid var(--color-neutral-4, #ddd);border-radius:8px;user-select:none;touch-action:pan-y;transition:transform .25s ease, opacity .25s ease;">
                    <strong>\${mail.from}</strong>
                    <span>\${mail.subject}</span>
                    <span style="font-size:13px;color:var(--color-neutral-7, #667);">\${mail.preview}</span>
                </div>\`).join('');
    const template = \`
            <div style="display:grid;gap:8px;max-width:480px;">
                <p style="margin:0;font-size:13px;color:var(--color-neutral-7, #667);">Swipe a message left or right to archive it.</p>
                <div data-list style="display:grid;gap:8px;">\${rowMarkup}</div>
                <p data-empty hidden style="margin:0;text-align:center;color:var(--color-neutral-7, #667);">Inbox zero.</p>
                <button type="button" data-reset class="btn" style="justify-self:start;">Restore messages</button>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const list = root.querySelector<HTMLElement>('[data-list]')!;
      const empty = root.querySelector<HTMLElement>('[data-empty]')!;
      const initialRows = list.innerHTML;
      const ids = rows.map(({
        id
      }) => id);
      wireInboxRows(root, ids, register, list, empty);
      root.querySelector('[data-reset]')!.addEventListener('click', () => {
        list.innerHTML = initialRows;
        empty.hidden = true;
        wireInboxRows(root, ids, register, list, empty);
      });
    });
  }
}`,...(A=(C=w.parameters)==null?void 0:C.docs)==null?void 0:A.source}}};const B=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:u,Playground:l,SwipeToDismiss:w,__namedExportsOrder:_,default:z},Symbol.toStringTag,{value:"Module"}));export{u as B,B as S,w as a};
