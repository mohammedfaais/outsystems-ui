import{u as M,o as K,r as U,P as G,c as J}from"./iframe-C-L5kejL.js";const Q={title:"Patterns/Navigation/Sidebar",argTypes:{direction:{control:"inline-radio",options:["left","right"],name:"Direction",description:"Side of the screen the sidebar opens from."},width:{control:"text",name:"Width",description:"Width of the sidebar (CSS length); 500px by default."},hasOverlay:{control:"boolean",name:"HasOverlay",description:"Dims the page behind the sidebar with an overlay while it is open (and closes on click outside)."},startsOpen:{control:"boolean",name:"StartsOpen",description:"Renders the sidebar open when it is built."}},args:{direction:"left",width:"320px",hasOverlay:!0,startsOpen:!1}},s={render:t=>{const e=M("sidebar"),b=`
            <div style="min-height: 360px;">
                <button class="btn btn-primary" data-open type="button" style="cursor:pointer;">Open sidebar</button>
                <p style="margin-top: 12px; color: var(--color-text-subtle);">
                    The sidebar is <code>position: fixed</code>; it slides in over the preview from the ${t.direction}.
                </p>

                <aside ${K(e)} class="osui-sidebar" role="complementary" aria-haspopup="true" tabindex="-1" aria-hidden="true">
                    <div class="osui-sidebar__header" style="padding: 16px;">
                        <strong>Navigation</strong>
                        <button class="btn" data-close type="button" style="float:right;cursor:pointer;">✕</button>
                    </div>
                    <div class="osui-sidebar__content" style="padding: 16px;">
                        <ul style="list-style:none;padding:0;margin:0;line-height:2;">
                            <li><a href="#dashboard">Dashboard</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#settings">Settings</a></li>
                        </ul>
                    </div>
                </aside>
            </div>`;return U(b,(o,y)=>{var d,l;const r=G();r.SidebarAPI.Create(e,J({Direction:t.direction,Width:t.width,HasOverlay:t.hasOverlay,StartsOpen:t.startsOpen})),r.SidebarAPI.Initialize(e),(d=o.querySelector("[data-open]"))==null||d.addEventListener("click",()=>r.SidebarAPI.Open(e)),(l=o.querySelector("[data-close]"))==null||l.addEventListener("click",()=>r.SidebarAPI.Close(e)),y(()=>{var c,p;return(p=(c=r.SidebarAPI).Dispose)==null?void 0:p.call(c,e)})})}},X=`
    <dl style="display:grid;grid-template-columns:auto 1fr;gap:8px 16px;margin:0;">
        <dt>Status</dt><dd style="margin:0;">Shipped</dd>
        <dt>Carrier</dt><dd style="margin:0;">DHL Express · tracking 4821 0093 17</dd>
        <dt>Items</dt><dd style="margin:0;">2 × Trail running shoes, 1 × Hydration vest</dd>
        <dt>Total</dt><dd style="margin:0;">€ 214,90</dd>
    </dl>`,Y=`
    <fieldset style="border:0;padding:0;margin:0 0 16px;">
        <legend style="font-weight:600;margin-bottom:8px;">Category</legend>
        <label style="display:block;"><input type="checkbox" checked /> Footwear</label>
        <label style="display:block;"><input type="checkbox" /> Apparel</label>
        <label style="display:block;"><input type="checkbox" /> Accessories</label>
    </fieldset>
    <fieldset style="border:0;padding:0;margin:0 0 16px;">
        <legend style="font-weight:600;margin-bottom:8px;">Availability</legend>
        <label style="display:block;"><input type="radio" name="stock" checked /> In stock</label>
        <label style="display:block;"><input type="radio" name="stock" /> Include back-orders</label>
    </fieldset>
    <button class="btn btn-primary" type="button">Apply filters</button>`,Z=`
    <ul style="list-style:none;padding:0;margin:0;line-height:2.25;">
        <li><a href="#dashboard">Dashboard</a></li>
        <li><a href="#orders">Orders</a></li>
        <li><a href="#customers">Customers</a></li>
        <li><a href="#reports">Reports</a></li>
        <li><a href="#settings">Settings</a></li>
    </ul>`;function m(t){const e=M("sidebar"),b=`
        <div style="min-height: 480px;">
            <button class="btn btn-primary" data-open type="button">${t.trigger}</button>
            <aside ${K(e)} class="osui-sidebar" role="complementary" aria-haspopup="true" tabindex="-1" aria-hidden="true">
                <div class="osui-sidebar__header" style="display:flex;align-items:center;justify-content:space-between;">
                    <strong>${t.heading}</strong>
                    <button class="btn" data-close type="button" aria-label="Close sidebar">✕</button>
                </div>
                <div class="osui-sidebar__content">${t.content}</div>
            </aside>
        </div>`;return U(b,(o,y)=>{var d,l;const r=G();r.SidebarAPI.Create(e,J({Direction:t.direction,Width:t.width,HasOverlay:t.hasOverlay,StartsOpen:!1})),r.SidebarAPI.Initialize(e),(d=o.querySelector("[data-open]"))==null||d.addEventListener("click",()=>r.SidebarAPI.Open(e)),(l=o.querySelector("[data-close]"))==null||l.addEventListener("click",()=>r.SidebarAPI.Close(e)),y(()=>{var c,p;return(p=(c=r.SidebarAPI).Dispose)==null?void 0:p.call(c,e)})})}const h={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default Sidebar: closed until `SidebarAPI.Open` runs, sliding in from the right (`Direction` = Right) without a backdrop. Close it with the header button or Esc."}}},render:()=>m({direction:"right",hasOverlay:!1,width:"360px",trigger:"View order #10482",heading:"Order #10482",content:X})},g={tags:["docs-example"],name:"With overlay",parameters:{layout:"padded",docs:{description:{story:"`HasOverlay` = True dims the page behind the panel; clicking the backdrop closes the Sidebar."}}},render:()=>m({direction:"right",hasOverlay:!0,width:"360px",trigger:"Filter products",heading:"Filters",content:Y})},u={tags:["docs-example"],name:"Direction left",parameters:{layout:"padded",docs:{description:{story:"`Direction` = Left anchors the panel to the start edge of the screen — the usual choice for a navigation drawer."}}},render:()=>m({direction:"left",hasOverlay:!0,width:"280px",trigger:"Open navigation",heading:"Navigation",content:Z})},a={...s,tags:[],args:{direction:"right",startsOpen:!0},parameters:{controls:{disable:!0},chromatic:{delay:500}}},i={...a,args:{direction:"left",startsOpen:!0}},n={...a,args:{direction:"left",startsOpen:!0,hasOverlay:!1}},ee=["Playground","BasicUsage","WithOverlay","DirectionLeft","OpenRight","OpenLeft","OpenNoOverlay"];var f,v,O;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => {
    const id = uid('sidebar');
    const template = \`
            <div style="min-height: 360px;">
                <button class="btn btn-primary" data-open type="button" style="cursor:pointer;">Open sidebar</button>
                <p style="margin-top: 12px; color: var(--color-text-subtle);">
                    The sidebar is <code>position: fixed</code>; it slides in over the preview from the \${args.direction}.
                </p>

                <aside \${osuiRoot(id)} class="osui-sidebar" role="complementary" aria-haspopup="true" tabindex="-1" aria-hidden="true">
                    <div class="osui-sidebar__header" style="padding: 16px;">
                        <strong>Navigation</strong>
                        <button class="btn" data-close type="button" style="float:right;cursor:pointer;">✕</button>
                    </div>
                    <div class="osui-sidebar__content" style="padding: 16px;">
                        <ul style="list-style:none;padding:0;margin:0;line-height:2;">
                            <li><a href="#dashboard">Dashboard</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#settings">Settings</a></li>
                        </ul>
                    </div>
                </aside>
            </div>\`;
    return renderPattern(template, (root, register) => {
      const P = Patterns();
      P.SidebarAPI.Create(id, cfg({
        Direction: args.direction,
        Width: args.width,
        HasOverlay: args.hasOverlay,
        StartsOpen: args.startsOpen
      }));
      P.SidebarAPI.Initialize(id);
      root.querySelector('[data-open]')?.addEventListener('click', () => P.SidebarAPI.Open(id));
      root.querySelector('[data-close]')?.addEventListener('click', () => P.SidebarAPI.Close(id));
      register(() => P.SidebarAPI.Dispose?.(id));
    });
  }
}`,...(O=(v=s.parameters)==null?void 0:v.docs)==null?void 0:O.source}}};var S,x,P;h.parameters={...h.parameters,docs:{...(S=h.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default Sidebar: closed until \`SidebarAPI.Open\` runs, sliding in from the right (\`Direction\` = Right) without a backdrop. Close it with the header button or Esc.'
      }
    }
  },
  render: () => renderSidebarDoc({
    direction: 'right',
    hasOverlay: false,
    width: '360px',
    trigger: 'View order #10482',
    heading: 'Order #10482',
    content: ORDER_DETAILS
  })
}`,...(P=(x=h.parameters)==null?void 0:x.docs)==null?void 0:P.source}}};var D,w,k;g.parameters={...g.parameters,docs:{...(D=g.parameters)==null?void 0:D.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'With overlay',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '\`HasOverlay\` = True dims the page behind the panel; clicking the backdrop closes the Sidebar.'
      }
    }
  },
  render: () => renderSidebarDoc({
    direction: 'right',
    hasOverlay: true,
    width: '360px',
    trigger: 'Filter products',
    heading: 'Filters',
    content: FILTER_FORM
  })
}`,...(k=(w=g.parameters)==null?void 0:w.docs)==null?void 0:k.source}}};var I,A,_;u.parameters={...u.parameters,docs:{...(I=u.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Direction left',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '\`Direction\` = Left anchors the panel to the start edge of the screen — the usual choice for a navigation drawer.'
      }
    }
  },
  render: () => renderSidebarDoc({
    direction: 'left',
    hasOverlay: true,
    width: '280px',
    trigger: 'Open navigation',
    heading: 'Navigation',
    content: NAV_LINKS
  })
}`,...(_=(A=u.parameters)==null?void 0:A.docs)==null?void 0:_.source}}};var L,R,E,C,T;a.parameters={...a.parameters,docs:{...(L=a.parameters)==null?void 0:L.docs,source:{originalSource:`{
  ...Playground,
  tags: [],
  args: {
    direction: 'right',
    startsOpen: true
  },
  parameters: {
    controls: {
      disable: true
    },
    // Slide-in transition; wait it out so the snapshot is not mid-animation.
    chromatic: {
      delay: 500
    }
  }
}`,...(E=(R=a.parameters)==null?void 0:R.docs)==null?void 0:E.source},description:{story:"Pinned open from the right (`StartsOpen` + `Direction: 'right'`) so the\r\nslid-in panel gets photographed. The aside is a fixed overlay covering the\r\npreview, so one open sidebar per story.",...(T=(C=a.parameters)==null?void 0:C.docs)==null?void 0:T.description}}};var N,W,F,H,$;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  ...OpenRight,
  args: {
    direction: 'left',
    startsOpen: true
  }
}`,...(F=(W=i.parameters)==null?void 0:W.docs)==null?void 0:F.source},description:{story:"Pinned open from the left (`StartsOpen` + `Direction: 'left'`).",...($=(H=i.parameters)==null?void 0:H.docs)==null?void 0:$.description}}};var j,q,B,z,V;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  ...OpenRight,
  args: {
    direction: 'left',
    startsOpen: true,
    hasOverlay: false
  }
}`,...(B=(q=n.parameters)==null?void 0:q.docs)==null?void 0:B.source},description:{story:"Pinned open without the backdrop (`HasOverlay: false`) — the page behind stays fully visible.",...(V=(z=n.parameters)==null?void 0:z.docs)==null?void 0:V.description}}};const re=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:h,DirectionLeft:u,OpenLeft:i,OpenNoOverlay:n,OpenRight:a,Playground:s,WithOverlay:g,__namedExportsOrder:ee,default:Q},Symbol.toStringTag,{value:"Module"}));export{h as B,u as D,re as S,g as W};
