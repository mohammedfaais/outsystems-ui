import{u as m,r as x,P as E,c as u,o as w}from"./iframe-C-L5kejL.js";const de=3,S=[["Overview","The Tabs pattern switches between sibling content panes."],["Details","Each header item maps to a content item by <code>data-tab</code> index."],["Activity","Set the starting tab and orientation via the controls."],["Settings","Header items wrap or scroll when there are more than fit the row."],["Members","Each pane is a separate <code>osui-tabs__content-item</code>."],["Billing","The active indicator animates between the selected headers."]],ce={title:"Patterns/Navigation/Tabs",tags:["!ui-pending","ui-reviewed"],argTypes:{startingTab:{control:{type:"number",min:0,max:5},name:"StartingTab",description:"Zero-based index of the tab active when built."},justifyHeaders:{control:"boolean",name:"OptionalConfigs.JustifyHeaders",description:"Stretches the header items to fill the available width."},orientation:{control:"inline-radio",options:["horizontal","vertical"],name:"TabsOrientation",description:"Horizontal (headers above the content) or Vertical (headers beside it)."},verticalPosition:{control:"inline-radio",options:["left","right"],name:"TabsVerticalPosition",description:"Side of the content where vertical headers sit."},disabledTab:{control:{type:"number",min:-1,max:5},name:"DisabledTab (story-only, -1 = none)",description:"Story-only: index of the TabsHeaderItem rendered disabled; -1 disables none."}},args:{startingTab:0,justifyHeaders:!1,orientation:"horizontal",verticalPosition:"left",disabledTab:de}},A={render:i=>{const o=m("tabs"),r=S.map(()=>m("tabs-header")),e=S.map(()=>m("tabs-content")),d=S.map((l,s)=>`<div id="${r[s]}" data-block="osui"><button name="${r[s]}" class="osui-tabs__header-item" data-tab="${s}" role="tab" type="button">${l[0]}</button></div>`).join(""),t=S.map((l,s)=>`<div id="${e[s]}" data-block="osui"><article name="${e[s]}" class="osui-tabs__content-item" data-tab="${s}"><div style="padding:16px;">${l[1]}</div></article></div>`).join(""),c=`
            <section ${w(o)} class="osui-tabs">
                <header class="osui-tabs__header">
                    <div class="display-contents placeholder-empty">${d}</div>
                    <div class="osui-tabs__header__indicator"></div>
                </header>
                <section class="osui-tabs__content">
                    <div class="display-contents placeholder-empty">${t}</div>
                </section>
            </section>`;return x(c,(l,s)=>{const a=E();a.TabsAPI.Create(o,u({StartingTab:i.startingTab,JustifyHeaders:i.justifyHeaders,TabsOrientation:i.orientation,TabsVerticalPosition:i.verticalPosition,Height:"auto"})),r.forEach(n=>a.TabsHeaderItemAPI.Create(n,u())),e.forEach(n=>a.TabsContentItemAPI.Create(n,u())),a.TabsAPI.Initialize(o),r.forEach(n=>a.TabsHeaderItemAPI.Initialize(n)),e.forEach(n=>a.TabsContentItemAPI.Initialize(n)),i.disabledTab>=0&&i.disabledTab<r.length&&a.TabsHeaderItemAPI.DisableTabItem(r[i.disabledTab]),s(()=>{var n,b;r.forEach(T=>{var h,p;return(p=(h=a.TabsHeaderItemAPI).Dispose)==null?void 0:p.call(h,T)}),e.forEach(T=>{var h,p;return(p=(h=a.TabsContentItemAPI).Dispose)==null?void 0:p.call(h,T)}),(b=(n=a.TabsAPI).Dispose)==null||b.call(n,o)})})}},oe=[["Overview",'<p style="margin:0 0 8px;"><strong>Trail running shoes</strong> — lightweight, breathable upper with a rock plate for technical terrain.</p><p style="margin:0;">Available in sizes 36–47. Free returns within 30 days.</p>'],["Specifications",'<ul style="margin:0;padding-left:20px;"><li>Weight: 265 g (size 42)</li><li>Drop: 6 mm</li><li>Lug depth: 4 mm</li><li>Upper: recycled mesh, 60% post-consumer content</li></ul>'],["Reviews",'<p style="margin:0 0 8px;"><strong>4.6 / 5</strong> from 128 reviews.</p><p style="margin:0;">“Grippy on wet rock and still comfortable after 30 km.” — Marta P.</p>']];function re(i,o={}){const r=m("tabs"),e=i.map(()=>m("tabs-header")),d=i.map(()=>m("tabs-content")),t=i.map((s,a)=>`<div id="${e[a]}" data-block="osui"><button name="${e[a]}" class="osui-tabs__header-item" data-tab="${a}" role="tab" type="button">${s[0]}</button></div>`).join(""),c=i.map((s,a)=>`<div id="${d[a]}" data-block="osui"><article name="${d[a]}" class="osui-tabs__content-item" data-tab="${a}"><div style="padding:16px;">${s[1]}</div></article></div>`).join(""),l=`
        <section ${w(r)} class="osui-tabs" style="max-width:640px;">
            <header class="osui-tabs__header">
                <div class="display-contents placeholder-empty">${t}</div>
                <div class="osui-tabs__header__indicator"></div>
            </header>
            <section class="osui-tabs__content">
                <div class="display-contents placeholder-empty">${c}</div>
            </section>
        </section>`;return x(l,(s,a)=>{const n=E();n.TabsAPI.Create(r,u({StartingTab:o.startingTab??0,JustifyHeaders:o.justifyHeaders??!1,TabsOrientation:o.orientation??"horizontal",TabsVerticalPosition:o.verticalPosition??"left",Height:"auto"})),e.forEach(b=>n.TabsHeaderItemAPI.Create(b,u())),d.forEach(b=>n.TabsContentItemAPI.Create(b,u())),n.TabsAPI.Initialize(r),e.forEach(b=>n.TabsHeaderItemAPI.Initialize(b)),d.forEach(b=>n.TabsContentItemAPI.Initialize(b)),a(()=>{var b,T;e.forEach(h=>{var p,P;return(P=(p=n.TabsHeaderItemAPI).Dispose)==null?void 0:P.call(p,h)}),d.forEach(h=>{var p,P;return(P=(p=n.TabsContentItemAPI).Dispose)==null?void 0:P.call(p,h)}),(T=(b=n.TabsAPI).Dispose)==null||T.call(b,r)})})}const _={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default Tabs: horizontal headers above the content, first tab active (`StartingTab` = 0), content height adjusting to the active pane (`Height` = auto)."}}},render:()=>re(oe)},H={tags:["docs-example"],name:"Starting tab",parameters:{layout:"padded",docs:{description:{story:"`StartingTab` = 1 builds the Tabs with the second header (Specifications) selected. The index is zero-based and is fixed at build time — use `SetActiveTab` to switch later."}}},render:()=>re(oe,{startingTab:1})},le="color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;";function be(i,o,r,e){const d=e.labels.map((l,s)=>{const a=e.hoverTab===s?' data-pseudo="tabs-hover"':"";return`<div id="${o[s]}" data-block="osui"><button name="${o[s]}" class="osui-tabs__header-item" data-tab="${s}" role="tab" type="button"${a}>${l}</button></div>`}).join(""),t=e.bodies.map((l,s)=>`<div id="${r[s]}" data-block="osui"><article name="${r[s]}" class="osui-tabs__content-item" data-tab="${s}"><div style="padding:16px;">${l}</div></article></div>`).join(""),c=e.width?` style="width:${e.width};"`:"";return`
        <section ${w(i)} class="osui-tabs"${c}>
            <header class="osui-tabs__header">
                <div class="display-contents placeholder-empty">${d}</div>
                <div class="osui-tabs__header__indicator"></div>
            </header>
            <section class="osui-tabs__content">
                <div class="display-contents placeholder-empty">${t}</div>
            </section>
        </section>`}function pe(i,o,r,e,d){const t=E();t.TabsAPI.Create(i,u({StartingTab:e.startingTab??0,JustifyHeaders:e.justifyHeaders??!1,TabsOrientation:e.orientation??"horizontal",TabsVerticalPosition:e.verticalPosition??"left",Height:"auto"})),o.forEach(c=>t.TabsHeaderItemAPI.Create(c,u())),r.forEach(c=>t.TabsContentItemAPI.Create(c,u())),o.forEach(c=>t.TabsHeaderItemAPI.Initialize(c)),r.forEach(c=>t.TabsContentItemAPI.Initialize(c)),t.TabsAPI.Initialize(i),t.TabsAPI.ChangeProperty(i,"JustifyHeaders",e.justifyHeaders??!1),t.TabsAPI.ChangeProperty(i,"TabsVerticalPosition",e.verticalPosition??"left"),t.TabsHeaderItemAPI.UpdateOnRender(o[e.startingTab??0]),e.disabledTab!==void 0&&e.disabledTab>=0&&e.disabledTab<o.length&&t.TabsHeaderItemAPI.DisableTabItem(o[e.disabledTab]),d(()=>{var c,l;o.forEach(s=>{var a,n;return(n=(a=t.TabsHeaderItemAPI).Dispose)==null?void 0:n.call(a,s)}),r.forEach(s=>{var a,n;return(n=(a=t.TabsContentItemAPI).Dispose)==null?void 0:n.call(a,s)}),(l=(c=t.TabsAPI).Dispose)==null||l.call(c,i)})}function $(i){const o=i.map(e=>({...e,tabsId:m("tabs"),headerIds:e.cell.labels.map(()=>m("tabs-header")),contentIds:e.cell.labels.map(()=>m("tabs-content"))})),r=document.createElement("div");r.style.cssText="align-items:flex-start;display:flex;flex-direction:column;gap:32px;";for(const e of o){const d=document.createElement("div"),t=document.createElement("div");t.textContent=e.label,t.style.cssText=le,d.append(t),d.insertAdjacentHTML("beforeend",be(e.tabsId,e.headerIds,e.contentIds,e.cell)),r.append(d)}return x(r.outerHTML,(e,d)=>{for(const t of o)pe(t.tabsId,t.headerIds,t.contentIds,t.cell,d)})}const I={labels:["Overview","Details","Activity"],bodies:["Overview pane.","Details pane.","Activity pane."],width:"520px"},v={tags:["docs-example"],name:"Orientation",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"`TabsOrientation` = Horizontal places the headers above the content; Vertical stacks them beside it, on the side chosen by `TabsVerticalPosition`."}}},render:()=>$([{label:"Horizontal",cell:{...I,orientation:"horizontal"}},{label:"Vertical",cell:{...I,orientation:"vertical",verticalPosition:"left"}}])},f={tags:["docs-example"],name:"Justify headers",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"`OptionalConfigs.JustifyHeaders` = True distributes the header items evenly across the available width instead of packing them to the start."}}},render:()=>$([{label:"Off",cell:{...I,justifyHeaders:!1}},{label:"Justified",cell:{...I,justifyHeaders:!0}}])},g={parameters:{controls:{disable:!0}},render:()=>$([{label:"Left",cell:{...I,orientation:"vertical",verticalPosition:"left"}},{label:"Right",cell:{...I,orientation:"vertical",verticalPosition:"right"}}])},y={parameters:{controls:{disable:!0},pseudo:{hover:['[data-pseudo="tabs-hover"]']}},render:()=>{const i=document.createElement("style");i.textContent=`
            .osui-tabs [data-pseudo="tabs-hover"] {
                background-color: var(--osui-tabs-header-item-hover-background);
                color: var(--osui-tabs-header-item-color-hover);
            }`;const o=$([{label:"Header states",cell:{labels:["Default","Hover","Active","Disabled"],bodies:["Resting tab.","Hovered tab.","Selected tab.","Disabled tab."],startingTab:2,hoverTab:1,disabledTab:3,width:"520px"}}]);return o.prepend(i),o}},he=["Playground","BasicUsage","StartingTab","Orientation","JustifyHeaders","VerticalPosition","States"];var D,C,z;A.parameters={...A.parameters,docs:{...(D=A.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: args => {
    const tabsId = uid('tabs');
    const headerIds = TABS.map(() => uid('tabs-header'));
    const contentIds = TABS.map(() => uid('tabs-content'));

    // Real OUI structure: each header/content item is its own pattern wrapped in a
    // [data-block] div; the items sit in a \`.display-contents\` placeholder so the
    // buttons participate directly in the header's flex row (a plain block wrapper
    // breaks the layout). Header items are <button>, content items are <article>.
    const headers = TABS.map((t, i) => \`<div id="\${headerIds[i]}" data-block="osui"><button name="\${headerIds[i]}" class="osui-tabs__header-item" data-tab="\${i}" role="tab" type="button">\${t[0]}</button></div>\`).join('');
    const contents = TABS.map((t, i) => \`<div id="\${contentIds[i]}" data-block="osui"><article name="\${contentIds[i]}" class="osui-tabs__content-item" data-tab="\${i}"><div style="padding:16px;">\${t[1]}</div></article></div>\`).join('');
    const template = \`
            <section \${osuiRoot(tabsId)} class="osui-tabs">
                <header class="osui-tabs__header">
                    <div class="display-contents placeholder-empty">\${headers}</div>
                    <div class="osui-tabs__header__indicator"></div>
                </header>
                <section class="osui-tabs__content">
                    <div class="display-contents placeholder-empty">\${contents}</div>
                </section>
            </section>\`;
    return renderPattern(template, (_root, register) => {
      const P = Patterns();
      P.TabsAPI.Create(tabsId, cfg({
        StartingTab: args.startingTab,
        JustifyHeaders: args.justifyHeaders,
        TabsOrientation: args.orientation,
        TabsVerticalPosition: args.verticalPosition,
        Height: 'auto'
      }));
      headerIds.forEach(id => P.TabsHeaderItemAPI.Create(id, cfg()));
      contentIds.forEach(id => P.TabsContentItemAPI.Create(id, cfg()));
      P.TabsAPI.Initialize(tabsId);
      headerIds.forEach(id => P.TabsHeaderItemAPI.Initialize(id));
      contentIds.forEach(id => P.TabsContentItemAPI.Initialize(id));

      // Disabled header item — \`DisableTabItem\` sets the \`disabled\` attribute the
      // pattern styles against, and drops the item out of keyboard navigation.
      // Must run after Initialize so the child is already registered on the parent.
      if (args.disabledTab >= 0 && args.disabledTab < headerIds.length) {
        P.TabsHeaderItemAPI.DisableTabItem(headerIds[args.disabledTab]);
      }
      register(() => {
        headerIds.forEach(id => P.TabsHeaderItemAPI.Dispose?.(id));
        contentIds.forEach(id => P.TabsContentItemAPI.Dispose?.(id));
        P.TabsAPI.Dispose?.(tabsId);
      });
    });
  }
}`,...(z=(C=A.parameters)==null?void 0:C.docs)==null?void 0:z.source}}};var O,k,j;_.parameters={..._.parameters,docs:{...(O=_.parameters)==null?void 0:O.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default Tabs: horizontal headers above the content, first tab active (\`StartingTab\` = 0), content height adjusting to the active pane (\`Height\` = auto).'
      }
    }
  },
  render: () => renderTabsDoc(PRODUCT_TABS)
}`,...(j=(k=_.parameters)==null?void 0:k.docs)==null?void 0:j.source}}};var B,V,J;H.parameters={...H.parameters,docs:{...(B=H.parameters)==null?void 0:B.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Starting tab',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '\`StartingTab\` = 1 builds the Tabs with the second header (Specifications) selected. The index is zero-based and is fixed at build time — use \`SetActiveTab\` to switch later.'
      }
    }
  },
  render: () => renderTabsDoc(PRODUCT_TABS, {
    startingTab: 1
  })
}`,...(J=(V=H.parameters)==null?void 0:V.docs)==null?void 0:J.source}}};var L,M,R,U,G;v.parameters={...v.parameters,docs:{...(L=v.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Orientation',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '\`TabsOrientation\` = Horizontal places the headers above the content; Vertical stacks them beside it, on the side chosen by \`TabsVerticalPosition\`.'
      }
    }
  },
  render: () => renderGallery([{
    label: 'Horizontal',
    cell: {
      ...SAMPLE,
      orientation: 'horizontal'
    }
  }, {
    label: 'Vertical',
    cell: {
      ...SAMPLE,
      orientation: 'vertical',
      verticalPosition: 'left'
    }
  }])
}`,...(R=(M=v.parameters)==null?void 0:M.docs)==null?void 0:R.source},description:{story:"Headers above the content, then beside it.",...(G=(U=v.parameters)==null?void 0:U.docs)==null?void 0:G.description}}};var F,N,W,Z,q;f.parameters={...f.parameters,docs:{...(F=f.parameters)==null?void 0:F.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Justify headers',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '\`OptionalConfigs.JustifyHeaders\` = True distributes the header items evenly across the available width instead of packing them to the start.'
      }
    }
  },
  render: () => renderGallery([{
    label: 'Off',
    cell: {
      ...SAMPLE,
      justifyHeaders: false
    }
  }, {
    label: 'Justified',
    cell: {
      ...SAMPLE,
      justifyHeaders: true
    }
  }])
}`,...(W=(N=f.parameters)==null?void 0:N.docs)==null?void 0:W.source},description:{story:"Headers packed to the start, then stretched to fill the row.",...(q=(Z=f.parameters)==null?void 0:Z.docs)==null?void 0:q.description}}};var K,Q,X,Y,ee;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderGallery([{
    label: 'Left',
    cell: {
      ...SAMPLE,
      orientation: 'vertical',
      verticalPosition: 'left'
    }
  }, {
    label: 'Right',
    cell: {
      ...SAMPLE,
      orientation: 'vertical',
      verticalPosition: 'right'
    }
  }])
}`,...(X=(Q=g.parameters)==null?void 0:Q.docs)==null?void 0:X.source},description:{story:"Vertical headers on the left of the content, then on the right.",...(ee=(Y=g.parameters)==null?void 0:Y.docs)==null?void 0:ee.description}}};var te,ae,se,ne,ie;y.parameters={...y.parameters,docs:{...(te=y.parameters)==null?void 0:te.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    pseudo: {
      hover: ['[data-pseudo="tabs-hover"]']
    }
  },
  render: () => {
    const style = document.createElement('style');
    style.textContent = \`
            .osui-tabs [data-pseudo="tabs-hover"] {
                background-color: var(--osui-tabs-header-item-hover-background);
                color: var(--osui-tabs-header-item-color-hover);
            }\`;
    const gallery = renderGallery([{
      label: 'Header states',
      cell: {
        labels: ['Default', 'Hover', 'Active', 'Disabled'],
        bodies: ['Resting tab.', 'Hovered tab.', 'Selected tab.', 'Disabled tab.'],
        startingTab: 2,
        hoverTab: 1,
        disabledTab: 3,
        width: '520px'
      }
    }]);
    gallery.prepend(style);
    return gallery;
  }
}`,...(se=(ae=y.parameters)==null?void 0:ae.docs)==null?void 0:se.source},description:{story:`Resting, hovered, selected, and disabled header items on one tab list.\r
Hover is forced: a static gallery cannot hold a pointer.`,...(ie=(ne=y.parameters)==null?void 0:ne.docs)==null?void 0:ie.description}}};const ue=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:_,JustifyHeaders:f,Orientation:v,Playground:A,StartingTab:H,States:y,VerticalPosition:g,__namedExportsOrder:he,default:ce},Symbol.toStringTag,{value:"Module"}));export{_ as B,f as J,v as O,H as S,ue as T};
