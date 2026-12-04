import{c as pe,l as ge,b as he}from"./lowcode-DSD-55wB.js";import{u as r,o as u,r as m,P as w,c as h,a as ve}from"./iframe-C-L5kejL.js";const T=[["What is OutSystems UI?","A component library of TypeScript behaviours and CSS used by OutSystems apps."],["How does theming work?","Through design tokens — CSS custom properties overridden at <code>:root</code>."],["Is it accessible?","Yes. Patterns ship ARIA roles, keyboard support and focus management."]];function D(e,t,n,i=""){return`
        <div id="${e}" data-block="osui">
            <div name="${e}" class="osui-accordion-item">
                <div class="osui-accordion-item__title" id="${e}-title">
                    <div class="osui-accordion-item__title__placeholder">${t}</div>
                    <div class="osui-accordion-item__icon"></div>
                    <div class="osui-accordion-item__icon placeholder-empty">${i}</div>
                </div>
                <div class="osui-accordion-item__content"><div id="${e}-content">${n}</div></div>
            </div>
        </div>`}const v=[{title:"How long does delivery take?",body:"Standard shipping arrives in 3–5 business days. Express orders placed before 2&nbsp;p.m. ship the same day and usually arrive within 48&nbsp;hours."},{title:"What is your return policy?",body:"You can return unused items within 30&nbsp;days of delivery. Start a return from your order history — a prepaid label is generated automatically and refunds are issued within 5&nbsp;business days of receipt."},{title:"Can I change my delivery address?",body:"Yes, while the order is still processing. Open the order detail page and choose <strong>Change address</strong>. Once the parcel ships, contact the carrier directly using the tracking link in your confirmation email."}],k=[{title:"Download annual statement",body:"PDF export of your yearly billing summary, ready for accounting."},{title:"Transfer workspace ownership",body:"Hand off admin rights to another member. Requires two-factor authentication."},{title:"Close account",body:"Permanently delete the workspace and all associated data after a 14-day grace period."}],O=[{initials:"CT",name:"Carlton Turner",role:"Data Analyst",department:"Analytics",status:"Inactive",avatarColor:"violet",details:`
            <p>carlton.turner@example.com · +351 912 000 101</p>
            <p>Data analyst in the Analytics team. Owns monthly revenue reports and the self-service metrics catalogue.</p>
            <p>On extended leave — please contact the Analytics shared inbox for urgent requests.</p>`},{initials:"DR",name:"Diana Rossi",role:"Software Engineer",department:"Development",status:"Active",avatarColor:"indigo",details:`
            <p>diana.rossi@example.com · +351 912 000 202</p>
            <p>Software engineer on the Payments team. Works on checkout flows for web and mobile.</p>
            <p>Reports to Sarah Mitchell · Office: San Francisco</p>`},{initials:"EC",name:"Evelyn Chen",role:"Project Manager",department:"Management",status:"Active",avatarColor:"lime",details:`
            <p>evelyn.chen@example.com · +351 912 000 303</p>
            <p>Project manager for the Product organisation. Coordinates release planning across engineering and design.</p>
            <p>Office: Austin · Best reached before 17:00.</p>`}];function fe(e){const t=e==="Active"?"green":"red";return`<span class="${pe("tag","border-radius-rounded",he(t,!0),ge(t))}">${e}</span>`}function Pe(e){return`
        <div class="sb-accordion-row">
            <div class="${pe("avatar","border-radius-circle",`background-${e.avatarColor}`)}" role="img" aria-label="user initials, ${e.initials}">
                <span class="OSFillParent">${e.initials}</span>
            </div>
            <span class="sb-accordion-row__name">${e.name}</span>
            <span class="sb-accordion-row__meta">${e.role}</span>
            <span class="sb-accordion-row__meta">${e.department}</span>
            ${fe(e.status)}
        </div>`}function E(e,t,n=!1){return e.map((i,o)=>n?ue(t[o],i.title,i.body):Ae(t[o],i.title,i.body)).join("")}function Ae(e,t,n){return`
        <div id="${e}" data-block="osui">
            <div name="${e}" class="osui-accordion-item">
                <div class="osui-accordion-item__title" id="${e}-title">
                    <div class="osui-accordion-item__icon"></div>
                    <div class="osui-accordion-item__icon placeholder-empty"></div>
                    <div class="osui-accordion-item__title__placeholder">
                        <span>${t}</span>
                    </div>
                </div>
                <div class="osui-accordion-item__content"><div id="${e}-content">${n}</div></div>
            </div>
        </div>`}function ue(e,t,n){return`
        <div id="${e}" data-block="osui">
            <div name="${e}" class="osui-accordion-item">
                <div class="osui-accordion-item__title" id="${e}-title">
                    <div class="osui-accordion-item__icon"></div>
                    <div class="osui-accordion-item__icon placeholder-empty"></div>
                    <div class="osui-accordion-item__title__placeholder">${t}</div>
                </div>
                <div class="osui-accordion-item__content"><div id="${e}-content">${n}</div></div>
            </div>
        </div>`}function be(e){const t={Icon:e.icon??"Caret",IsDisabled:e.isDisabled??!1,StartsExpanded:e.startsExpanded??!1,ToggleWithIcon:!1};return e.iconPosition!==void 0&&(t.IconPosition=e.iconPosition),h(t)}function $(e,t,n,i={}){const o=w(),c={icon:"Caret",isDisabled:!1,startsExpanded:!1};o.AccordionAPI.Create(e,h({MultipleItems:i.multipleItems??!1})),t.forEach((s,l)=>{var a;const d={...c,...(a=i.items)==null?void 0:a[l]};o.AccordionItemAPI.Create(s,be(d))}),o.AccordionAPI.Initialize(e),t.forEach(s=>o.AccordionItemAPI.Initialize(s)),n(()=>{var s,l;t.forEach(d=>{var a,p;return(p=(a=o.AccordionItemAPI).Dispose)==null?void 0:p.call(a,d)}),(l=(s=o.AccordionAPI).Dispose)==null||l.call(s,e)})}const ye={title:"Patterns/Content/Accordion",tags:["!ui-pending","ui-reviewed"],argTypes:{multipleItems:{control:"boolean",name:"Accordion.MultipleItems",description:"Set to True to allow multiple Accordion items to be expanded simultaneously."},icon:{control:"select",options:["Caret","PlusMinus","Custom"],name:"Item.Icon",description:"Indicator icon: Caret, PlusMinus or Custom (a developer-supplied icon in the CustomIcon placeholder)."},iconPosition:{control:"inline-radio",options:["left","right"],name:"Item.IconPosition",description:"Side of the title where the indicator icon is rendered."},startsExpanded:{control:"boolean",name:"Item.StartsExpanded",description:"Renders the item already expanded when it is built."}},args:{multipleItems:!1,icon:"Caret",iconPosition:"right",startsExpanded:!1}},A={render:e=>{const t=r("accordion"),n=T.map(()=>r("accordion-item")),i=`
            <div ${u(t)} class="osui-accordion">
                ${T.map(([o,c],s)=>D(n[s],o,c)).join("")}
            </div>`;return m(i,(o,c)=>{const s=w();s.AccordionAPI.Create(t,h({MultipleItems:e.multipleItems}));const l=h({Icon:e.icon,IconPosition:e.iconPosition,IsDisabled:!1,StartsExpanded:e.startsExpanded,ToggleWithIcon:!1});n.forEach(d=>s.AccordionItemAPI.Create(d,l)),s.AccordionAPI.Initialize(t),n.forEach(d=>s.AccordionItemAPI.Initialize(d)),c(()=>{var d,a;n.forEach(p=>{var f,P;return(P=(f=s.AccordionItemAPI).Dispose)==null?void 0:P.call(f,p)}),(a=(d=s.AccordionAPI).Dispose)==null||a.call(d,t)})})}},b={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default behaviour — <code>MultipleItems</code> is False, so only one section stays open at a time."}}},render:()=>{const e=r("accordion"),t=v.map(()=>r("accordion-item")),n=`
            <div ${u(e)} class="osui-accordion">
                ${E(v,t)}
            </div>`;return m(n,(i,o)=>{$(e,t,o,{multipleItems:!1})})}},y={tags:["docs-example"],name:"Plus/minus icon",parameters:{layout:"padded",docs:{description:{story:"<code>Icon</code> is PlusMinus — plus when collapsed, minus when expanded. <code>IconPosition</code> is <code>right</code> so the control sits on the left of the title row."}}},render:()=>{const e=r("accordion"),t=v.map(()=>r("accordion-item")),n=`
            <div ${u(e)} class="osui-accordion">
                ${E(v,t)}
            </div>`;return m(n,(i,o)=>{$(e,t,o,{items:t.map(()=>({icon:"PlusMinus",iconPosition:"right"}))})})}},_={tags:["docs-example"],name:"Multiple expand",parameters:{layout:"padded",docs:{description:{story:"<code>MultipleItems</code> is True — expanding one section does not collapse the others."}}},render:()=>{const e=r("accordion"),t=v.map(()=>r("accordion-item")),n=`
            <div ${u(e)} class="osui-accordion">
                ${E(v,t)}
            </div>`;return m(n,(i,o)=>{$(e,t,o,{multipleItems:!0,items:[{startsExpanded:!0},{startsExpanded:!0}]})})}},C={tags:["docs-example"],name:"Disabled items",parameters:{layout:"padded",docs:{description:{story:"<code>IsDisabled</code> is True on every item — the title row is shown but cannot be toggled."}}},render:()=>{const e=r("accordion"),t=k.map(()=>r("accordion-item")),n=`
            <div ${u(e)} class="osui-accordion">
                ${E(k,t)}
            </div>`;return m(n,(i,o)=>{$(e,t,o,{items:t.map(()=>({isDisabled:!0}))})})}},x={tags:["docs-example"],name:"Custom title markup",parameters:{layout:"padded",docs:{description:{story:"Custom markup in the title placeholder — compose richer header rows while content still expands below."}}},render:()=>{const e=r("accordion"),t=O.map(()=>r("accordion-item")),n=`
            <div ${u(e)} class="osui-accordion" style="max-width: 960px;">
                ${O.map((i,o)=>ue(t[o],Pe(i),i.details)).join("")}
            </div>`;return m(n,(i,o)=>{$(e,t,o)})}},S={args:{startsExpanded:!0},render:e=>{const t=r("accordion-item"),n=`
            <div class="osui-accordion">
                ${D(t,"Standalone item (disabled)","AccordionItem also works without a parent Accordion.")}
            </div>`;return m(n,(i,o)=>ve("AccordionItemAPI",t,{Icon:e.icon,IconPosition:e.iconPosition,IsDisabled:!0,StartsExpanded:e.startsExpanded,ToggleWithIcon:!1},o))}},_e="color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;";function Ie(e){const t=document.createElement("div");t.style.cssText="align-items:flex-start;display:flex;flex-direction:column;gap:24px;";const n=[];for(const i of e){const o=r("accordion"),c=r("accordion-item"),s=document.createElement("div"),l=document.createElement("div");l.textContent=i.label,l.style.cssText=_e,s.append(l),s.insertAdjacentHTML("beforeend",`<div ${u(o)} class="osui-accordion" style="width:420px;">${D(c,"Section","Item content.",i.customIcon??"")}</div>`),t.append(s),n.push(d=>{const a=w();a.AccordionAPI.Create(o,h({MultipleItems:!1})),a.AccordionItemAPI.Create(c,h({Icon:i.icon,IconPosition:i.iconPosition,IsDisabled:!1,StartsExpanded:!1,ToggleWithIcon:!1})),a.AccordionAPI.Initialize(o),a.AccordionItemAPI.Initialize(c),d(()=>{var p,f,P,M;(f=(p=a.AccordionItemAPI).Dispose)==null||f.call(p,c),(M=(P=a.AccordionAPI).Dispose)==null||M.call(P,o)})})}return m(t.outerHTML,(i,o)=>{for(const c of n)c(o)})}const I={parameters:{controls:{disable:!0}},render:()=>Ie([{label:"Caret",icon:"Caret",iconPosition:"right"},{label:"PlusMinus",icon:"PlusMinus",iconPosition:"right"},{label:"Custom",icon:"Custom",iconPosition:"right",customIcon:'<i class="icon ph ph-star" aria-hidden="true"></i>'}])},g={parameters:{controls:{disable:!0}},render:()=>Ie([{label:"Right",icon:"Caret",iconPosition:"right"},{label:"Left",icon:"Caret",iconPosition:"left"}])},Ce=["Playground","BasicUsage","PlusMinusIcon","MultipleExpand","DisabledItems","CustomTitleMarkup","SingleDisabledItem","Icons","IconPosition"];var B,F,R;A.parameters={...A.parameters,docs:{...(B=A.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: args => {
    const accId = uid('accordion');
    const itemIds = FAQ.map(() => uid('accordion-item'));
    const template = \`
            <div \${osuiRoot(accId)} class="osui-accordion">
                \${FAQ.map(([t, b], i) => itemMarkup(itemIds[i], t, b)).join('')}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      // 1. parent, 2. items
      P.AccordionAPI.Create(accId, cfg({
        MultipleItems: args.multipleItems
      }));
      const itemConfig = cfg({
        Icon: args.icon,
        IconPosition: args.iconPosition,
        IsDisabled: false,
        StartsExpanded: args.startsExpanded,
        ToggleWithIcon: false
      });
      itemIds.forEach(id => P.AccordionItemAPI.Create(id, itemConfig));
      // 3. initialize parent, 4. initialize items
      P.AccordionAPI.Initialize(accId);
      itemIds.forEach(id => P.AccordionItemAPI.Initialize(id));
      // teardown: items before parent
      register(() => {
        itemIds.forEach(id => P.AccordionItemAPI.Dispose?.(id));
        P.AccordionAPI.Dispose?.(accId);
      });
    });
  }
}`,...(R=(F=A.parameters)==null?void 0:F.docs)==null?void 0:R.source}}};var z,j,L;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default behaviour — <code>MultipleItems</code> is False, so only one section stays open at a time.'
      }
    }
  },
  render: () => {
    const accId = uid('accordion');
    const itemIds = BASIC_FAQ.map(() => uid('accordion-item'));
    const template = \`
            <div \${osuiRoot(accId)} class="osui-accordion">
                \${renderItemsDoc(BASIC_FAQ, itemIds)}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      initAccordion(accId, itemIds, register, {
        multipleItems: false
      });
    });
  }
}`,...(L=(j=b.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var Q,W,H;y.parameters={...y.parameters,docs:{...(Q=y.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Plus/minus icon',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>Icon</code> is PlusMinus — plus when collapsed, minus when expanded. <code>IconPosition</code> is <code>right</code> so the control sits on the left of the title row.'
      }
    }
  },
  render: () => {
    const accId = uid('accordion');
    const itemIds = BASIC_FAQ.map(() => uid('accordion-item'));
    const template = \`
            <div \${osuiRoot(accId)} class="osui-accordion">
                \${renderItemsDoc(BASIC_FAQ, itemIds)}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      initAccordion(accId, itemIds, register, {
        items: itemIds.map(() => ({
          icon: 'PlusMinus',
          iconPosition: 'right'
        }))
      });
    });
  }
}`,...(H=(W=y.parameters)==null?void 0:W.docs)==null?void 0:H.source}}};var Y,N,U;_.parameters={..._.parameters,docs:{...(Y=_.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Multiple expand',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>MultipleItems</code> is True — expanding one section does not collapse the others.'
      }
    }
  },
  render: () => {
    const accId = uid('accordion');
    const itemIds = BASIC_FAQ.map(() => uid('accordion-item'));
    const template = \`
            <div \${osuiRoot(accId)} class="osui-accordion">
                \${renderItemsDoc(BASIC_FAQ, itemIds)}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      initAccordion(accId, itemIds, register, {
        multipleItems: true,
        items: [{
          startsExpanded: true
        }, {
          startsExpanded: true
        }]
      });
    });
  }
}`,...(U=(N=_.parameters)==null?void 0:N.docs)==null?void 0:U.source}}};var q,G,J;C.parameters={...C.parameters,docs:{...(q=C.parameters)==null?void 0:q.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Disabled items',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsDisabled</code> is True on every item — the title row is shown but cannot be toggled.'
      }
    }
  },
  render: () => {
    const accId = uid('accordion');
    const itemIds = DISABLED_ACTIONS.map(() => uid('accordion-item'));
    const template = \`
            <div \${osuiRoot(accId)} class="osui-accordion">
                \${renderItemsDoc(DISABLED_ACTIONS, itemIds)}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      initAccordion(accId, itemIds, register, {
        items: itemIds.map(() => ({
          isDisabled: true
        }))
      });
    });
  }
}`,...(J=(G=C.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,V,X;x.parameters={...x.parameters,docs:{...(K=x.parameters)==null?void 0:K.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Custom title markup',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Custom markup in the title placeholder — compose richer header rows while content still expands below.'
      }
    }
  },
  render: () => {
    const accId = uid('accordion');
    const itemIds = EMPLOYEES.map(() => uid('accordion-item'));
    const template = \`
            <div \${osuiRoot(accId)} class="osui-accordion" style="max-width: 960px;">
                \${EMPLOYEES.map((employee, i) => itemMarkupHtmlTitle(itemIds[i], employeeTitleMarkup(employee), employee.details)).join('')}
            </div>\`;
    return renderPattern(template, (_root, register) => {
      initAccordion(accId, itemIds, register);
    });
  }
}`,...(X=(V=x.parameters)==null?void 0:V.docs)==null?void 0:X.source}}};var Z,ee,te;S.parameters={...S.parameters,docs:{...(Z=S.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    startsExpanded: true
  },
  render: args => {
    const id = uid('accordion-item');
    const template = \`
            <div class="osui-accordion">
                \${itemMarkup(id, 'Standalone item (disabled)', 'AccordionItem also works without a parent Accordion.')}
            </div>\`;
    return renderPattern(template, (_root, register) => createAndInit('AccordionItemAPI', id, {
      Icon: args.icon,
      IconPosition: args.iconPosition,
      IsDisabled: true,
      StartsExpanded: args.startsExpanded,
      ToggleWithIcon: false
    }, register));
  }
}`,...(te=(ee=S.parameters)==null?void 0:ee.docs)==null?void 0:te.source}}};var oe,ne,ie,se,ae;I.parameters={...I.parameters,docs:{...(oe=I.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderItems([{
    label: 'Caret',
    icon: 'Caret',
    iconPosition: 'right'
  }, {
    label: 'PlusMinus',
    icon: 'PlusMinus',
    iconPosition: 'right'
  }, {
    label: 'Custom',
    icon: 'Custom',
    iconPosition: 'right',
    customIcon: '<i class="icon ph ph-star" aria-hidden="true"></i>'
  }])
}`,...(ie=(ne=I.parameters)==null?void 0:ne.docs)==null?void 0:ie.source},description:{story:"Caret, plus/minus, and a developer-supplied icon in the custom placeholder.",...(ae=(se=I.parameters)==null?void 0:se.docs)==null?void 0:ae.description}}};var re,ce,de,le,me;g.parameters={...g.parameters,docs:{...(re=g.parameters)==null?void 0:re.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderItems([{
    label: 'Right',
    icon: 'Caret',
    iconPosition: 'right'
  }, {
    label: 'Left',
    icon: 'Caret',
    iconPosition: 'left'
  }])
}`,...(de=(ce=g.parameters)==null?void 0:ce.docs)==null?void 0:de.source},description:{story:"`right` (the platform default) keeps the icon at the end of the title. `left` reverses the row, placing it at the start.",...(me=(le=g.parameters)==null?void 0:le.docs)==null?void 0:me.description}}};const $e=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:b,CustomTitleMarkup:x,DisabledItems:C,IconPosition:g,Icons:I,MultipleExpand:_,Playground:A,PlusMinusIcon:y,SingleDisabledItem:S,__namedExportsOrder:Ce,default:ye},Symbol.toStringTag,{value:"Module"}));export{$e as A,b as B,x as C,C as D,_ as M,y as P};
