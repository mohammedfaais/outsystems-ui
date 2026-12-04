import{u as C,r as M,a as j,o as R}from"./iframe-C-L5kejL.js";const U={title:"Patterns/Interaction/Animated Label"};function e({label:a="Label",value:i="",disabled:B=!1,invalid:p=!1}){const c=C("animated-label"),m=`${c}-input`,T=p?"form-control not-valid":"form-control",O=`
        <div ${R(c)} class="animated-label" style="max-width:280px;">
            <div class="animated-label-text"><label for="${m}" data-label>${a}</label></div>
            <div class="animated-label-input">
                <input id="${m}" class="${T}" type="text" data-input value="${i}" ${B?"disabled":""} />
                ${p?'<span class="validation-message feedback-message-error">Error message</span>':""}
            </div>
        </div>`;return M(O,(k,V)=>{var u;const t=j("AnimatedLabelAPI",c,{},V);(u=t==null?void 0:t.updateOnRender)==null||u.call(t)})}const l={args:{disabled:!1},argTypes:{disabled:{name:"Disabled",control:"boolean",description:"Disables the input and mutes the field surface + label."}},render:({disabled:a})=>e({label:"Full name",disabled:a})},n={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"An empty field: the label rests inside the input and floats to the top edge on focus or as soon as a value is typed."}}},render:()=>e({label:"Full name"})},s={tags:["docs-example"],name:"Pre-filled value",parameters:{layout:"padded",docs:{description:{story:"When the Input already holds a value on render, the runtime adds the `active` class and the label starts floating — no focus needed."}}},render:()=>e({label:"Email address",value:"ana.silva@example.com"})},r={tags:["docs-example"],name:"Error state",parameters:{layout:"padded",docs:{description:{story:"Validation comes from the Input widget: when it is not valid the platform adds `not-valid` and the validation message, and the Animated Label colours the label and border to match."}}},render:()=>e({label:"Full name",value:"Filled text",invalid:!0})},d={tags:["docs-example"],name:"Disabled",parameters:{layout:"padded",docs:{description:{story:"A disabled Input mutes the field surface and the floating label together, so the read-only value still reads as part of the form."}}},render:()=>e({label:"Employee ID",value:"EMP-10482",disabled:!0})},o={render:()=>{const a=document.createElement("div");return a.style.cssText="display:flex;flex-direction:column;gap:32px;padding:24px;",[e({label:"Default"}),e({label:"Filled",value:"Filled text"}),e({label:"Disabled",disabled:!0}),e({label:"Error",value:"Filled text",invalid:!0})].forEach(i=>a.appendChild(i)),a}},W=["Playground","BasicUsage","PrefilledValue","ErrorState","Disabled","AllStates"];var b,f,h;l.parameters={...l.parameters,docs:{...(b=l.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    disabled: false
  },
  argTypes: {
    disabled: {
      name: 'Disabled',
      control: 'boolean',
      description: 'Disables the input and mutes the field surface + label.'
    }
  },
  render: ({
    disabled
  }) => animatedLabel({
    label: 'Full name',
    disabled
  })
}`,...(h=(f=l.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var g,v,y;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'An empty field: the label rests inside the input and floats to the top edge on focus or as soon as a value is typed.'
      }
    }
  },
  render: () => animatedLabel({
    label: 'Full name'
  })
}`,...(y=(v=n.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var x,E,L;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Pre-filled value',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'When the Input already holds a value on render, the runtime adds the \`active\` class and the label starts floating — no focus needed.'
      }
    }
  },
  render: () => animatedLabel({
    label: 'Email address',
    value: 'ana.silva@example.com'
  })
}`,...(L=(E=s.parameters)==null?void 0:E.docs)==null?void 0:L.source}}};var D,A,F;r.parameters={...r.parameters,docs:{...(D=r.parameters)==null?void 0:D.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Error state',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Validation comes from the Input widget: when it is not valid the platform adds \`not-valid\` and the validation message, and the Animated Label colours the label and border to match.'
      }
    }
  },
  render: () => animatedLabel({
    label: 'Full name',
    value: 'Filled text',
    invalid: true
  })
}`,...(F=(A=r.parameters)==null?void 0:A.docs)==null?void 0:F.source}}};var P,S,I;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Disabled',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A disabled Input mutes the field surface and the floating label together, so the read-only value still reads as part of the form.'
      }
    }
  },
  render: () => animatedLabel({
    label: 'Employee ID',
    value: 'EMP-10482',
    disabled: true
  })
}`,...(I=(S=d.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var w,$,_;o.parameters={...o.parameters,docs:{...(w=o.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => {
    const wrapper = document.createElement('div');
    wrapper.style.cssText = 'display:flex;flex-direction:column;gap:32px;padding:24px;';
    [animatedLabel({
      label: 'Default'
    }), animatedLabel({
      label: 'Filled',
      value: 'Filled text'
    }), animatedLabel({
      label: 'Disabled',
      disabled: true
    }), animatedLabel({
      label: 'Error',
      value: 'Filled text',
      invalid: true
    })].forEach(el => wrapper.appendChild(el));
    return wrapper;
  }
}`,...(_=($=o.parameters)==null?void 0:$.docs)==null?void 0:_.source}}};const q=Object.freeze(Object.defineProperty({__proto__:null,AllStates:o,BasicUsage:n,Disabled:d,ErrorState:r,Playground:l,PrefilledValue:s,__namedExportsOrder:W,default:U},Symbol.toStringTag,{value:"Module"}));export{q as A,n as B,d as D,r as E,s as P};
