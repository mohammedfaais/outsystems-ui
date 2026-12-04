import{u as h,r as P,o as g,P as c,c as v}from"./iframe-C-L5kejL.js";const L=["top","top-left","top-right","bottom","bottom-left","bottom-right","center"],q={title:"Patterns/Interaction/Notification",tags:["!ui-pending","ui-reviewed"],argTypes:{position:{control:"select",options:L,name:"Position",description:"Set the position where the notification appears on the screen."},width:{control:"text",name:"Width",description:"Set the Notification width (CSS length); 370px by default."},interactToClose:{control:"boolean",name:"OptionalConfigs.InteractToClose",description:"Closes the notification on interaction outside it (click outside or Escape)."},closeAfterTime:{control:"number",name:"OptionalConfigs.CloseAfterTime (ms, 0 = off)",description:"Milliseconds after which the notification closes itself; 0 keeps it open."}},args:{position:"top",width:"370px",interactToClose:!0,closeAfterTime:0}},l={render:t=>{const o=h("notification"),n=`
            <div style="min-height:200px;">
                <button class="btn btn-primary" data-open type="button">Show notification</button>
                <div ${g(o)} class="osui-notification" aria-hidden="true" tabindex="-1">
                    <div style="padding:16px;">Saved successfully. ✓</div>
                </div>
            </div>`;return P(n,(i,e)=>{var a;const s=c();s.NotificationAPI.Create(o,v({Position:t.position,Width:t.width,InteractToClose:t.interactToClose,CloseAfterTime:t.closeAfterTime,NeedsSwipes:!1,StartsOpen:!1})),s.NotificationAPI.Initialize(o),(a=i.querySelector("[data-open]"))==null||a.addEventListener("click",()=>s.NotificationAPI.Show(o)),e(()=>{var d,p;return(p=(d=s.NotificationAPI).Dispose)==null?void 0:p.call(d,o)})})}},M={Position:"top",Width:"370px",InteractToClose:!0,CloseAfterTime:0,StartsOpen:!1};function y(t,o){return`
        <div ${g(t)} class="osui-notification" aria-hidden="true" tabindex="-1">
            <div style="display:flex;align-items:center;gap:12px;padding:16px;">${o}</div>
        </div>`}function b(t,o,n){const i=c();i.NotificationAPI.Create(t,v({...M,...o,NeedsSwipes:!1})),i.NotificationAPI.Initialize(t),n(()=>{var e,s;return(s=(e=i.NotificationAPI).Dispose)==null?void 0:s.call(e,t)})}const j=`
    <i class="icon ph ph-check-circle" aria-hidden="true" style="font-size:1.5em;color:var(--color-success);"></i>
    <div>
        <strong>Invoice #1042 sent</strong>
        <div style="color:var(--color-text-subtle);">The customer will receive a copy by email.</div>
    </div>`,f={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>Position</code> Top, <code>Width</code> 370px, <code>StartsOpen</code> False. The button shows the notification; a click on it or <kbd>Esc</kbd> dismisses it (<code>InteractToClose</code>)."}}},render:()=>{const t=h("notification"),o=`
            <div style="min-height:320px;">
                <button class="btn btn-primary" data-open type="button">Send invoice</button>
                ${y(t,j)}
            </div>`;return P(o,(n,i)=>{var e;b(t,{},i),(e=n.querySelector("[data-open]"))==null||e.addEventListener("click",()=>c().NotificationAPI.Show(t))})}},R=[["Top","top"],["Bottom right","bottom-right"],["Center","center"]],u={tags:["docs-example"],name:"Position",parameters:{layout:"padded",docs:{description:{story:"One notification per <code>Position</code> — Top, BottomRight and Center. Each button shows its own instance; the notification is fixed, so it pins to that edge of the viewport."}}},render:()=>{const t=R.map(([n,i])=>({label:n,position:i,id:h("notification")})),o=`
            <div style="min-height:320px;display:flex;flex-wrap:wrap;gap:12px;align-content:flex-start;">
                ${t.map(({label:n,position:i,id:e})=>`
                <button class="btn" data-open="${e}" type="button">Show at ${n}</button>
                ${y(e,`<span>Position: <strong>${i}</strong></span>`)}`).join("")}
            </div>`;return P(o,(n,i)=>{var e;for(const{position:s,id:a}of t)b(a,{Position:s,Width:"260px"},i),(e=n.querySelector(`[data-open="${a}"]`))==null||e.addEventListener("click",()=>c().NotificationAPI.Show(a))})}},m={tags:["docs-example"],name:"Auto close",parameters:{layout:"padded",docs:{description:{story:"<code>OptionalConfigs.CloseAfterTime</code> is 3000 — the notification hides itself three seconds after it is shown. 0 (the default) keeps it open until the user dismisses it."}}},render:()=>{const t=h("notification"),o=`
            <div style="min-height:320px;">
                <button class="btn btn-primary" data-open type="button">Save draft</button>
                ${y(t,`<i class="icon ph ph-floppy-disk" aria-hidden="true" style="font-size:1.5em;"></i>
                    <span>Draft saved — this closes in 3 seconds.</span>`)}
            </div>`;return P(o,(n,i)=>{var e;b(t,{CloseAfterTime:3e3},i),(e=n.querySelector("[data-open]"))==null||e.addEventListener("click",()=>c().NotificationAPI.Show(t))})}},r={parameters:{controls:{disable:!0},chromatic:{delay:500}},render:()=>{const t=L.map(n=>({position:n,id:h("notification")})),o=`
            <div style="min-height:420px;">
                ${t.map(({position:n,id:i})=>`
                <div ${g(i)} class="osui-notification" aria-hidden="true" tabindex="-1">
                    <div style="padding:12px 16px;">${n}</div>
                </div>`).join("")}
            </div>`;return P(o,(n,i)=>{const e=c();for(const{position:s,id:a}of t)e.NotificationAPI.Create(a,v({Position:s,Width:"180px",InteractToClose:!1,CloseAfterTime:0,NeedsSwipes:!1,StartsOpen:!0})),e.NotificationAPI.Initialize(a),i(()=>{var d,p;return(p=(d=e.NotificationAPI).Dispose)==null?void 0:p.call(d,a)})})}},V=["Playground","BasicUsage","PositionVariants","AutoClose","Positions"];var S,x,I;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => {
    const id = uid('notification');
    const template = \`
            <div style="min-height:200px;">
                <button class="btn btn-primary" data-open type="button">Show notification</button>
                <div \${osuiRoot(id)} class="osui-notification" aria-hidden="true" tabindex="-1">
                    <div style="padding:16px;">Saved successfully. ✓</div>
                </div>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const P = Patterns();
      P.NotificationAPI.Create(id, cfg({
        Position: args.position,
        Width: args.width,
        InteractToClose: args.interactToClose,
        CloseAfterTime: args.closeAfterTime,
        NeedsSwipes: false,
        StartsOpen: false
      }));
      P.NotificationAPI.Initialize(id);
      root.querySelector('[data-open]')?.addEventListener('click', () => P.NotificationAPI.Show(id));
      register(() => P.NotificationAPI.Dispose?.(id));
    });
  }
}`,...(I=(x=l.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var N,T,A;f.parameters={...f.parameters,docs:{...(N=f.parameters)==null?void 0:N.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>Position</code> Top, <code>Width</code> 370px, <code>StartsOpen</code> False. The button shows the notification; a click on it or <kbd>Esc</kbd> dismisses it (<code>InteractToClose</code>).'
      }
    }
  },
  render: () => {
    const id = uid('notification');
    const template = \`
            <div style="min-height:320px;">
                <button class="btn btn-primary" data-open type="button">Send invoice</button>
                \${notificationMarkup(id, INVOICE_SENT)}
            </div>\`;
    return renderPattern(template, (root, register) => {
      initNotification(id, {}, register);
      root.querySelector('[data-open]')?.addEventListener('click', () => Patterns().NotificationAPI.Show(id));
    });
  }
}`,...(A=(T=f.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var w,C,O;u.parameters={...u.parameters,docs:{...(w=u.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Position',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'One notification per <code>Position</code> — Top, BottomRight and Center. Each button shows its own instance; the notification is fixed, so it pins to that edge of the viewport.'
      }
    }
  },
  render: () => {
    const entries = POSITION_DEMOS.map(([label, position]) => ({
      label,
      position,
      id: uid('notification')
    }));
    const template = \`
            <div style="min-height:320px;display:flex;flex-wrap:wrap;gap:12px;align-content:flex-start;">
                \${entries.map(({
      label,
      position,
      id
    }) => \`
                <button class="btn" data-open="\${id}" type="button">Show at \${label}</button>
                \${notificationMarkup(id, \`<span>Position: <strong>\${position}</strong></span>\`)}\`).join('')}
            </div>\`;
    return renderPattern(template, (root, register) => {
      for (const {
        position,
        id
      } of entries) {
        initNotification(id, {
          Position: position,
          Width: '260px'
        }, register);
        root.querySelector(\`[data-open="\${id}"]\`)?.addEventListener('click', () => Patterns().NotificationAPI.Show(id));
      }
    });
  }
}`,...(O=(C=u.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};var k,$,E;m.parameters={...m.parameters,docs:{...(k=m.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Auto close',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>OptionalConfigs.CloseAfterTime</code> is 3000 — the notification hides itself three seconds after it is shown. 0 (the default) keeps it open until the user dismisses it.'
      }
    }
  },
  render: () => {
    const id = uid('notification');
    const template = \`
            <div style="min-height:320px;">
                <button class="btn btn-primary" data-open type="button">Save draft</button>
                \${notificationMarkup(id, \`<i class="icon ph ph-floppy-disk" aria-hidden="true" style="font-size:1.5em;"></i>
                    <span>Draft saved — this closes in 3 seconds.</span>\`)}
            </div>\`;
    return renderPattern(template, (root, register) => {
      initNotification(id, {
        CloseAfterTime: 3000
      }, register);
      root.querySelector('[data-open]')?.addEventListener('click', () => Patterns().NotificationAPI.Show(id));
    });
  }
}`,...(E=($=m.parameters)==null?void 0:$.docs)==null?void 0:E.source}}};var _,D,B,W,z;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    chromatic: {
      delay: 500
    }
  },
  render: () => {
    const entries = POSITION_OPTIONS.map(position => ({
      position,
      id: uid('notification')
    }));
    const template = \`
            <div style="min-height:420px;">
                \${entries.map(({
      position,
      id
    }) => \`
                <div \${osuiRoot(id)} class="osui-notification" aria-hidden="true" tabindex="-1">
                    <div style="padding:12px 16px;">\${position}</div>
                </div>\`).join('')}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      for (const {
        position,
        id
      } of entries) {
        P.NotificationAPI.Create(id, cfg({
          Position: position,
          Width: '180px',
          InteractToClose: false,
          CloseAfterTime: 0,
          NeedsSwipes: false,
          StartsOpen: true
        }));
        P.NotificationAPI.Initialize(id);
        register(() => P.NotificationAPI.Dispose?.(id));
      }
    });
  }
}`,...(B=(D=r.parameters)==null?void 0:D.docs)==null?void 0:B.source},description:{story:"Every Position value, all open at once (`StartsOpen: true`). The notification\r\nis `position: fixed`, so the seven instances pin to the viewport edges.",...(z=(W=r.parameters)==null?void 0:W.docs)==null?void 0:z.description}}};const U=Object.freeze(Object.defineProperty({__proto__:null,AutoClose:m,BasicUsage:f,Playground:l,PositionVariants:u,Positions:r,__namedExportsOrder:V,default:q},Symbol.toStringTag,{value:"Module"}));export{m as A,f as B,U as N,u as P};
