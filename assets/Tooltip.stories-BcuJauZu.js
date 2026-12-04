import{u as b,r as g,o as v,P as h,c as y}from"./iframe-C-L5kejL.js";const N=["top","top-left","top-right","bottom","bottom-left","bottom-right","left","right","center"],R={title:"Patterns/Interaction/Tooltip",tags:["!ui-pending","ui-reviewed"],argTypes:{isHover:{control:"boolean",name:"IsHover",description:"Opens on hover (low-code Trigger = OnHover); when False it opens on click or keyboard focus (Trigger = OnClick)."},position:{control:"select",options:N,name:"Position",description:"Placement of the balloon relative to the trigger."},startVisible:{control:"boolean",name:"StartVisible",description:"Shows the tooltip as soon as it is built. Low-code parameter: `StartsOpen`."}},args:{isHover:!0,position:"bottom",startVisible:!1},render:o=>{const s=b("tooltip"),e=b("tooltip"),i=`
            <div>
                <div style="display:flex;align-items:center;justify-content:center;min-height:420px;flex-direction:column;gap:100px;">
                    <div ${v(s)} class="osui-tooltip" style="display:inline-block;">
                        <div class="osui-tooltip__content" role="button" tabindex="0">
                            <i class="icon ph ph-question" style="font-size: 2em;"></i>
                        </div>
                        <div class="osui-tooltip__balloon-wrapper osui-balloon" role="tooltip">
                            <div class="osui-tooltip__balloon-wrapper__balloon" id="${s}-balloon">
                                Helpful hint text
                            </div>
                            <div class="osui-tooltip__balloon-arrow"></div>
                        </div>
                    </div>
                    <div ${v(e)} class="osui-tooltip" style="display:inline-block;">
                        <div class="osui-tooltip__content" role="button" tabindex="0">
                            <span class="btn">Hover me</span>
                        </div>
                        <div class="osui-tooltip__balloon-wrapper osui-balloon" role="tooltip">
                            <div class="osui-tooltip__balloon-wrapper__balloon" id="${e}-balloon">
                                This is a helpful but long tip that will explain to you a lot of interesting things in your application.
                            </div>
                            <div class="osui-tooltip__balloon-arrow"></div>
                        </div>
                    </div>
                </div>
            </div>
            `;return g(i,(t,a)=>{const n=h();[s,e].forEach(r=>{n.TooltipAPI.Create(r,y({IsHover:o.isHover,Position:o.position,StartVisible:o.startVisible})),n.TooltipAPI.Initialize(r),a(()=>{var d,P;return(P=(d=n.TooltipAPI).Dispose)==null?void 0:P.call(d,r)})})})}},c={};function W(o,s,e,i){const t=i?` aria-label="${i}"`:"";return`
        <div ${v(o)} class="osui-tooltip" style="display:inline-block;">
            <div class="osui-tooltip__content" role="button" tabindex="0"${t}>${s}</div>
            <div class="osui-tooltip__balloon-wrapper osui-balloon" role="tooltip">
                <div class="osui-tooltip__balloon-wrapper__balloon" id="${o}-balloon">${e}</div>
                <div class="osui-tooltip__balloon-arrow"></div>
            </div>
        </div>`}const q='<i class="icon ph ph-question" aria-hidden="true" style="font-size:1.5em;"></i>',u={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>Trigger</code> OnHover, <code>Position</code> Right, <code>StartsOpen</code> False. Hover or focus the help icon next to the field label to read the hint."}}},render:()=>{const o=b("tooltip"),s=`
            <div style="display:flex;align-items:center;justify-content:center;min-height:160px;">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span>VAT number</span>
                    ${W(o,q,"Your 9-digit VAT registration number, without the country prefix.","What is a VAT number?")}
                </div>
            </div>`;return g(s,(e,i)=>{const t=h();t.TooltipAPI.Create(o,y({IsHover:!0,Position:"right",StartVisible:!1})),t.TooltipAPI.Initialize(o),i(()=>{var a,n;return(n=(a=t.TooltipAPI).Dispose)==null?void 0:n.call(a,o)})})}},l={tags:["docs-example"],name:"Starts open",args:{startVisible:!0},parameters:{layout:"padded",chromatic:{delay:300},docs:{description:{story:"<code>StartsOpen</code> True — both tooltips are visible as soon as they are built, no hover needed. They still close on Esc and reopen on hover."}}}},m={tags:["docs-example"],name:"Click trigger",parameters:{layout:"padded",docs:{description:{story:"<code>Trigger</code> OnClick (<code>IsHover</code> false at runtime) — the balloon opens on click or keyboard focus and stays until Esc, Tab or a click elsewhere. <code>Position</code> is Bottom."}}},render:()=>{const o=b("tooltip"),s=`
            <div style="display:flex;align-items:flex-start;justify-content:center;min-height:200px;padding-top:24px;">
                ${W(o,'<span class="btn">Why is this required?</span>',"We need a VAT number to issue a compliant invoice for business purchases within the EU.")}
            </div>`;return g(s,(e,i)=>{const t=h();t.TooltipAPI.Create(o,y({IsHover:!1,Position:"bottom",StartVisible:!1})),t.TooltipAPI.Initialize(o),i(()=>{var a,n;return(n=(a=t.TooltipAPI).Dispose)==null?void 0:n.call(a,o)})})}},p={tags:["docs-example"],name:"Positions",parameters:{layout:"padded",controls:{disable:!0},chromatic:{delay:300},docs:{description:{story:"Every <code>Position</code> value, pinned open: top, top-left, top-right, bottom, bottom-left, bottom-right, left, right and center. The balloon flips automatically when it would overflow the viewport."}}},render:()=>{const o=N.map(e=>({position:e,id:b("tooltip")})),s=`
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:140px 60px;padding:120px 100px;justify-items:center;">
                ${o.map(({position:e,id:i})=>`
                    <div ${v(i)} class="osui-tooltip" style="display:inline-block;">
                        <div class="osui-tooltip__content" role="button" tabindex="0"><span class="btn">${e}</span></div>
                        <div class="osui-tooltip__balloon-wrapper osui-balloon" role="tooltip">
                            <div class="osui-tooltip__balloon-wrapper__balloon" id="${i}-balloon">${e}</div>
                            <div class="osui-tooltip__balloon-arrow"></div>
                        </div>
                    </div>`).join("")}
            </div>`;return g(s,(e,i)=>{const t=h();for(const{position:a,id:n}of o)t.TooltipAPI.Create(n,y({IsHover:!0,Position:a,StartVisible:!0})),t.TooltipAPI.Initialize(n),i(()=>{var r,d;return(d=(r=t.TooltipAPI).Dispose)==null?void 0:d.call(r,n)})})}},M=["Playground","BasicUsage","Visible","ClickTrigger","Positions"];var f,_,T;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:"{\n  // Renders through the meta-level `render` with the meta args.\n}",...(T=(_=c.parameters)==null?void 0:_.docs)==null?void 0:T.source}}};var x,I,w;u.parameters={...u.parameters,docs:{...(x=u.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>Trigger</code> OnHover, <code>Position</code> Right, <code>StartsOpen</code> False. Hover or focus the help icon next to the field label to read the hint.'
      }
    }
  },
  render: () => {
    const id = uid('tooltip');
    const template = \`
            <div style="display:flex;align-items:center;justify-content:center;min-height:160px;">
                <div style="display:flex;align-items:center;gap:8px;">
                    <span>VAT number</span>
                    \${tooltipMarkup(id, HELP_ICON, 'Your 9-digit VAT registration number, without the country prefix.', 'What is a VAT number?')}
                </div>
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      P.TooltipAPI.Create(id, cfg({
        IsHover: true,
        Position: 'right',
        StartVisible: false
      }));
      P.TooltipAPI.Initialize(id);
      register(() => P.TooltipAPI.Dispose?.(id));
    });
  }
}`,...(w=(I=u.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};var A,S,k,O,V;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Starts open',
  args: {
    startVisible: true
  },
  parameters: {
    layout: 'padded',
    // Entrance animation is 150ms; wait it out so the snapshot is not mid-fade.
    chromatic: {
      delay: 300
    },
    docs: {
      description: {
        story: '<code>StartsOpen</code> True — both tooltips are visible as soon as they are built, no hover needed. They still close on Esc and reopen on hover.'
      }
    }
  }
}`,...(k=(S=l.parameters)==null?void 0:S.docs)==null?void 0:k.source},description:{story:"Pinned open so Chromatic photographs the balloon, not just the trigger.",...(V=(O=l.parameters)==null?void 0:O.docs)==null?void 0:V.description}}};var $,H,C;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Click trigger',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>Trigger</code> OnClick (<code>IsHover</code> false at runtime) — the balloon opens on click or keyboard focus and stays until Esc, Tab or a click elsewhere. <code>Position</code> is Bottom.'
      }
    }
  },
  render: () => {
    const id = uid('tooltip');
    const template = \`
            <div style="display:flex;align-items:flex-start;justify-content:center;min-height:200px;padding-top:24px;">
                \${tooltipMarkup(id, '<span class="btn">Why is this required?</span>', 'We need a VAT number to issue a compliant invoice for business purchases within the EU.')}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      P.TooltipAPI.Create(id, cfg({
        IsHover: false,
        Position: 'bottom',
        StartVisible: false
      }));
      P.TooltipAPI.Initialize(id);
      register(() => P.TooltipAPI.Dispose?.(id));
    });
  }
}`,...(C=(H=m.parameters)==null?void 0:H.docs)==null?void 0:C.source}}};var E,j,z,B,D;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Positions',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    },
    docs: {
      description: {
        story: 'Every <code>Position</code> value, pinned open: top, top-left, top-right, bottom, bottom-left, bottom-right, left, right and center. The balloon flips automatically when it would overflow the viewport.'
      }
    }
  },
  render: () => {
    const entries = POSITION_OPTIONS.map(position => ({
      position,
      id: uid('tooltip')
    }));
    const template = \`
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:140px 60px;padding:120px 100px;justify-items:center;">
                \${entries.map(({
      position,
      id
    }) => \`
                    <div \${osuiRoot(id)} class="osui-tooltip" style="display:inline-block;">
                        <div class="osui-tooltip__content" role="button" tabindex="0"><span class="btn">\${position}</span></div>
                        <div class="osui-tooltip__balloon-wrapper osui-balloon" role="tooltip">
                            <div class="osui-tooltip__balloon-wrapper__balloon" id="\${id}-balloon">\${position}</div>
                            <div class="osui-tooltip__balloon-arrow"></div>
                        </div>
                    </div>\`).join('')}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      for (const {
        position,
        id
      } of entries) {
        P.TooltipAPI.Create(id, cfg({
          IsHover: true,
          Position: position,
          StartVisible: true
        }));
        P.TooltipAPI.Initialize(id);
        register(() => P.TooltipAPI.Dispose?.(id));
      }
    });
  }
}`,...(z=(j=p.parameters)==null?void 0:j.docs)==null?void 0:z.source},description:{story:"Every Position value pinned open on a spaced grid so the balloons don't collide.",...(D=(B=p.parameters)==null?void 0:B.docs)==null?void 0:D.description}}};const F=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:u,ClickTrigger:m,Playground:c,Positions:p,Visible:l,__namedExportsOrder:M,default:R},Symbol.toStringTag,{value:"Module"}));export{u as B,m as C,p as P,F as T,l as V};
