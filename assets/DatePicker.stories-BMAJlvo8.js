import{u,r as h,o as j,P as N,c as H}from"./iframe-C-L5kejL.js";import{l as U}from"./showcase-CMObrgjk.js";const L={title:"Patterns/Interaction/Date Picker",argTypes:{mode:{control:"inline-radio",options:["single","range"],description:"Story-only: `single` renders the DatePicker block, `range` the DatePickerRange block."},dateFormat:{control:"text",name:"DateFormat",description:"Display format of the selected date (e.g. DD/MM/YYYY); empty uses the server date format."},firstWeekDay:{control:{type:"number",min:0,max:6},name:"OptionalConfigs.FirstWeekDay",description:"First day of the week in the calendar (0 = Sunday … 6 = Saturday)."},showTodayButton:{control:"boolean",name:"ShowTodayButton",description:"Renders a Today button in the calendar footer."},showWeekNumbers:{control:"boolean",name:"OptionalConfigs.ShowWeekNumbers",description:"Shows the week-number column in the calendar."},timeFormat:{control:"inline-radio",options:["disabled","12","24"],name:"TimeFormat",description:"Time selection appended to the calendar: Disabled (date only), 12 or 24 hour format."}},args:{mode:"single",dateFormat:"YYYY-MM-DD",firstWeekDay:1,showTodayButton:!0,showWeekNumbers:!1,timeFormat:"disabled"}};function D(e,t){return`
        <div ${j(e)} class="osui-datepicker" data-uniqueid="${e}" style="max-width: 280px;">
            <input id="${e}-input" class="form-control" type="text" placeholder="${t?"Select a date range":"Select a date"}" />
        </div>
        <!-- a11y keyboard-instructions container; the provider finds it via
             TagSelector(selfElement.parentElement, '.osui-datepicker-a11y') -->
        <div class="osui-datepicker-a11y"></div>`}function g(e,t,r,a){window.OutSystems.OSUI.Dates.SetServerDateFormat("1900-10-13");const n=N();n.DatePickerAPI.Create(e,H({DateFormat:"YYYY-MM-DD",FirstWeekDay:1,ShowTodayButton:!0,ShowWeekNumbers:!1,TimeFormat:"disabled",...r}),t,"flatpickr"),n.DatePickerAPI.Initialize(e),a(()=>{var o,s;return(s=(o=n.DatePickerAPI).Dispose)==null?void 0:s.call(o,e)})}function E(e){const t=u("datepicker");return h(D(t,e.mode==="range"),(r,a)=>g(t,e.mode,{DateFormat:e.dateFormat,FirstWeekDay:e.firstWeekDay,ShowTodayButton:e.showTodayButton,ShowWeekNumbers:e.showWeekNumbers,TimeFormat:e.timeFormat},a))}const d={render:E};function y(e,t){const r=u("datepicker");return h(D(r,e==="range"),(a,n)=>g(r,e,t,n))}const c={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"A single-date picker with DateFormat set to DD/MM/YYYY. Click or focus the input and press the down arrow to open the calendar; the selected day is written back in that format."}}},render:()=>y("single",{DateFormat:"DD/MM/YYYY",ShowTodayButton:!1})},l={tags:["docs-example"],name:"Date range",parameters:{layout:"padded",docs:{description:{story:"The Date Picker Range block: two clicks in the same calendar pick a start and an end date, and OnSelected returns SelectedStartDate and SelectedEndDate."}}},args:{mode:"range"},render:E},m={tags:["docs-example"],name:"With time selection",parameters:{layout:"padded",docs:{description:{story:"Set TimeFormat to Time24hFormat (or Time12hFormat) to append an hour and minute spinner to the calendar. DateFormat stays date-only — the runtime adds the time part itself."}}},render:()=>y("single",{DateFormat:"DD/MM/YYYY",ShowTodayButton:!1,TimeFormat:"24",InitialDate:"2024-03-15 09:30:00"})},p={tags:["docs-example"],name:"Today button",parameters:{layout:"padded",docs:{description:{story:"Set ShowTodayButton to True to add a Today shortcut under the calendar that selects the current day and closes the picker."}}},render:()=>y("single",{DateFormat:"DD/MM/YYYY",ShowTodayButton:!0})},i={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const t=[{label:"single",mode:"single",configs:{InitialDate:"2024-03-15"}},{label:"range",mode:"range",configs:{InitialStartDate:"2024-03-08",InitialEndDate:"2024-03-19"}},{label:"week numbers",mode:"single",configs:{InitialDate:"2024-03-15",ShowWeekNumbers:!0}},{label:"with time (24h)",mode:"single",configs:{InitialDate:"2024-03-15 09:30:00",TimeFormat:"24"}},{label:"with time (12h)",mode:"single",configs:{InitialDate:"2024-03-15 09:30:00",TimeFormat:"12"}},{label:"no today button",mode:"single",configs:{InitialDate:"2024-03-15",ShowTodayButton:!1}},{label:"week starts Sunday",mode:"single",configs:{InitialDate:"2024-03-15",FirstWeekDay:0}},{label:"format DD/MM/YYYY",mode:"single",configs:{InitialDate:"2024-03-15",DateFormat:"DD/MM/YYYY"}},{label:"format MM/DD/YYYY",mode:"single",configs:{InitialDate:"2024-03-15",DateFormat:"MM/DD/YYYY"}}].map(a=>({...a,id:u("datepicker")})),r=U(t.map(({label:a,id:n,mode:o})=>({label:a,html:`<div style="width:340px;">${D(n,o==="range")}</div>`})),{direction:"row",gap:24,wrap:!0,zoom:.5});return h(r.outerHTML,(a,n)=>{const o=N();for(const{id:s,mode:z,configs:$}of t)g(s,z,$,n),o.DatePickerAPI.SetProviderConfigs(s,{inline:!0})})}},q=["Playground","BasicUsage","Range","WithTime","TodayButton","OpenStates"];var f,Y,k;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: renderDatePicker
}`,...(k=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:k.source}}};var b,w,S;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A single-date picker with DateFormat set to DD/MM/YYYY. Click or focus the input and press the down arrow to open the calendar; the selected day is written back in that format.'
      }
    }
  },
  render: () => docsDatePicker('single', {
    DateFormat: 'DD/MM/YYYY',
    ShowTodayButton: false
  })
}`,...(S=(w=c.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var T,F,M;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Date range',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The Date Picker Range block: two clicks in the same calendar pick a start and an end date, and OnSelected returns SelectedStartDate and SelectedEndDate.'
      }
    }
  },
  args: {
    mode: 'range'
  },
  render: renderDatePicker
}`,...(M=(F=l.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var P,I,v;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'With time selection',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set TimeFormat to Time24hFormat (or Time12hFormat) to append an hour and minute spinner to the calendar. DateFormat stays date-only — the runtime adds the time part itself.'
      }
    }
  },
  render: () => docsDatePicker('single', {
    DateFormat: 'DD/MM/YYYY',
    ShowTodayButton: false,
    TimeFormat: '24',
    InitialDate: '2024-03-15 09:30:00'
  })
}`,...(v=(I=m.parameters)==null?void 0:I.docs)==null?void 0:v.source}}};var B,W,x;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Today button',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set ShowTodayButton to True to add a Today shortcut under the calendar that selects the current day and closes the picker.'
      }
    }
  },
  render: () => docsDatePicker('single', {
    DateFormat: 'DD/MM/YYYY',
    ShowTodayButton: true
  })
}`,...(x=(W=p.parameters)==null?void 0:W.docs)==null?void 0:x.source}}};var C,A,O,_,R;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    }
  },
  render: () => {
    const variants: Array<{
      label: string;
      mode: 'single' | 'range';
      configs: Record<string, unknown>;
    }> = [{
      label: 'single',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15'
      }
    }, {
      label: 'range',
      mode: 'range',
      configs: {
        InitialStartDate: '2024-03-08',
        InitialEndDate: '2024-03-19'
      }
    }, {
      label: 'week numbers',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15',
        ShowWeekNumbers: true
      }
    }, {
      // DateFormat must stay date-only: the provider appends ' - H:i' /
      // ' - h:i K' itself per TimeFormat (AbstractFlatpickrConfig._checkAltFormat).
      label: 'with time (24h)',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15 09:30:00',
        TimeFormat: '24'
      }
    }, {
      label: 'with time (12h)',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15 09:30:00',
        TimeFormat: '12'
      }
    }, {
      label: 'no today button',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15',
        ShowTodayButton: false
      }
    }, {
      // FirstWeekDay: 0 = Sunday (the board default is 1 = Monday)
      label: 'week starts Sunday',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15',
        FirstWeekDay: 0
      }
    }, {
      // DateFormat only changes the displayed value; InitialDate strings are
      // always parsed with the server date format (YYYY-MM-DD here).
      label: 'format DD/MM/YYYY',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15',
        DateFormat: 'DD/MM/YYYY'
      }
    }, {
      label: 'format MM/DD/YYYY',
      mode: 'single',
      configs: {
        InitialDate: '2024-03-15',
        DateFormat: 'MM/DD/YYYY'
      }
    }];
    const entries = variants.map(v => ({
      ...v,
      id: uid('datepicker')
    }));
    const board = labeledBoard(entries.map(({
      label,
      id,
      mode
    }) => ({
      label,
      html: \`<div style="width:340px;">\${datePickerMarkup(id, mode === 'range')}</div>\`
    })),
    // zoom 0.5: nine open calendars are a lot of surface — show the whole
    // grid at half size so it fits the canvas (and Chromatic snapshot).
    {
      direction: 'row',
      gap: 24,
      wrap: true,
      zoom: 0.5
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      const P = Patterns();
      for (const {
        id,
        mode,
        configs
      } of entries) {
        initDatePicker(id, mode, configs, register);
        P.DatePickerAPI.SetProviderConfigs(id, {
          inline: true
        });
      }
    });
  }
}`,...(O=(A=i.parameters)==null?void 0:A.docs)==null?void 0:O.source},description:{story:"Calendar rendered inline in every cell (flatpickr `inline: true`, injected via\r\nthe `SetProviderConfigs` extensibility API) — an open()-based approach does not\r\nwork for a board because each open steals focus and closes the previous one.\r\nDates are pinned to March 2024 through the `Initial*Date` configs so the\r\nvisible month — and therefore the Chromatic snapshot — never drifts.",...(R=(_=i.parameters)==null?void 0:_.docs)==null?void 0:R.description}}};const J=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:c,OpenStates:i,Playground:d,Range:l,TodayButton:p,WithTime:m,__namedExportsOrder:q,default:L},Symbol.toStringTag,{value:"Module"}));export{c as B,J as D,l as R,p as T,m as W};
