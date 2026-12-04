import{b as c}from"./iframe-C-L5kejL.js";import{c as h}from"./lowcode-DSD-55wB.js";import{l as E}from"./showcase-CMObrgjk.js";const A={title:"Patterns/Adaptive/Master Detail",parameters:{docs:{description:{component:'Master Detail — controls mirror the low-code input parameters of the `MasterDetail`\r\nblock in the OutSystemsUI library OML.\r\n  LeftPercentage :: Integer :: 50  → applied as `--left-percentage` on the wrapper + inline width on `.split-left`\r\n  OpenedOnPhone  :: Boolean :: False → runtime/responsive: wraps layout in `.phone` and adds `.open` to `.split-right`\r\n  Height         :: Text    :: ""    → applied as `height` inline style on the wrapper when set\r\n\nNote: MasterDetail has NO ExtendedClass param.\r\nClass/style mappings come from src/scss/04-patterns/01-adaptive/_master-detail.scss.\r\nOn phone, `.split-right.open` slides the detail pane in (translateX(0)).\r\nOn desktop/tablet, `.split-screen-wrapper.is--full-height` / `.is--screen-size` drive\r\nheight via `--master-detail-height`; Height is a free-form CSS value wired here as\r\ninline `height`.'}}}},p=(e,t)=>`<div data-list-item class="list-item ${e?"list-item-selected":""}"><div class="list-item-content"><div class="list-item-content-center"><div class="list-item-content-title">${t}</div></div></div></div>`;function m({leftPercentage:e,openedOnPhone:t,height:s},a=t){const i=`${e}%`,n=h("split-right",t&&"open"),B=[`--left-percentage:${i}`,"display:flex","border:1px solid var(--color-border-subtle)","border-radius:8px","overflow:hidden",s?`height:${s}`:"min-height:280px"].join(";"),g=`
        <div class="${h("split-screen-wrapper","is--full-height")}" style="${B}">
            <div class="split-left OSInline" style="flex:0 0 ${i};border-right:1px solid var(--color-border-subtle);">
                <div class="list list-group">${p(!0,"Inbox")}${p(!1,"Drafts")}${p(!1,"Sent")}</div>
            </div>
            <div class="${n}" style="flex:1;">
                <div class="split-right-content" style="padding:24px;"><h2 style="margin:0;">Inbox</h2><p>Select an item from the list.</p></div>
            </div>
        </div>`;return a?`<div class="phone" style="position:relative;transform:translateZ(0);overflow:hidden;--header-size:0px;">${g}</div>`:g}const l={args:{leftPercentage:40,openedOnPhone:!1,height:""},argTypes:{leftPercentage:{name:"LeftPercentage",control:{type:"number",min:10,max:90,step:5},description:"LeftContent width as a percentage of the total width."},openedOnPhone:{name:"OpenedOnPhone",control:"boolean",description:"Whether the detail pane is opened on phone. Runtime/responsive: wraps the pattern in a `.phone` context and applies `.open` to `.split-right`, which slides the pane in via CSS transition."},height:{name:"Height",control:"text",description:'Height of the pattern (any valid CSS value, e.g. "400px", "60vh"). Applied as an inline height style.'}},render:e=>c(m(e))},H=[{name:"Carlton Turner",role:"Data analyst",team:"Analytics",email:"carlton.turner@example.com"},{name:"Diana Rossi",role:"Software engineer",team:"Payments",email:"diana.rossi@example.com"},{name:"Evelyn Chen",role:"Project manager",team:"Product",email:"evelyn.chen@example.com"},{name:"Hugo Almeida",role:"UX designer",team:"Design",email:"hugo.almeida@example.com"}];function R(e,t){const s=`${e}%`,a=H.map((i,n)=>`<div data-list-item data-index="${n}" class="list-item${n===t?" list-item-selected":""}" tabindex="0" role="button" aria-pressed="${n===t}">
                <div class="list-item-content">
                    <div class="list-item-content-center">
                        <div class="list-item-content-title">${i.name}</div>
                        <div class="list-item-content-text">${i.role}</div>
                    </div>
                </div>
            </div>`).join("");return`
        <div class="${h("split-screen-wrapper","is--full-height")}" style="--left-percentage:${s};display:flex;height:320px;border:1px solid var(--color-neutral-4, #eee);border-radius:8px;overflow:hidden;">
            <div class="split-left OSInline" style="flex:0 0 ${s};">
                <div class="list list-group">${a}</div>
            </div>
            <div class="split-right" style="flex:1;">
                <div class="split-right-content" data-detail></div>
            </div>
        </div>`}function u(e){const t=H[e];return`
        <h3 style="margin:0 0 4px;">${t.name}</h3>
        <p style="margin:0 0 16px;color:var(--color-neutral-7, #667);">${t.role} · ${t.team}</p>
        <dl style="display:grid;grid-template-columns:auto 1fr;gap:4px 16px;margin:0;font-size:14px;">
            <dt style="font-weight:600;">Email</dt><dd style="margin:0;">${t.email}</dd>
            <dt style="font-weight:600;">Team</dt><dd style="margin:0;">${t.team}</dd>
            <dt style="font-weight:600;">Status</dt><dd style="margin:0;">Active</dd>
        </dl>`}const d={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>LeftPercentage</code> 50 and <code>OpenedOnPhone</code> False. A List in LeftContent drives what RightContent shows; on desktop and tablet both panes stay side by side."}}},render:()=>{const e=c(R(50,0)),t=e.querySelector("[data-detail]");t.innerHTML=u(0);const s=a=>{e.querySelectorAll("[data-list-item]").forEach((i,n)=>{i.classList.toggle("list-item-selected",n===a),i.setAttribute("aria-pressed",String(n===a))}),t.innerHTML=u(a)};return e.querySelectorAll("[data-list-item]").forEach(a=>{const i=Number(a.dataset.index);a.addEventListener("click",()=>s(i)),a.addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),s(i))})}),e}},r={tags:["docs-example"],name:"Left percentage",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>LeftPercentage</code> at 30, 50 and 70. The value becomes the <code>--left-percentage</code> variable: LeftContent takes that share of the width and RightContent the remainder."}}},render:()=>c(E([30,50,70].map(e=>({label:`${e}%`,html:`<div style="width:480px;">${m({leftPercentage:e,openedOnPhone:!1,height:"220px"})}</div>`}))).outerHTML)},o={tags:["docs-example"],name:"Opened on phone",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"On phones the panes stack: the list fills the screen and RightContent slides in over it when <code>OpenedOnPhone</code> is True. Bind it to a Boolean variable set in the list item OnClick, and reset it on the <code>DetailClose</code> event."}}},render:()=>c(E([!1,!0].map(e=>({label:e?"OpenedOnPhone = True":"OpenedOnPhone = False",html:`<div style="width:280px;">${m({leftPercentage:100,openedOnPhone:e,height:"280px"},!0)}</div>`})),{direction:"row",wrap:!0}).outerHTML)},_=["Playground","BasicUsage","SplitRatios","PhoneOpen"];var v,f,y;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    leftPercentage: 40,
    openedOnPhone: false,
    height: ''
  },
  argTypes: {
    leftPercentage: {
      name: 'LeftPercentage',
      control: {
        type: 'number',
        min: 10,
        max: 90,
        step: 5
      },
      description: 'LeftContent width as a percentage of the total width.'
    },
    openedOnPhone: {
      name: 'OpenedOnPhone',
      control: 'boolean',
      description: 'Whether the detail pane is opened on phone. Runtime/responsive: wraps the pattern in a \`.phone\` context and applies \`.open\` to \`.split-right\`, which slides the pane in via CSS transition.'
    },
    height: {
      name: 'Height',
      control: 'text',
      description: 'Height of the pattern (any valid CSS value, e.g. "400px", "60vh"). Applied as an inline height style.'
    }
  },
  render: args => renderStatic(masterDetailMarkup(args))
}`,...(y=(f=l.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var x,b,O;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>LeftPercentage</code> 50 and <code>OpenedOnPhone</code> False. A List in LeftContent drives what RightContent shows; on desktop and tablet both panes stay side by side.'
      }
    }
  },
  render: () => {
    const root = renderStatic(employeeMasterDetailMarkup(50, 0));
    const detail = root.querySelector<HTMLElement>('[data-detail]')!;
    detail.innerHTML = employeeDetail(0);
    const select = (index: number) => {
      root.querySelectorAll<HTMLElement>('[data-list-item]').forEach((item, i) => {
        item.classList.toggle('list-item-selected', i === index);
        item.setAttribute('aria-pressed', String(i === index));
      });
      detail.innerHTML = employeeDetail(index);
    };
    root.querySelectorAll<HTMLElement>('[data-list-item]').forEach(item => {
      const index = Number(item.dataset.index);
      item.addEventListener('click', () => select(index));
      item.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(index);
        }
      });
    });
    return root;
  }
}`,...(O=(b=d.parameters)==null?void 0:b.docs)==null?void 0:O.source}}};var P,w,S,L,$;r.parameters={...r.parameters,docs:{...(P=r.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Left percentage',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>LeftPercentage</code> at 30, 50 and 70. The value becomes the <code>--left-percentage</code> variable: LeftContent takes that share of the width and RightContent the remainder.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([30, 50, 70].map(leftPercentage => ({
    label: \`\${leftPercentage}%\`,
    html: \`<div style="width:480px;">\${masterDetailMarkup({
      leftPercentage,
      openedOnPhone: false,
      height: '220px'
    })}</div>\`
  }))).outerHTML)
}`,...(S=(w=r.parameters)==null?void 0:w.docs)==null?void 0:S.source},description:{story:"LeftPercentage at 30 / 50 / 70.",...($=(L=r.parameters)==null?void 0:L.docs)==null?void 0:$.description}}};var M,k,C,T,D;o.parameters={...o.parameters,docs:{...(M=o.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Opened on phone',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'On phones the panes stack: the list fills the screen and RightContent slides in over it when <code>OpenedOnPhone</code> is True. Bind it to a Boolean variable set in the list item OnClick, and reset it on the <code>DetailClose</code> event.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([false, true].map(openedOnPhone => ({
    label: openedOnPhone ? 'OpenedOnPhone = True' : 'OpenedOnPhone = False',
    html: \`<div style="width:280px;">\${masterDetailMarkup({
      leftPercentage: 100,
      openedOnPhone,
      height: '280px'
    }, true)}</div>\`
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(C=(k=o.parameters)==null?void 0:k.docs)==null?void 0:C.source},description:{story:"Phone context with the detail pane closed vs slid in (`.split-right.open`).",...(D=(T=o.parameters)==null?void 0:T.docs)==null?void 0:D.description}}};const F=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:d,PhoneOpen:o,Playground:l,SplitRatios:r,__namedExportsOrder:_,default:A},Symbol.toStringTag,{value:"Module"}));export{d as B,F as M,o as P,r as S};
