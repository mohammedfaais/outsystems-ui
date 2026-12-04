import{u as g,o as v,r as y,P as X,c as Y}from"./iframe-C-L5kejL.js";const _={title:"Patterns/Utilities/Touch Events",parameters:{docs:{description:{component:"TouchEvents — gesture utility (no visuals of its own). Attaches\r\ntouchstart/move/end listeners to the element named by `WidgetId`, exposing\r\nraw coordinates/deltas. Best exercised on a touch device / device emulation."}}}},h={render:()=>{const e=g("touch"),l=`
            <div ${v(e)} style="display:flex;align-items:center;justify-content:center;min-height:200px;background:var(--color-neutral-2);border-radius:8px;user-select:none;touch-action:none;">
                <span data-output>Touch &amp; drag inside this box (touch device / emulation)</span>
            </div>`;return y(l,(s,n)=>{var d,i;const t=X();t.TouchEventsAPI.Create(e,Y({WidgetId:e})),t.TouchEventsAPI.Initialize(e);const u=s.querySelector("[data-output]");(i=(d=t.TouchEventsAPI).RegisterCallback)==null||i.call(d,e,"Move",(o,a,c,p)=>{u.textContent=`Δx ${Math.round(c)}, Δy ${Math.round(p)}`}),n(()=>{var o,a;return(a=(o=t.TouchEventsAPI).Dispose)==null?void 0:a.call(o,e)})})}};function O(e,l,s){var u,d,i,o,a,c;const n=X(),t=e;n.TouchEventsAPI.Create(t,Y({WidgetId:e})),n.TouchEventsAPI.Initialize(t),s.onStart&&((d=(u=n.TouchEventsAPI).RegisterCallback)==null||d.call(u,t,"Start",s.onStart)),s.onMove&&((o=(i=n.TouchEventsAPI).RegisterCallback)==null||o.call(i,t,"Move",s.onMove)),s.onEnd&&((c=(a=n.TouchEventsAPI).RegisterCallback)==null||c.call(a,t,"End",s.onEnd)),l(()=>{var p,m;return(m=(p=n.TouchEventsAPI).Dispose)==null?void 0:m.call(p,t)})}const r=e=>`${Math.round(e)}px`,f={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"The block points at a Container through <code>WidgetId</code>. <code>Start</code> reports where the finger lands, <code>Move</code> streams the current position plus the offset from the start point, and <code>End</code> adds the gesture duration. Use a touch device or browser device emulation."}}},render:()=>{const e=g("touch-area"),l=n=>`<div style="display:contents;"><dt style="font-weight:600;">${n}</dt><dd data-${n.toLowerCase()} style="margin:0;font-variant-numeric:tabular-nums;color:var(--color-neutral-8, #445);">—</dd></div>`,s=`
            <div style="display:grid;gap:12px;max-width:480px;">
                <div ${v(e)} style="display:flex;align-items:center;justify-content:center;min-height:220px;background:var(--color-neutral-2, #efe);border:1px dashed var(--color-neutral-5, #ccd);border-radius:8px;user-select:none;touch-action:none;text-align:center;">
                    <span>Touch and drag inside this box</span>
                </div>
                <dl style="display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:0;font-size:13px;" aria-live="polite">
                    ${l("Start")}${l("Move")}${l("End")}
                </dl>
            </div>`;return y(s,(n,t)=>{const u=n.querySelector("[data-start]"),d=n.querySelector("[data-move]"),i=n.querySelector("[data-end]");O(e,t,{onStart:(o,a)=>{u.textContent=`X ${r(o)}, Y ${r(a)}`,d.textContent="—",i.textContent="—"},onMove:(o,a,c,p)=>{d.textContent=`X ${r(o)}, Y ${r(a)} · OffsetX ${r(c)}, OffsetY ${r(p)}`},onEnd:(o,a,c,p,m)=>{i.textContent=`X ${r(o)}, Y ${r(a)} · OffsetX ${r(c)}, OffsetY ${r(p)} · TimeTaken ${Math.round(m)}ms`}})})}},x={tags:["docs-example"],name:"Drag a handle",parameters:{layout:"padded",docs:{description:{story:"<code>WidgetId</code> targets a small handle instead of a whole area. The <code>Move</code> offsets drive a CSS transform so the handle follows the finger, and <code>End</code> snaps it back. <code>PreventDefaults</code> stays True so the page does not scroll while dragging."}}},render:()=>{const e=g("touch-handle"),l=`
            <div style="display:grid;gap:12px;max-width:480px;">
                <div style="position:relative;min-height:220px;background:var(--color-neutral-2, #efe);border:1px dashed var(--color-neutral-5, #ccd);border-radius:8px;overflow:hidden;">
                    <div ${v(e)} style="position:absolute;left:calc(50% - 32px);top:calc(50% - 32px);width:64px;height:64px;display:flex;align-items:center;justify-content:center;background:var(--color-primary, #1d63ff);color:var(--color-text-light);border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.2);user-select:none;touch-action:none;transition:transform .2s ease;" aria-label="Drag handle">
                        <span aria-hidden="true" style="font-size:22px;">⠿</span>
                    </div>
                </div>
                <p data-output style="margin:0;font-size:13px;color:var(--color-neutral-8, #445);font-variant-numeric:tabular-nums;" aria-live="polite">Drag the handle around the box.</p>
            </div>`;return y(l,(s,n)=>{const t=s.querySelector(`#${e}`),u=s.querySelector("[data-output]");O(e,n,{onStart:()=>{t.style.transition="none"},onMove:(d,i,o,a)=>{t.style.transform=`translate(${r(o)}, ${r(a)})`,u.textContent=`OffsetX ${r(o)}, OffsetY ${r(a)}`},onEnd:(d,i,o,a,c)=>{t.style.transition="transform .2s ease",t.style.transform="",u.textContent=`Released after ${Math.round(c)}ms at OffsetX ${r(o)}, OffsetY ${r(a)} — snapped back.`}})})}},A=["Playground","BasicUsage","DragToReorder"];var b,$,T,E,P;h.parameters={...h.parameters,docs:{...(b=h.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => {
    const id = uid('touch');
    const template = \`
            <div \${osuiRoot(id)} style="display:flex;align-items:center;justify-content:center;min-height:200px;background:var(--color-neutral-2);border-radius:8px;user-select:none;touch-action:none;">
                <span data-output>Touch &amp; drag inside this box (touch device / emulation)</span>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const P = Patterns();
      P.TouchEventsAPI.Create(id, cfg({
        WidgetId: id
      }));
      P.TouchEventsAPI.Initialize(id);
      const out = root.querySelector('[data-output]')!;
      P.TouchEventsAPI.RegisterCallback?.(id, 'Move', (_x: number, _y: number, tx: number, ty: number) => {
        out.textContent = \`Δx \${Math.round(tx)}, Δy \${Math.round(ty)}\`;
      });
      register(() => P.TouchEventsAPI.Dispose?.(id));
    });
  }
}`,...(T=($=h.parameters)==null?void 0:$.docs)==null?void 0:T.source},description:{story:"The block's input parameters are `WidgetId` (the demo box, wired here) and\r\n`PreventDefaults`, which the low-code block applies itself and the runtime config\r\ndoes not expose — so the playground has no controls; it logs the Move deltas instead.",...(P=(E=h.parameters)==null?void 0:E.docs)==null?void 0:P.description}}};var w,S,C;f.parameters={...f.parameters,docs:{...(w=f.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The block points at a Container through <code>WidgetId</code>. <code>Start</code> reports where the finger lands, <code>Move</code> streams the current position plus the offset from the start point, and <code>End</code> adds the gesture duration. Use a touch device or browser device emulation.'
      }
    }
  },
  render: () => {
    const id = uid('touch-area');
    const row = (name: string) => \`<div style="display:contents;"><dt style="font-weight:600;">\${name}</dt><dd data-\${name.toLowerCase()} style="margin:0;font-variant-numeric:tabular-nums;color:var(--color-neutral-8, #445);">—</dd></div>\`;
    const template = \`
            <div style="display:grid;gap:12px;max-width:480px;">
                <div \${osuiRoot(id)} style="display:flex;align-items:center;justify-content:center;min-height:220px;background:var(--color-neutral-2, #efe);border:1px dashed var(--color-neutral-5, #ccd);border-radius:8px;user-select:none;touch-action:none;text-align:center;">
                    <span>Touch and drag inside this box</span>
                </div>
                <dl style="display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:0;font-size:13px;" aria-live="polite">
                    \${row('Start')}\${row('Move')}\${row('End')}
                </dl>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const start = root.querySelector('[data-start]')!;
      const move = root.querySelector('[data-move]')!;
      const end = root.querySelector('[data-end]')!;
      initTouchEvents(id, register, {
        onStart: (x, y) => {
          start.textContent = \`X \${px(x)}, Y \${px(y)}\`;
          move.textContent = '—';
          end.textContent = '—';
        },
        onMove: (x, y, offsetX, offsetY) => {
          move.textContent = \`X \${px(x)}, Y \${px(y)} · OffsetX \${px(offsetX)}, OffsetY \${px(offsetY)}\`;
        },
        onEnd: (x, y, offsetX, offsetY, timeTaken) => {
          end.textContent = \`X \${px(x)}, Y \${px(y)} · OffsetX \${px(offsetX)}, OffsetY \${px(offsetY)} · TimeTaken \${Math.round(timeTaken)}ms\`;
        }
      });
    });
  }
}`,...(C=(S=f.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};var k,M,I;x.parameters={...x.parameters,docs:{...(k=x.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Drag a handle',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>WidgetId</code> targets a small handle instead of a whole area. The <code>Move</code> offsets drive a CSS transform so the handle follows the finger, and <code>End</code> snaps it back. <code>PreventDefaults</code> stays True so the page does not scroll while dragging.'
      }
    }
  },
  render: () => {
    const id = uid('touch-handle');
    const template = \`
            <div style="display:grid;gap:12px;max-width:480px;">
                <div style="position:relative;min-height:220px;background:var(--color-neutral-2, #efe);border:1px dashed var(--color-neutral-5, #ccd);border-radius:8px;overflow:hidden;">
                    <div \${osuiRoot(id)} style="position:absolute;left:calc(50% - 32px);top:calc(50% - 32px);width:64px;height:64px;display:flex;align-items:center;justify-content:center;background:var(--color-primary, #1d63ff);color:var(--color-text-light);border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.2);user-select:none;touch-action:none;transition:transform .2s ease;" aria-label="Drag handle">
                        <span aria-hidden="true" style="font-size:22px;">⠿</span>
                    </div>
                </div>
                <p data-output style="margin:0;font-size:13px;color:var(--color-neutral-8, #445);font-variant-numeric:tabular-nums;" aria-live="polite">Drag the handle around the box.</p>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const handle = root.querySelector<HTMLElement>(\`#\${id}\`)!;
      const out = root.querySelector('[data-output]')!;
      initTouchEvents(id, register, {
        onStart: () => {
          handle.style.transition = 'none';
        },
        onMove: (_x, _y, offsetX, offsetY) => {
          handle.style.transform = \`translate(\${px(offsetX)}, \${px(offsetY)})\`;
          out.textContent = \`OffsetX \${px(offsetX)}, OffsetY \${px(offsetY)}\`;
        },
        onEnd: (_x, _y, offsetX, offsetY, timeTaken) => {
          handle.style.transition = 'transform .2s ease';
          handle.style.transform = '';
          out.textContent = \`Released after \${Math.round(timeTaken)}ms at OffsetX \${px(offsetX)}, OffsetY \${px(offsetY)} — snapped back.\`;
        }
      });
    });
  }
}`,...(I=(M=x.parameters)==null?void 0:M.docs)==null?void 0:I.source}}};const R=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:f,DragToReorder:x,Playground:h,__namedExportsOrder:A,default:_},Symbol.toStringTag,{value:"Module"}));export{f as B,x as D,R as T};
