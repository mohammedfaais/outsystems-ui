import{b as n}from"./iframe-C-L5kejL.js";import{e as M,c as l}from"./lowcode-DSD-55wB.js";import{p as A,a as _}from"./phone-v8LqIvq7.js";const c=[["Home","ph-house"],["Search","ph-magnifying-glass"],["Alerts","ph-bell"],["Profile","ph-user"]],k=[["Home","ph-house"],["Notifications centre","ph-bell"],["Account settings","ph-gear"],["Help and support","ph-question"]],C=[["Spring collection","Published today"],["Weekly digest","3 new comments"],["Team standup notes","Updated yesterday"],["Q2 planning","Shared with you"]];function d(r,s,L=""){var i;const f=`
        <div class="${l("bottom-bar-wrapper",L)}">
            <div class="bottom-bar" style="height: 100%;">
                ${r.map(([I,T],E)=>`
                <div class="${l(E===s&&"active")}">
                    <div class="bottom-bar-item">
                        <div class="placeholder-empty bottom-bar-item-icon" style="text-align: center;"><i class="icon ph ${T}"></i></div>
                        <div class="placeholder-empty bottom-bar-item-text" style="text-align: center;">${I}</div>
                    </div>
                </div>`).join("")}
            </div>
        </div>`;return A({title:((i=r[s])==null?void 0:i[0])??"Home",content:_(C),footer:f,height:420})}const O={title:"Patterns/Navigation/Bottom Bar",argTypes:{activeIndex:{name:"Active item",control:{type:"number",min:0,max:c.length-1},description:"Which item carries the `.active` class."},extendedClass:M},args:{activeIndex:0,extendedClass:""}},e={render:({activeIndex:r,extendedClass:s})=>n(d(c,r,s))},t={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Four Bottom Bar Items in the layout Bottom placeholder — each with an Icon and a Text placeholder, sharing the width equally."}}},render:()=>n(d(c,0))},a={tags:["docs-example"],name:"Active item",parameters:{layout:"padded",docs:{description:{story:"The item of the current screen carries <code>active</code> (via <code>ExtendedClass</code>) — icon and label switch to <code>--osui-bottom-bar-item-active-color</code>."}}},render:()=>n(d(c,2))},o={tags:["docs-example"],name:"Long labels",parameters:{layout:"padded",docs:{description:{story:"Labels never wrap — <code>.bottom-bar-item-text</code> ellipsizes whatever does not fit the item width, so keep them to one or two short words."}}},render:()=>n(d(k,0))},P=["Playground","BasicUsage","ActiveItem","LongLabels"];var m,p,h;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: ({
    activeIndex,
    extendedClass
  }) => renderStatic(bottomBarMarkup(ITEMS, activeIndex, extendedClass))
}`,...(h=(p=e.parameters)==null?void 0:p.docs)==null?void 0:h.source}}};var u,g,b;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Four Bottom Bar Items in the layout Bottom placeholder — each with an Icon and a Text placeholder, sharing the width equally.'
      }
    }
  },
  render: () => renderStatic(bottomBarMarkup(ITEMS, 0))
}`,...(b=(g=t.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var v,y,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Active item',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The item of the current screen carries <code>active</code> (via <code>ExtendedClass</code>) — icon and label switch to <code>--osui-bottom-bar-item-active-color</code>.'
      }
    }
  },
  render: () => renderStatic(bottomBarMarkup(ITEMS, 2))
}`,...(x=(y=a.parameters)==null?void 0:y.docs)==null?void 0:x.source}}};var S,B,w;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Long labels',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Labels never wrap — <code>.bottom-bar-item-text</code> ellipsizes whatever does not fit the item width, so keep them to one or two short words.'
      }
    }
  },
  render: () => renderStatic(bottomBarMarkup(LONG_LABEL_ITEMS, 0))
}`,...(w=(B=o.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};const j=Object.freeze(Object.defineProperty({__proto__:null,ActiveItem:a,BasicUsage:t,LongLabels:o,Playground:e,__namedExportsOrder:P,default:O},Symbol.toStringTag,{value:"Module"}));export{a as A,j as B,o as L,t as a};
