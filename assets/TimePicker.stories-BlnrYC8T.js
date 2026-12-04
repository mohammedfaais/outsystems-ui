import{u as s,r as u,o as K,P as $,c as L}from"./iframe-C-L5kejL.js";import{l as U}from"./showcase-CMObrgjk.js";const j={title:"Patterns/Interaction/Time Picker",argTypes:{is24Hours:{control:"boolean",name:"Is24Hours",description:"Uses a 24-hour clock; False shows an AM/PM selector."},timeFormat:{control:"text",name:"TimeFormat",description:"Passed raw to flatpickr as `altFormat`, so it takes flatpickr tokens (`H:i`, `h:i K` — `m` would mean month!). Leave empty to let Is24Hours pick the format."}},args:{is24Hours:!0,timeFormat:""}};function l(e){return`
        <div ${K(e)} class="osui-timepicker" style="max-width:280px;">
            <label for="${e}-input">Pick a time</label>
            <input id="${e}-input" class="form-control" type="text" placeholder="Select a time" />
        </div>`}function p(e,t,r,i,k="",P={}){const o=$();o.TimePickerAPI.Create(e,L({Is24Hours:t,TimeFormat:r,...k?{InitialTime:k}:{},...P}),"flatpickr"),o.TimePickerAPI.Initialize(e),i(()=>{var h,g;return(g=(h=o.TimePickerAPI).Dispose)==null?void 0:g.call(h,e)})}const a={render:e=>{const t=s("timepicker");return u(l(t),(r,i)=>p(t,e.is24Hours,e.timeFormat,i))}},c={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Block defaults: Is24Hours True, no InitialTime. The input starts empty and opens an hour:minute spinner on focus or click."}}},render:()=>{const e=s("timepicker");return u(l(e),(t,r)=>p(e,!0,"",r))}},d={tags:["docs-example"],name:"12-hour clock",parameters:{layout:"padded",docs:{description:{story:"Set Is24Hours to False for an AM/PM selector. InitialTime 09:30 preselects the value so the h:i K format shows on render."}}},render:()=>{const e=s("timepicker");return u(l(e),(t,r)=>p(e,!1,"",r,"09:30"))}},m={tags:["docs-example"],name:"Min and max time",parameters:{layout:"padded",docs:{description:{story:"OptionalConfigs.MinTime and MaxTime clamp the selectable range — business hours 09:00 to 18:00 here. The spinner refuses values outside the window."}}},render:()=>{const e=s("timepicker");return u(l(e),(t,r)=>p(e,!0,"",r,"09:00",{MinTime:"09:00",MaxTime:"18:00"}))}},n={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const e=[{label:"12h",is24Hours:!1,id:s("timepicker")},{label:"24h",is24Hours:!0,id:s("timepicker")}],t=U(e.map(({label:r,id:i})=>({label:r,html:`<div style="width:340px;">${l(i)}</div>`})),{direction:"row",gap:24,wrap:!0});return u(t.outerHTML,(r,i)=>{const k=$();for(const{id:P,is24Hours:o}of e)p(P,o,"",i,"09:30"),k.TimePickerAPI.SetProviderConfigs(P,{inline:!0})})}},z=["Playground","BasicUsage","TwelveHour","MinMaxTime","Formats"];var T,f,y;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: args => {
    const id = uid('timepicker');
    return renderPattern(timePickerMarkup(id), (_root, register) => initTimePicker(id, args.is24Hours, args.timeFormat, register));
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var M,b,x;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Block defaults: Is24Hours True, no InitialTime. The input starts empty and opens an hour:minute spinner on focus or click.'
      }
    }
  },
  render: () => {
    const id = uid('timepicker');
    return renderPattern(timePickerMarkup(id), (_root, register) => initTimePicker(id, true, '', register));
  }
}`,...(x=(b=c.parameters)==null?void 0:b.docs)==null?void 0:x.source}}};var H,I,v;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: '12-hour clock',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set Is24Hours to False for an AM/PM selector. InitialTime 09:30 preselects the value so the h:i K format shows on render.'
      }
    }
  },
  render: () => {
    const id = uid('timepicker');
    return renderPattern(timePickerMarkup(id), (_root, register) => initTimePicker(id, false, '', register, '09:30'));
  }
}`,...(v=(I=d.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var w,_,S;m.parameters={...m.parameters,docs:{...(w=m.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Min and max time',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'OptionalConfigs.MinTime and MaxTime clamp the selectable range — business hours 09:00 to 18:00 here. The spinner refuses values outside the window.'
      }
    }
  },
  render: () => {
    const id = uid('timepicker');
    return renderPattern(timePickerMarkup(id), (_root, register) => initTimePicker(id, true, '', register, '09:00', {
      MinTime: '09:00',
      MaxTime: '18:00'
    }));
  }
}`,...(S=(_=m.parameters)==null?void 0:_.docs)==null?void 0:S.source}}};var F,A,B,C,O;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    }
  },
  render: () => {
    const entries = [{
      label: '12h',
      is24Hours: false,
      id: uid('timepicker')
    }, {
      label: '24h',
      is24Hours: true,
      id: uid('timepicker')
    }];
    const board = labeledBoard(entries.map(({
      label,
      id
    }) => ({
      label,
      html: \`<div style="width:340px;">\${timePickerMarkup(id)}</div>\`
    })), {
      direction: 'row',
      gap: 24,
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      const P = Patterns();
      for (const {
        id,
        is24Hours
      } of entries) {
        initTimePicker(id, is24Hours, '', register, '09:30');
        P.TimePickerAPI.SetProviderConfigs(id, {
          inline: true
        });
      }
    });
  }
}`,...(B=(A=n.parameters)==null?void 0:A.docs)==null?void 0:B.source},description:{story:"12h vs 24h time panels rendered inline (flatpickr `inline: true` via the\r\n`SetProviderConfigs` extensibility API), both pinned to a fixed `InitialTime`\r\nso the snapshot is deterministic. TimeFormat stays empty: `Is24Hours` picks\r\nthe right input format on its own.",...(O=(C=n.parameters)==null?void 0:C.docs)==null?void 0:O.description}}};const R=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:c,Formats:n,MinMaxTime:m,Playground:a,TwelveHour:d,__namedExportsOrder:z,default:j},Symbol.toStringTag,{value:"Module"}));export{c as B,m as M,R as T,d as a};
