import{u as c,r as h,o as J,P as A,c as H}from"./iframe-C-L5kejL.js";import{l as U}from"./showcase-CMObrgjk.js";const $={title:"Patterns/Interaction/Month Picker",argTypes:{dateFormat:{control:"text",name:"DateFormat",description:"Display format of the selected month (e.g. MM/YYYY)."}},args:{dateFormat:"MM/YYYY"}};function m(e){return`
        <div ${J(e)} class="osui-monthpicker" style="max-width:280px;">
            <label for="${e}-input">Pick a month</label>
            <input id="${e}-input" class="form-control" type="text" placeholder="Select a month" />
        </div>
        <div class="osui-monthpicker-a11y"></div>`}const p={Month:"",Year:-1};function M(e,r,t,a,u={}){const l=A();l.MonthPickerAPI.Create(e,H({DateFormat:r,InitialMonth:t,MaxMonth:u.MaxMonth??p,MinMonth:u.MinMonth??p}),"flatpickr"),l.MonthPickerAPI.Initialize(e),a(()=>{var Y,y;return(y=(Y=l.MonthPickerAPI).Dispose)==null?void 0:y.call(Y,e)})}const o={render:e=>{const r=c("monthpicker");return h(m(r),(t,a)=>M(r,e.dateFormat,p,a))}},i={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"The default MM/YYYY format with no InitialMonth: the input starts empty and opens a year-by-year month grid on focus or click."}}},render:()=>{const e=c("monthpicker");return h(m(e),(r,t)=>M(e,"MM/YYYY",p,t))}},s={tags:["docs-example"],name:"Month name format",parameters:{layout:"padded",docs:{description:{story:"Set DateFormat to MMM YYYY to display the abbreviated month name (Mar 2024) instead of its number. InitialMonth preselects March 2024 so the format is visible on render."}}},render:()=>{const e=c("monthpicker");return h(m(e),(r,t)=>M(e,"MMM YYYY",{Month:"March",Year:2024},t))}},d={tags:["docs-example"],name:"Min and max month",parameters:{layout:"padded",docs:{description:{story:"MinMonth and MaxMonth bound the selectable range — here the 2024 fiscal year. Open the picker: months outside January–December 2024 are disabled and the year arrows stop at the limits."}}},render:()=>{const e=c("monthpicker");return h(m(e),(r,t)=>M(e,"MM/YYYY",{Month:"June",Year:2024},t,{MinMonth:{Month:"January",Year:2024},MaxMonth:{Month:"December",Year:2024}}))}},n={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const e=c("monthpicker"),r=U([{label:"open",html:`<div style="width:340px;">${m(e)}</div>`}]);return h(r.outerHTML,(t,a)=>{M(e,"MM/YYYY",{Month:"March",Year:2024},a),A().MonthPickerAPI.SetProviderConfigs(e,{inline:!0})})}},C=["Playground","BasicUsage","MonthNameFormat","MinMaxMonth","Open"];var k,g,P;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => {
    const id = uid('monthpicker');
    return renderPattern(monthPickerMarkup(id), (_root, register) => initMonthPicker(id, args.dateFormat, UNSET_MONTH, register));
  }
}`,...(P=(g=o.parameters)==null?void 0:g.docs)==null?void 0:P.source}}};var b,f,x;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The default MM/YYYY format with no InitialMonth: the input starts empty and opens a year-by-year month grid on focus or click.'
      }
    }
  },
  render: () => {
    const id = uid('monthpicker');
    return renderPattern(monthPickerMarkup(id), (_root, register) => initMonthPicker(id, 'MM/YYYY', UNSET_MONTH, register));
  }
}`,...(x=(f=i.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var _,v,S;s.parameters={...s.parameters,docs:{...(_=s.parameters)==null?void 0:_.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Month name format',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set DateFormat to MMM YYYY to display the abbreviated month name (Mar 2024) instead of its number. InitialMonth preselects March 2024 so the format is visible on render.'
      }
    }
  },
  render: () => {
    const id = uid('monthpicker');
    return renderPattern(monthPickerMarkup(id), (_root, register) => initMonthPicker(id, 'MMM YYYY', {
      Month: 'March',
      Year: 2024
    }, register));
  }
}`,...(S=(v=s.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var I,T,D;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Min and max month',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'MinMonth and MaxMonth bound the selectable range — here the 2024 fiscal year. Open the picker: months outside January–December 2024 are disabled and the year arrows stop at the limits.'
      }
    }
  },
  render: () => {
    const id = uid('monthpicker');
    return renderPattern(monthPickerMarkup(id), (_root, register) => initMonthPicker(id, 'MM/YYYY', {
      Month: 'June',
      Year: 2024
    }, register, {
      MinMonth: {
        Month: 'January',
        Year: 2024
      },
      MaxMonth: {
        Month: 'December',
        Year: 2024
      }
    }));
  }
}`,...(D=(T=d.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};var F,O,w,N,B;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    }
  },
  render: () => {
    const id = uid('monthpicker');
    const board = labeledBoard([{
      label: 'open',
      html: \`<div style="width:340px;">\${monthPickerMarkup(id)}</div>\`
    }]);
    return renderPattern(board.outerHTML, (_root, register) => {
      initMonthPicker(id, 'MM/YYYY', {
        Month: 'March',
        Year: 2024
      }, register);
      Patterns().MonthPickerAPI.SetProviderConfigs(id, {
        inline: true
      });
    });
  }
}`,...(w=(O=n.parameters)==null?void 0:O.docs)==null?void 0:w.source},description:{story:"The month-grid calendar rendered inline (flatpickr `inline: true` via the\r\n`SetProviderConfigs` extensibility API), with the selection pinned to\r\nMarch 2024 so the snapshot is deterministic.",...(B=(N=n.parameters)==null?void 0:N.docs)==null?void 0:B.description}}};const z=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:i,MinMaxMonth:d,MonthNameFormat:s,Open:n,Playground:o,__namedExportsOrder:C,default:$},Symbol.toStringTag,{value:"Module"}));export{i as B,z as M,s as a,d as b};
