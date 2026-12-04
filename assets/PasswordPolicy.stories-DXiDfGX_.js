import{u as T,b as V}from"./iframe-C-L5kejL.js";const A=e=>`<div data-container="" class="password-policy_icon${e?" is-valid":""}"></div>`,I=e=>`<div data-container="" class="margin-left-s">${e}</div>`,U=(e,t)=>t?e?' class="text-green-darker"':' class=""':"",i=(e,t,a=!0)=>`<div data-container=""${U(e,a)}>${A(e)}${I(t)}</div>`,p=(e,t)=>{if(!(t.minimumLength>0||t.upperCaseLetterRequired||t.lowerCaseLetterRequired||t.numberRequired||t.specialCharacterRequired))return"";const r={length:e.length>=t.minimumLength,upper:/[A-Z]/.test(e),lower:/[a-z]/.test(e),number:/\d/.test(e),special:/[^A-Za-z0-9]/.test(e)};return`<div data-container="" class="font-size-xs">${r.length&&(!t.upperCaseLetterRequired||r.upper)&&(!t.lowerCaseLetterRequired||r.lower)&&(!t.numberRequired||r.number)&&(!t.specialCharacterRequired||r.special)?`<div data-container="" class="text-green-darker">${A(!0)}<span class="margin-left-s">Great! Your password meets all the requirements.</span></div>`:`<div data-container=""><div data-container="">Your password must contain:</div>${_(r,t)}</div>`}</div>`},_=(e,t)=>[{on:t.numberRequired,html:i(e.length,`At least <span data-expression="" style="margin-left: 0px;">${t.minimumLength}</span>&nbsp;characters`,!1)},{on:t.upperCaseLetterRequired,html:i(e.upper,"1 uppercase letter")},{on:t.lowerCaseLetterRequired,html:i(e.lower,"1 lowercase letter")},{on:t.numberRequired,html:i(e.number,"1 number")},{on:t.specialCharacterRequired,html:i(e.special,"1 special character (ex: !, @, #, $, %)")}].filter(a=>a.on).map(a=>a.html).join(""),B=e=>e.replace(/&/g,"&amp;").replace(/"/g,"&quot;"),O=({password:e,...t})=>{const a=T("password-policy-input"),r=V(`
        <form data-form="" action="" novalidate="" class="form" style="max-width:360px;">
            <label data-label="" class="mandatory OSFillParent" for="${a}">New password</label>
            <span class="input-password">
                <input data-input="" class="form-control" type="password" placeholder="Enter your password"
                    required="" aria-required="true" maxlength="256" autocomplete="new-password" id="${a}" value="${B(e??"")}">
            </span>
            <div data-block="Utilities.PasswordPolicy" class="OSBlockWidget" aria-live="polite">${p(e??"",t)}</div>
        </form>`),d=r.querySelector(`#${a}`),c=r.querySelector('[data-block="Utilities.PasswordPolicy"]');return d.addEventListener("input",()=>{c.innerHTML=p(d.value,t)}),r.querySelector("form").addEventListener("submit",E=>E.preventDefault()),r},z={title:"Patterns/Utilities/Password Policy",args:{password:"",minimumLength:12,upperCaseLetterRequired:!0,lowerCaseLetterRequired:!0,numberRequired:!0,specialCharacterRequired:!1},argTypes:{password:{name:"Password",control:"text",description:"User password (initial value of the field)."},minimumLength:{name:"Policy: MinimumLength",control:{type:"number",min:0,step:1},description:"Not a block parameter — the app password policy the block reads at runtime."},upperCaseLetterRequired:{name:"Policy: UpperCaseLetterRequired",control:"boolean",description:"App password policy rule (not a block parameter): at least one upper-case letter."},lowerCaseLetterRequired:{name:"Policy: LowerCaseLetterRequired",control:"boolean",description:"App password policy rule (not a block parameter): at least one lower-case letter."},numberRequired:{name:"Policy: NumberRequired",control:"boolean",description:"App password policy rule (not a block parameter): at least one digit."},specialCharacterRequired:{name:"Policy: SpecialCharacterRequired",control:"boolean",description:"App password policy rule (not a block parameter): at least one special character."}},render:O},s={},l={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"The block under a password Input, bound to its value. With the field empty every rule of the app password policy is listed as unmet; type to watch each one turn green."}}},args:{password:""}},o={tags:["docs-example"],name:"Partially valid",parameters:{layout:"padded",docs:{description:{story:"A Password that satisfies some rules: the met rows switch to the valid icon and turn green, the rest stay as a to-do list, and Compliant reports IsValid = False."}}},args:{password:"password1"}},n={tags:["docs-example"],name:"Compliant",parameters:{layout:"padded",docs:{description:{story:"Every rule met: the list collapses to the single success row and the Compliant event fires with IsValid = True, so the form can enable its submit button."}}},args:{password:"CorrectHorse42"}},j=["Playground","BasicUsage","PartiallyValid","Compliant"];var u,m,h,w,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:"{}",...(h=(m=s.parameters)==null?void 0:m.docs)==null?void 0:h.source},description:{story:"Empty field — every rule unmet. Type a password to watch the rules turn green.",...(g=(w=s.parameters)==null?void 0:w.docs)==null?void 0:g.description}}};var y,b,v;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The block under a password Input, bound to its value. With the field empty every rule of the app password policy is listed as unmet; type to watch each one turn green.'
      }
    }
  },
  args: {
    password: ''
  }
}`,...(v=(b=l.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var f,q,C,P,R;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Partially valid',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A Password that satisfies some rules: the met rows switch to the valid icon and turn green, the rest stay as a to-do list, and Compliant reports IsValid = False.'
      }
    }
  },
  args: {
    password: 'password1'
  }
}`,...(C=(q=o.parameters)==null?void 0:q.docs)==null?void 0:C.source},description:{story:"Some rules met: the met rows get `.is-valid` icons and (except length) turn green.",...(R=(P=o.parameters)==null?void 0:P.docs)==null?void 0:R.description}}};var L,x,S,$,k;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Compliant',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Every rule met: the list collapses to the single success row and the Compliant event fires with IsValid = True, so the form can enable its submit button.'
      }
    }
  },
  args: {
    password: 'CorrectHorse42'
  }
}`,...(S=(x=n.parameters)==null?void 0:x.docs)==null?void 0:S.source},description:{story:"Every rule met — the list collapses to the single success row.",...(k=($=n.parameters)==null?void 0:$.docs)==null?void 0:k.description}}};const H=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:l,Compliant:n,PartiallyValid:o,Playground:s,__namedExportsOrder:j,default:z},Symbol.toStringTag,{value:"Module"}));export{l as B,n as C,H as P,o as a};
