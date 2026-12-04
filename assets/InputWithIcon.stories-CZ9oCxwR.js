import{b as l}from"./iframe-C-L5kejL.js";import{e as R,c as h}from"./lowcode-DSD-55wB.js";const C={title:"Patterns/Interaction/Input With Icon",argTypes:{iconPosition:{name:"IconPosition",control:"inline-radio",options:["left","right"],description:"Side of the input where the icon is rendered. Low-code parameter: `AlignIconRight`."},icon:{name:"Icon",control:"text",description:"Phosphor icon class (e.g. ph-magnifying-glass)."},placeholder:{name:"Placeholder",control:"text",description:"Story-only: placeholder of the Input widget dropped in the Input placeholder."},extendedClass:R},args:{iconPosition:"left",icon:"ph-magnifying-glass",placeholder:"Search…",extendedClass:""}};function p({icon:t,alignRight:e=!1,placeholder:o="",value:a="",invalid:c=!1,extendedClass:u=""}){return`
        <div style="max-width: 320px;">
            <div class="${h("input-with-icon",e&&"input-with-icon-right",u)}">
                <div class="input-with-icon-content-icon" style="align-items: center; justify-content: center;">
                    <i class="icon ph ${t}"></i>
                </div>
                <div class="input-with-icon-input">
                    <input type="text" class="${h("form-control",c&&"not-valid")}" data-input placeholder="${o}"${a?` value="${a}"`:""} />
                </div>
            </div>
            ${c?'<span class="validation-message">Username must have at least 3 characters.</span>':""}
        </div>`}const i={render:({iconPosition:t,icon:e,placeholder:o,extendedClass:a})=>l(p({icon:e,alignRight:t==="right",placeholder:o,extendedClass:a}))},r={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"An Icon widget in the Icon placeholder and an Input widget in the Input placeholder. With AlignIconRight left at False the icon docks to the start edge and the input gains matching padding."}}},render:()=>l(p({icon:"ph-envelope",placeholder:"you@example.com"}))},s={tags:["docs-example"],name:"Icon on the right",parameters:{layout:"padded",docs:{description:{story:"Set AlignIconRight to True to dock the icon to the end edge — the usual choice for calendar, clear or visibility toggles."}}},render:()=>l(p({icon:"ph-calendar-blank",alignRight:!0,placeholder:"Delivery date"}))},d={tags:["docs-example"],name:"Error state",parameters:{layout:"padded",docs:{description:{story:"The error look belongs to the Input widget: when its Valid property is False the platform adds `not-valid` and renders the validation message below the pattern."}}},render:()=>l(p({icon:"ph-user",placeholder:"Username",value:"jo",invalid:!0}))},m=[{key:"default",heading:"Default / Desktop",cls:""},{key:"large",heading:"Large / Phone",cls:"input-large"},{key:"small",heading:"Small",cls:"input-small"}],z=["default","hover","focus","filled","disabled","error"];function W(t,e){const o=m.find(u=>u.key===t).cls,a=e==="error",c=e==="focus"||e==="filled"||e==="disabled"||a;return`
        <div class="osui-iwi-cell" data-demo-state="${e}">
            <label data-label>Label</label>
            <div class="input-with-icon">
                <div class="input-with-icon-content-icon">
                    <i class="icon ph ph-user"></i>
                </div>
                <div class="input-with-icon-input">
                    <input
                        type="text"
                        class="${h("form-control",o,a&&"not-valid")}"
                        data-input
                        ${c?'value="Filled text"':'placeholder="Placeholder"'}
                        ${e==="disabled"?"disabled":""}
                    />
                </div>
                <div class="input-with-icon-content-icon search-actions">
                    <i class="icon ph ph-x"></i>
                </div>
            </div>
            ${a?'<span class="validation-message">Error message</span>':'<div class="input-helper">Helper message</div>'}
        </div>`}const n={name:"Spec matrix (size × state)",parameters:{controls:{disable:!0}},render:()=>l(`
            <style>
                .osui-iwi-matrix {
                    display: grid;
                    gap: 32px 40px;
                    grid-template-columns: max-content repeat(3, minmax(220px, 1fr));
                    align-items: start;
                }
                .osui-iwi-matrix__col-head,
                .osui-iwi-matrix__row-head {
                    color: var(--color-text-subtle);
                    font-family: monospace;
                    font-size: 0.8125rem;
                }
                .osui-iwi-matrix__row-head { padding-top: 26px; }
                .osui-iwi-cell label[data-label] { display: block; }

                /* Simulated interaction states — mirror of the real rules in
                   _inputs-and-textareas.scss, driven by a data attribute so the
                   whole matrix can render at once. */
                .osui-iwi-cell[data-demo-state='hover'] .form-control[data-input] {
                    border-color: var(--osui-input-hover-border-color);
                }
                .osui-iwi-cell[data-demo-state='focus'] .form-control[data-input] {
                    border-color: var(--osui-input-focus-border-color);
                    box-shadow: 0 0 0 var(--token-border-size-050, 2px) var(--osui-input-focus-ring-color);
                    outline: none;
                }
            </style>
            <div class="osui-iwi-matrix">
                <div></div>
                ${m.map(t=>`<div class="osui-iwi-matrix__col-head">${t.heading}</div>`).join("")}
                ${z.map(t=>`
                        <div class="osui-iwi-matrix__row-head">${t[0].toUpperCase()}${t.slice(1)}</div>
                        ${m.map(e=>W(e.key,t)).join("")}`).join("")}
            </div>`)},U=["Playground","BasicUsage","IconRight","ErrorState","SpecMatrix"];var g,v,x;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: ({
    iconPosition,
    icon,
    placeholder,
    extendedClass
  }) => renderStatic(inputWithIcon({
    icon,
    alignRight: iconPosition === 'right',
    placeholder,
    extendedClass
  }))
}`,...(x=(v=i.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var f,y,w;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'An Icon widget in the Icon placeholder and an Input widget in the Input placeholder. With AlignIconRight left at False the icon docks to the start edge and the input gains matching padding.'
      }
    }
  },
  render: () => renderStatic(inputWithIcon({
    icon: 'ph-envelope',
    placeholder: 'you@example.com'
  }))
}`,...(w=(y=r.parameters)==null?void 0:y.docs)==null?void 0:w.source}}};var b,S,I;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Icon on the right',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set AlignIconRight to True to dock the icon to the end edge — the usual choice for calendar, clear or visibility toggles.'
      }
    }
  },
  render: () => renderStatic(inputWithIcon({
    icon: 'ph-calendar-blank',
    alignRight: true,
    placeholder: 'Delivery date'
  }))
}`,...(I=(S=s.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var _,$,k;d.parameters={...d.parameters,docs:{...(_=d.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Error state',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The error look belongs to the Input widget: when its Valid property is False the platform adds \`not-valid\` and renders the validation message below the pattern.'
      }
    }
  },
  render: () => renderStatic(inputWithIcon({
    icon: 'ph-user',
    placeholder: 'Username',
    value: 'jo',
    invalid: true
  }))
}`,...(k=($=d.parameters)==null?void 0:$.docs)==null?void 0:k.source}}};var E,P,A,T,j;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Spec matrix (size × state)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(\`
            <style>
                .osui-iwi-matrix {
                    display: grid;
                    gap: 32px 40px;
                    grid-template-columns: max-content repeat(3, minmax(220px, 1fr));
                    align-items: start;
                }
                .osui-iwi-matrix__col-head,
                .osui-iwi-matrix__row-head {
                    color: var(--color-text-subtle);
                    font-family: monospace;
                    font-size: 0.8125rem;
                }
                .osui-iwi-matrix__row-head { padding-top: 26px; }
                .osui-iwi-cell label[data-label] { display: block; }

                /* Simulated interaction states — mirror of the real rules in
                   _inputs-and-textareas.scss, driven by a data attribute so the
                   whole matrix can render at once. */
                .osui-iwi-cell[data-demo-state='hover'] .form-control[data-input] {
                    border-color: var(--osui-input-hover-border-color);
                }
                .osui-iwi-cell[data-demo-state='focus'] .form-control[data-input] {
                    border-color: var(--osui-input-focus-border-color);
                    box-shadow: 0 0 0 var(--token-border-size-050, 2px) var(--osui-input-focus-ring-color);
                    outline: none;
                }
            </style>
            <div class="osui-iwi-matrix">
                <div></div>
                \${SIZES.map(s => \`<div class="osui-iwi-matrix__col-head">\${s.heading}</div>\`).join('')}
                \${STATES.map(state => \`
                        <div class="osui-iwi-matrix__row-head">\${state[0].toUpperCase()}\${state.slice(1)}</div>
                        \${SIZES.map(s => field(s.key, state)).join('')}\`).join('')}
            </div>\`)
}`,...(A=(P=n.parameters)==null?void 0:P.docs)==null?void 0:A.source},description:{story:"Every size × state combination from the Figma spec sheet, laid out as a matrix.\r\n\n`:hover` and `:focus` are re-declared against `[data-demo-state]` rather than\r\ntriggered for real — a static grid can't hold six hovers and three focuses at\r\nonce, and Chromatic snapshots can't hover at all. The demo rules deliberately\r\nread the SAME `--osui-input-*` CSS API vars the real `:hover` / `:focus` rules\r\nread, so they cannot drift from the component's actual values.",...(j=(T=n.parameters)==null?void 0:T.docs)==null?void 0:j.description}}};const B=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:r,ErrorState:d,IconRight:s,Playground:i,SpecMatrix:n,__namedExportsOrder:U,default:C},Symbol.toStringTag,{value:"Module"}));export{r as B,d as E,B as I,s as a};
