import{u as i,r as h,o as I,P as C,c as M}from"./iframe-C-L5kejL.js";import{l as N}from"./showcase-CMObrgjk.js";import{p,a as D}from"./phone-v8LqIvq7.js";const j={title:"Patterns/Interaction/Bottom Sheet",tags:["!ui-pending","ui-reviewed"],argTypes:{showHandler:{control:"boolean",name:"ShowHandler",description:"Shows the drag handler bar at the top of the sheet."},shape:{control:{type:"inline-radio",labels:{soft:"SoftRounded",rounded:"Rounded",none:"Sharp"}},options:["soft","rounded","none"],name:"Shape",description:"Corner shape of the sheet: SoftRounded (default), Rounded or Sharp."}},args:{showHandler:!0,shape:"rounded"}};function u(e,t,n,o=!1){return`
        <div ${I(e)} class="osui-bottom-sheet${o?" osui-bottom-sheet--is-open":""}" aria-hidden="${!o}" tabindex="-1">
            <div class="osui-bottom-sheet__header">
                <div class="osui-bottom-sheet__header__top-bar"><strong>${t}</strong></div>
            </div>
            <div class="osui-bottom-sheet__content" style="padding: 16px;">${n}</div>
        </div>
        <div class="osui-bottom-sheet-overlay"></div>`}function c(e,t,n){const o=C();o.BottomSheetAPI.Create(e,M(t)),o.BottomSheetAPI.Initialize(e),n(()=>{var s,m;return(m=(s=o.BottomSheetAPI).Dispose)==null?void 0:m.call(s,e)})}function E(e,t){var o,s;const n=C();(o=e.querySelector("[data-open]"))==null||o.addEventListener("click",()=>n.BottomSheetAPI.Open(t)),(s=e.querySelector("[data-close]"))==null||s.addEventListener("click",()=>n.BottomSheetAPI.Close(t))}const A=[["08:00 – 10:00","Free"],["12:00 – 14:00","Free"],["18:00 – 20:00","€2.90"]];function $(e){return`
        ${D([["Espresso beans, 1 kg","€18.50"],["Pour-over kettle","€64.00"],["Filter papers, 100","€4.20"]])}
        <div style="display: grid; gap: 12px; padding: 16px;">
            <div style="display: flex; justify-content: space-between;"><span>Total</span><strong>€86.70</strong></div>
            <button class="btn btn-primary" data-open type="button">${e}</button>
        </div>`}const L=`
    <p style="margin: 0 0 12px;">Pick a window for Thursday, 14 March.</p>
    <div class="list" style="margin-bottom: 16px;">
        ${A.map(([e,t])=>`
        <div class="list-item" style="display: flex; justify-content: space-between;">
            <span>${e}</span>
            <span style="color: var(--color-text-subtle);">${t}</span>
        </div>`).join("")}
    </div>
    <button class="btn btn-primary" data-close type="button">Confirm slot</button>`,d={render:e=>{const t=i("bottom-sheet"),n=p({title:"Checkout",content:$("Open bottom sheet"),overlay:u(t,"Delivery slot",L)});return h(n,(o,s)=>{c(t,{ShowHandler:e.showHandler,Shape:e.shape},s),E(o,t)})}},l={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults — <code>Shape</code> SoftRounded and <code>ShowHandler</code> True. The sheet is fixed to the bottom of the screen: the button opens it over the dimmed page, the confirm button inside closes it."}}},render:()=>{const e=i("bottom-sheet"),t=p({title:"Checkout",content:$("Choose delivery slot"),overlay:u(e,"Delivery slot",L)});return h(t,(n,o)=>{c(e,{ShowHandler:!0,Shape:"soft"},o),E(n,e)})}};function F(e){return N(e.map(t=>({label:t.label,html:p({title:"",content:D([["Order #4821","Shipped"],["Order #4817","Processing"]]),overlay:u(t.id,"Sheet title","<p>Content slides up from the bottom edge.</p>",!0),width:220,height:300})})),{direction:"row",wrap:!0,gap:16}).outerHTML}const a={tags:["docs-example"],name:"Shapes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>Shape</code> — SoftRounded (the default, also what an unknown value falls back to), Rounded and Sharp. Each sheet is shown open on a small screen so the corner radius of the top edge is visible."}}},render:()=>{const t=[{label:"Default",shape:""},{label:"SoftRounded",shape:"soft"},{label:"Rounded",shape:"rounded"},{label:"Sharp",shape:"none"}].map(n=>({...n,id:i("bottom-sheet")}));return h(F(t),(n,o)=>{for(const s of t)c(s.id,{ShowHandler:!0,Shape:s.shape},o)})}},r={tags:["docs-example"],name:"Drag handler",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>ShowHandler</code> True adds the drag bar (<code>osui-bottom-sheet--has-handler</code>) at the top of the sheet; False hides it. On touch devices the header is the drag area either way."}}},render:()=>{const t=[{label:"With handler",showHandler:!0},{label:"Without handler",showHandler:!1}].map(n=>({...n,id:i("bottom-sheet")}));return h(F(t),(n,o)=>{for(const s of t)c(s.id,{ShowHandler:s.showHandler,Shape:"soft"},o)})}},W=["Playground","BasicUsage","Shapes","Handler"];var S,b,f;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: args => {
    const id = uid('bottom-sheet');
    const template = phoneFrame({
      title: 'Checkout',
      content: checkoutScreen('Open bottom sheet'),
      overlay: sheetMarkup(id, 'Delivery slot', SLOT_CONTENT)
    });
    return renderPattern(template, (root, register) => {
      initSheet(id, {
        ShowHandler: args.showHandler,
        Shape: args.shape
      }, register);
      wireSheet(root, id);
    });
  }
}`,...(f=(b=d.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var g,y,v;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults — <code>Shape</code> SoftRounded and <code>ShowHandler</code> True. The sheet is fixed to the bottom of the screen: the button opens it over the dimmed page, the confirm button inside closes it.'
      }
    }
  },
  render: () => {
    const id = uid('bottom-sheet');
    const template = phoneFrame({
      title: 'Checkout',
      content: checkoutScreen('Choose delivery slot'),
      overlay: sheetMarkup(id, 'Delivery slot', SLOT_CONTENT)
    });
    return renderPattern(template, (root, register) => {
      initSheet(id, {
        ShowHandler: true,
        Shape: 'soft'
      }, register);
      wireSheet(root, id);
    });
  }
}`,...(v=(y=l.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var w,H,k,T,_;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Shapes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Shape</code> — SoftRounded (the default, also what an unknown value falls back to), Rounded and Sharp. Each sheet is shown open on a small screen so the corner radius of the top edge is visible.'
      }
    }
  },
  render: () => {
    const shapes = [{
      label: 'Default',
      shape: ''
    }, {
      label: 'SoftRounded',
      shape: 'soft'
    }, {
      label: 'Rounded',
      shape: 'rounded'
    }, {
      label: 'Sharp',
      shape: 'none'
    }] as const;
    const cells = shapes.map(shape => ({
      ...shape,
      id: uid('bottom-sheet')
    }));
    return renderPattern(sheetGallery(cells), (_root, register) => {
      for (const cell of cells) {
        initSheet(cell.id, {
          ShowHandler: true,
          Shape: cell.shape
        }, register);
      }
    });
  }
}`,...(k=(H=a.parameters)==null?void 0:H.docs)==null?void 0:k.source},description:{story:"Default omits a known shape, so validation falls back to SoftRounded (`soft`).\r\nThen SoftRounded, Rounded (`rounded`) and Sharp (`none`).",...(_=(T=a.parameters)==null?void 0:T.docs)==null?void 0:_.description}}};var P,x,R,O,B;r.parameters={...r.parameters,docs:{...(P=r.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Drag handler',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>ShowHandler</code> True adds the drag bar (<code>osui-bottom-sheet--has-handler</code>) at the top of the sheet; False hides it. On touch devices the header is the drag area either way.'
      }
    }
  },
  render: () => {
    const handlers = [{
      label: 'With handler',
      showHandler: true
    }, {
      label: 'Without handler',
      showHandler: false
    }] as const;
    const cells = handlers.map(handler => ({
      ...handler,
      id: uid('bottom-sheet')
    }));
    return renderPattern(sheetGallery(cells), (_root, register) => {
      for (const cell of cells) {
        initSheet(cell.id, {
          ShowHandler: cell.showHandler,
          Shape: 'soft'
        }, register);
      }
    });
  }
}`,...(R=(x=r.parameters)==null?void 0:x.docs)==null?void 0:R.source},description:{story:"The drag bar is the `osui-bottom-sheet--has-handler` class. The block default is on.",...(B=(O=r.parameters)==null?void 0:O.docs)==null?void 0:B.description}}};const U=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:l,Handler:r,Playground:d,Shapes:a,__namedExportsOrder:W,default:j},Symbol.toStringTag,{value:"Module"}));export{U as B,r as H,a as S,l as a};
