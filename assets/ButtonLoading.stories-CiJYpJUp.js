import{u as s,r as l,o as T,a as g}from"./iframe-C-L5kejL.js";import{l as x}from"./showcase-CMObrgjk.js";const k={title:"Patterns/Utilities/Button Loading",argTypes:{isLoading:{control:"boolean",name:"IsLoading",description:"If True, the button shows the loading spinner."},showLoadingAndLabel:{control:"boolean",name:"ShowLabelOnLoading",description:"If True, the loading spinner displays beside the label. Runtime config: `ShowLoadingAndLabel`."}},args:{isLoading:!0,showLoadingAndLabel:!0}};function c(n,o="Save changes"){return`
        <div ${T(n)} class="osui-btn-loading">
            <button class="btn btn-primary" type="button">
                <span class="osui-btn-loading__spinner-animation"></span>
                ${o}
            </button>
        </div>`}const d={render:n=>{const o=s("btn-loading");return l(c(o),(e,t)=>g("ButtonLoadingAPI",o,{IsLoading:n.isLoading,ShowLoadingAndLabel:n.showLoadingAndLabel},t))}},r={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"A primary button wrapped in Button Loading with <code>IsLoading</code> True and <code>ShowLabelOnLoading</code> True — the spinner appears beside the label and the button is disabled while loading."}}},render:()=>{const n=s("btn-loading");return l(c(n),(o,e)=>g("ButtonLoadingAPI",n,{IsLoading:!0,ShowLoadingAndLabel:!0},e))}},a={tags:["docs-example"],name:"Loading states",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"The same button in its three states: idle (<code>IsLoading</code> False), loading with the label kept, and loading with the spinner only (<code>ShowLabelOnLoading</code> False)."}}},render:()=>{const n=[{label:"idle",configs:{IsLoading:!1,ShowLoadingAndLabel:!0}},{label:"loading + label",configs:{IsLoading:!0,ShowLoadingAndLabel:!0}},{label:"loading only",configs:{IsLoading:!0,ShowLoadingAndLabel:!1}}].map(e=>({...e,id:s("btn-loading")})),o=x(n.map(({label:e,id:t})=>({label:e,html:c(t)})),{direction:"row",wrap:!0});return l(o.outerHTML,(e,t)=>{for(const{id:_,configs:O}of n)g("ButtonLoadingAPI",_,O,t)})}},i={tags:["docs-example"],name:"Spinner only",parameters:{layout:"padded",docs:{description:{story:"With <code>ShowLabelOnLoading</code> False the label collapses while loading and only the spinner is shown, so the button keeps its footprint without the text."}}},render:()=>{const n=s("btn-loading");return l(c(n,"Submit order"),(o,e)=>g("ButtonLoadingAPI",n,{IsLoading:!0,ShowLoadingAndLabel:!1},e))}},M=["Playground","BasicUsage","States","SpinnerOnly"];var u,p,b;d.parameters={...d.parameters,docs:{...(u=d.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: args => {
    const id = uid('btn-loading');
    return renderPattern(buttonLoadingMarkup(id), (_root, register) => createAndInit('ButtonLoadingAPI', id, {
      IsLoading: args.isLoading,
      ShowLoadingAndLabel: args.showLoadingAndLabel
    }, register));
  }
}`,...(b=(p=d.parameters)==null?void 0:p.docs)==null?void 0:b.source}}};var L,h,m;r.parameters={...r.parameters,docs:{...(L=r.parameters)==null?void 0:L.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A primary button wrapped in Button Loading with <code>IsLoading</code> True and <code>ShowLabelOnLoading</code> True — the spinner appears beside the label and the button is disabled while loading.'
      }
    }
  },
  render: () => {
    const id = uid('btn-loading');
    return renderPattern(buttonLoadingMarkup(id), (_root, register) => createAndInit('ButtonLoadingAPI', id, {
      IsLoading: true,
      ShowLoadingAndLabel: true
    }, register));
  }
}`,...(m=(h=r.parameters)==null?void 0:h.docs)==null?void 0:m.source}}};var w,S,y,A,I;a.parameters={...a.parameters,docs:{...(w=a.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Loading states',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'The same button in its three states: idle (<code>IsLoading</code> False), loading with the label kept, and loading with the spinner only (<code>ShowLabelOnLoading</code> False).'
      }
    }
  },
  render: () => {
    const entries = [{
      label: 'idle',
      configs: {
        IsLoading: false,
        ShowLoadingAndLabel: true
      }
    }, {
      label: 'loading + label',
      configs: {
        IsLoading: true,
        ShowLoadingAndLabel: true
      }
    }, {
      label: 'loading only',
      configs: {
        IsLoading: true,
        ShowLoadingAndLabel: false
      }
    }].map(v => ({
      ...v,
      id: uid('btn-loading')
    }));
    const board = labeledBoard(entries.map(({
      label,
      id
    }) => ({
      label,
      html: buttonLoadingMarkup(id)
    })), {
      direction: 'row',
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        configs
      } of entries) {
        createAndInit('ButtonLoadingAPI', id, configs, register);
      }
    });
  }
}`,...(y=(S=a.parameters)==null?void 0:S.docs)==null?void 0:y.source},description:{story:"Idle, spinner + label, and spinner-only (`ShowLoadingAndLabel: false`) side by side.",...(I=(A=a.parameters)==null?void 0:A.docs)==null?void 0:I.description}}};var f,B,P;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Spinner only',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'With <code>ShowLabelOnLoading</code> False the label collapses while loading and only the spinner is shown, so the button keeps its footprint without the text.'
      }
    }
  },
  render: () => {
    const id = uid('btn-loading');
    return renderPattern(buttonLoadingMarkup(id, 'Submit order'), (_root, register) => createAndInit('ButtonLoadingAPI', id, {
      IsLoading: true,
      ShowLoadingAndLabel: false
    }, register));
  }
}`,...(P=(B=i.parameters)==null?void 0:B.docs)==null?void 0:P.source}}};const U=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:r,Playground:d,SpinnerOnly:i,States:a,__namedExportsOrder:M,default:k},Symbol.toStringTag,{value:"Module"}));export{U as B,a as S,r as a,i as b};
