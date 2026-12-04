import{b as t}from"./iframe-C-L5kejL.js";import{e as N,c as E}from"./lowcode-DSD-55wB.js";import{l as L}from"./showcase-CMObrgjk.js";const U={title:"Patterns/Content/Chat Message",parameters:{docs:{description:{component:"Chat Message family. Controls mirror the low-code input parameters of the\r\n`ChatMessage` block (extracted from the library OML), wired into the shipped markup.\r\n\nClass mappings from src/scss/04-patterns/02-content/_chat-message.scss and\r\nsrc/scss/01-foundations/_icon-library-odc.scss:\r\n  DisplayOnRight → `.chat.right` (omit class for left/received layout)\r\n  MessageStatus:\r\n    Sent     → `.chat-message-status > .chat-message-status_icon` (shows sent icon via --osui-icon-sent)\r\n    Received → `.chat-message-status > .chat-message-status_icon-time` (shows time icon)\r\n    Read     → `.chat-message-status > .chat-message-status_icon.is-read` (sent icon in green)\r\n    Hidden   → `.chat-message-status.hidden` (display:none)\r\n    (none)   → plain timestamp text node"}}}},Y=["none","Sent","Received","Read","Hidden"];function j(e,n){switch(n){case"Sent":return'<div class="chat-message-status"><span class="chat-message-status_icon"></span></div>';case"Received":return'<div class="chat-message-status"><span class="chat-message-status_icon-time"></span></div>';case"Read":return'<div class="chat-message-status"><span class="chat-message-status_icon is-read"></span></div>';case"Hidden":return'<div class="chat-message-status hidden"></div>';default:return`<div class="chat-message-status">${e}</div>`}}function p(e,n,c,m,B,G=""){return`<div style="display:flex;justify-content:center;width:100%;"><div style="max-width:460px;width:100%;">
        <div class="${E("chat",e?"right":"left","OSInline",G)}" style="margin-bottom:12px;">
            <div class="chat-photo OSInline">
                <div class="avatar border-radius-rounded ${e?"background-indigo":"background-primary"}" role="img" aria-label="user initials, ${c}">
                    <span class="OSFillParent">${c}</span>
                </div>
            </div>
            <div class="chat-message-wrapper OSInline">
                <div class="chat-message padding OSInline" role="button" tabindex="0"><span>${n}</span></div>
                ${j(m,B)}
            </div>
        </div>
    </div></div>`}function l({displayOnRight:e,time:n,messageStatus:c,extendedClass:m}){return`
        <div style="max-width:460px;">
            <div class="${E("chat",e?"right":"left","OSInline",m)}" style="margin-bottom:12px;">
                <div class="chat-photo OSInline">
                    <div class="avatar border-radius-rounded ${e?"background-indigo":"background-primary"}" role="img" aria-label="user initials, ${e?"HS":"SR"}">
                        <span class="OSFillParent">${e?"HS":"SR"}</span>
                    </div>
                </div>
                <div class="chat-message-wrapper OSInline">
                    <div class="chat-message padding OSInline" role="button" tabindex="0">
                        <span>${e?"Yes — see you then 👍":"Hi! Are we still on for the review at 3pm?"}</span>
                    </div>
                    ${j(n,c)}
                </div>
            </div>
        </div>`}const u={displayOnRight:!1,time:"10:24",messageStatus:"none",extendedClass:""},r={args:{...u},argTypes:{displayOnRight:{name:"DisplayOnRight",control:"boolean",description:"When true, the message bubble aligns to the right (sent); when false, to the left (received)."},time:{name:"Time",control:"text",description:"Time of the message shown in the status area when MessageStatus is none."},messageStatus:{name:"MessageStatus",control:"select",options:Y,description:"Visual status indicator rendered below the bubble. Sent → sent icon; Received → time icon; Read → sent icon (green, .is-read); Hidden → status area hidden; none → plain Time text."},extendedClass:N},render:e=>t(l(e))},i={tags:["docs-example"],name:"Received",parameters:{layout:"padded"},render:()=>t(p(!1,"Hi! Are we still on for the review at 3pm?","SR","10:24","none"))},o={tags:["docs-example"],name:"Sent",parameters:{layout:"padded"},render:()=>t(p(!0,"Yes — see you then 👍","HS","10:24","Sent"))},d={tags:["docs-example"],name:"Read status",parameters:{layout:"padded"},render:()=>t(p(!0,"Yes — see you then 👍","HS","10:24","Read"))},s={parameters:{controls:{disable:!0}},render:()=>t(L([{label:"left (received)",html:l({...u,displayOnRight:!1})},{label:"right (sent)",html:l({...u,displayOnRight:!0})}]).outerHTML)},a={parameters:{controls:{disable:!0}},render:()=>t(L(Y.map(e=>({label:e,html:l({...u,messageStatus:e})}))).outerHTML)},F=["Playground","Received","Sent","ReadStatus","Direction","Statuses"];var g,h,S;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  },
  argTypes: {
    displayOnRight: {
      name: 'DisplayOnRight',
      control: 'boolean',
      description: 'When true, the message bubble aligns to the right (sent); when false, to the left (received).'
    },
    time: {
      name: 'Time',
      control: 'text',
      description: 'Time of the message shown in the status area when MessageStatus is none.'
    },
    messageStatus: {
      name: 'MessageStatus',
      control: 'select',
      options: MESSAGE_STATUS_OPTIONS,
      description: 'Visual status indicator rendered below the bubble. ' + 'Sent → sent icon; Received → time icon; Read → sent icon (green, .is-read); Hidden → status area hidden; none → plain Time text.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(chatMessageMarkup(args))
}`,...(S=(h=r.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var v,b,y;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Received',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(chatMessageMarkupDoc(false, 'Hi! Are we still on for the review at 3pm?', 'SR', '10:24', 'none'))
}`,...(y=(b=i.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var f,M,R;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Sent',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(chatMessageMarkupDoc(true, 'Yes — see you then 👍', 'HS', '10:24', 'Sent'))
}`,...(R=(M=o.parameters)==null?void 0:M.docs)==null?void 0:R.source}}};var x,w,O;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Read status',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(chatMessageMarkupDoc(true, 'Yes — see you then 👍', 'HS', '10:24', 'Read'))
}`,...(O=(w=d.parameters)==null?void 0:w.docs)==null?void 0:O.source}}};var T,_,H,D,k;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'left (received)',
    html: chatMessageMarkup({
      ...baseArgs,
      displayOnRight: false
    })
  }, {
    label: 'right (sent)',
    html: chatMessageMarkup({
      ...baseArgs,
      displayOnRight: true
    })
  }]).outerHTML)
}`,...(H=(_=s.parameters)==null?void 0:_.docs)==null?void 0:H.source},description:{story:"Received (left) next to sent (right) alignment.",...(k=(D=s.parameters)==null?void 0:D.docs)==null?void 0:k.description}}};var A,C,$,I,P;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(MESSAGE_STATUS_OPTIONS.map(messageStatus => ({
    label: messageStatus,
    html: chatMessageMarkup({
      ...baseArgs,
      messageStatus
    })
  }))).outerHTML)
}`,...($=(C=a.parameters)==null?void 0:C.docs)==null?void 0:$.source},description:{story:"Every MessageStatus value, from the plain timestamp to the hidden status area.",...(P=(I=a.parameters)==null?void 0:I.docs)==null?void 0:P.description}}};const q=Object.freeze(Object.defineProperty({__proto__:null,Direction:s,Playground:r,ReadStatus:d,Received:i,Sent:o,Statuses:a,__namedExportsOrder:F,default:U},Symbol.toStringTag,{value:"Module"}));export{q as C,i as R,o as S,d as a};
