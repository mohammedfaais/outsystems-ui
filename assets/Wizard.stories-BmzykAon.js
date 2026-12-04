import{u as g,o as J,r as K,P as Q,c as S}from"./iframe-C-L5kejL.js";const c=[["past","1","Account"],["active","2","Profile"],["next","3","Address"],["next","4","Confirm"]],Z=[["past",'<i class="icon ph ph-user"></i>',"Account"],["active",'<i class="icon ph ph-identification-card"></i>',"Profile"],["next",'<i class="icon ph ph-map-pin"></i>',"Address"],["next",'<i class="icon ph ph-check"></i>',"Confirm"]],ee=c.map(([e,,i])=>[e,"",i]);function X(e,i,o){return`
        <div id="${e}" data-block="WizardItem.WizardItem">
            <div name="${e}" class="osui-wizard-item">
                <div class="osui-wizard-item-icon-wrapper">
                    <div class="osui-wizard-item-icon">${i}</div>
                </div>
                <div class="osui-wizard-item-label">${o}</div>
            </div>
        </div>`}const re={title:"Patterns/Navigation/Wizard",argTypes:{isVertical:{control:"boolean",name:"Wizard.IsVertical",description:"Set the orientation: stacks the steps vertically."},stepBehavior:{control:"inline-radio",options:["ProgressOnly","Interactive"],name:"Wizard.StepsBehaviour",description:"Interactive makes past steps clickable (role=tablist); ProgressOnly renders a plain list."},reverseLabelPosition:{control:"boolean",name:"Item.ReverseLabelPosition",description:"Places the label before the icon (`is-reversed`)."}},args:{isVertical:!1,stepBehavior:"ProgressOnly",reverseLabelPosition:!1}};function u(e,i){const o=g("wizard"),s=i.map(()=>g("wizard-item")),d=`
        <div ${J(o)} class="osui-wizard">
            <div class="list">
                ${i.map(([,a,t],r)=>X(s[r],a,t)).join("")}
            </div>
        </div>`;return K(d,(a,t)=>{const r=Q();r.WizardAPI.Create(o,S({IsVertical:e.isVertical,StepBehavior:e.stepBehavior})),s.forEach((n,l)=>r.WizardItemAPI.Create(n,S({Status:i[l][0],ReverseLabelPosition:e.reverseLabelPosition}))),r.WizardAPI.Initialize(o),s.forEach(n=>r.WizardItemAPI.Initialize(n)),t(()=>{var n,l;s.forEach(f=>{var I,y;return(y=(I=r.WizardItemAPI).Dispose)==null?void 0:y.call(I,f)}),(l=(n=r.WizardAPI).Dispose)==null||l.call(n,o)})})}const v={render:e=>u(e,c)},p={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default Wizard: horizontal steps with `StepsBehaviour` = Interactive, so the completed (Past) step is clickable and the Active step is announced as selected."}}},render:()=>u({isVertical:!1,stepBehavior:"Interactive",reverseLabelPosition:!1},c)},h={tags:["docs-example"],name:"Vertical",parameters:{layout:"padded",docs:{description:{story:"`IsVertical` = True stacks the steps top to bottom with the connector running down the markers."}}},args:{isVertical:!0},render:e=>u(e,c)},z={tags:["docs-example"],name:"Marker: icon",parameters:{layout:"padded",docs:{description:{story:"An Icon widget in each Wizard Item Icon placeholder replaces the step number inside the marker."}}},render:e=>u(e,Z)},P={tags:["docs-example"],name:"Marker: empty (dot)",parameters:{layout:"padded",docs:{description:{story:"An empty Icon placeholder collapses the marker to a small dot, keeping only the status colours and the connector."}}},render:e=>u(e,ee)},b={args:{stepBehavior:"Interactive"},render:e=>u(e,c)},m={name:"Reverse label",parameters:{controls:{disable:!0}},render:()=>{const i=[{label:"Default",reverse:!1},{label:"Reversed",reverse:!0}].map(s=>({...s,wizId:g("wizard"),itemIds:c.map(()=>g("wizard-item"))})),o=document.createElement("div");o.style.cssText="display:flex;flex-direction:column;gap:32px;";for(const s of i){const d=document.createElement("div"),a=document.createElement("div");a.textContent=s.label,a.style.cssText="color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;",d.append(a),d.insertAdjacentHTML("beforeend",`<div ${J(s.wizId)} class="osui-wizard"><div class="list">${s.itemIds.map((t,r)=>X(t,c[r][1],c[r][2])).join("")}</div></div>`),o.append(d)}return K(o.outerHTML,(s,d)=>{const a=Q();for(const t of i)a.WizardAPI.Create(t.wizId,S({IsVertical:!1,StepBehavior:"ProgressOnly"})),t.itemIds.forEach((r,n)=>a.WizardItemAPI.Create(r,S({Status:c[n][0],ReverseLabelPosition:t.reverse}))),a.WizardAPI.Initialize(t.wizId),t.itemIds.forEach(r=>a.WizardItemAPI.Initialize(r)),d(()=>{var r,n;t.itemIds.forEach(l=>{var f,I;return(I=(f=a.WizardItemAPI).Dispose)==null?void 0:I.call(f,l)}),(n=(r=a.WizardAPI).Dispose)==null||n.call(r,t.wizId)})})}},ae=["Playground","BasicUsage","Vertical","MarkerIcon","MarkerEmpty","Interactive","ReverseLabel"];var w,W,E;v.parameters={...v.parameters,docs:{...(w=v.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => renderWizard(args, STEPS)
}`,...(E=(W=v.parameters)==null?void 0:W.docs)==null?void 0:E.source}}};var k,x,A,T,B;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default Wizard: horizontal steps with \`StepsBehaviour\` = Interactive, so the completed (Past) step is clickable and the Active step is announced as selected.'
      }
    }
  },
  render: () => renderWizard({
    isVertical: false,
    stepBehavior: 'Interactive',
    reverseLabelPosition: false
  }, STEPS)
}`,...(A=(x=p.parameters)==null?void 0:x.docs)==null?void 0:A.source},description:{story:"Block defaults: horizontal, `StepsBehaviour` = Interactive (past steps clickable), numbered markers.",...(B=(T=p.parameters)==null?void 0:T.docs)==null?void 0:B.description}}};var M,V,L;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Vertical',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '\`IsVertical\` = True stacks the steps top to bottom with the connector running down the markers.'
      }
    }
  },
  args: {
    isVertical: true
  },
  render: args => renderWizard(args, STEPS)
}`,...(L=(V=h.parameters)==null?void 0:V.docs)==null?void 0:L.source}}};var R,_,C;z.parameters={...z.parameters,docs:{...(R=z.parameters)==null?void 0:R.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Marker: icon',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'An Icon widget in each Wizard Item Icon placeholder replaces the step number inside the marker.'
      }
    }
  },
  render: args => renderWizard(args, ICON_STEPS)
}`,...(C=(_=z.parameters)==null?void 0:_.docs)==null?void 0:C.source}}};var D,O,$;P.parameters={...P.parameters,docs:{...(D=P.parameters)==null?void 0:D.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Marker: empty (dot)',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'An empty Icon placeholder collapses the marker to a small dot, keeping only the status colours and the connector.'
      }
    }
  },
  render: args => renderWizard(args, EMPTY_STEPS)
}`,...($=(O=P.parameters)==null?void 0:O.docs)==null?void 0:$.source}}};var j,H,N;b.parameters={...b.parameters,docs:{...(j=b.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    stepBehavior: 'Interactive'
  },
  render: args => renderWizard(args, STEPS)
}`,...(N=(H=b.parameters)==null?void 0:H.docs)==null?void 0:N.source}}};var U,Y,q,F,G;m.parameters={...m.parameters,docs:{...(U=m.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Reverse label',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const rows = [{
      label: 'Default',
      reverse: false
    }, {
      label: 'Reversed',
      reverse: true
    }] as const;
    const instances = rows.map(row => ({
      ...row,
      wizId: uid('wizard'),
      itemIds: STEPS.map(() => uid('wizard-item'))
    }));
    const board = document.createElement('div');
    board.style.cssText = 'display:flex;flex-direction:column;gap:32px;';
    for (const instance of instances) {
      const item = document.createElement('div');
      const label = document.createElement('div');
      label.textContent = instance.label;
      label.style.cssText = 'color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;';
      item.append(label);
      item.insertAdjacentHTML('beforeend', \`<div \${osuiRoot(instance.wizId)} class="osui-wizard"><div class="list">\${instance.itemIds.map((id, i) => itemMarkup(id, STEPS[i][1], STEPS[i][2])).join('')}</div></div>\`);
      board.append(item);
    }
    return renderPattern(board.outerHTML, (_root, register) => {
      const P = Patterns();
      for (const instance of instances) {
        P.WizardAPI.Create(instance.wizId, cfg({
          IsVertical: false,
          StepBehavior: 'ProgressOnly'
        }));
        instance.itemIds.forEach((id, i) => P.WizardItemAPI.Create(id, cfg({
          Status: STEPS[i][0],
          ReverseLabelPosition: instance.reverse
        })));
        P.WizardAPI.Initialize(instance.wizId);
        instance.itemIds.forEach(id => P.WizardItemAPI.Initialize(id));
        register(() => {
          instance.itemIds.forEach(id => P.WizardItemAPI.Dispose?.(id));
          P.WizardAPI.Dispose?.(instance.wizId);
        });
      }
    });
  }
}`,...(q=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:q.source},description:{story:"Label under the marker, then above it (`ReverseLabelPosition`).",...(G=(F=m.parameters)==null?void 0:F.docs)==null?void 0:G.description}}};const se=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:p,Interactive:b,MarkerEmpty:P,MarkerIcon:z,Playground:v,ReverseLabel:m,Vertical:h,__namedExportsOrder:ae,default:re},Symbol.toStringTag,{value:"Module"}));export{p as B,z as M,h as V,se as W,P as a};
