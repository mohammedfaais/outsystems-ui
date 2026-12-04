import{u,r as m}from"./iframe-C-L5kejL.js";import{d as b,i as g,p as N}from"./dropdown-CXmfKHch.js";import{l as R}from"./showcase-CMObrgjk.js";const V={title:"Patterns/Interaction/Dropdown",argTypes:{allowMultipleSelection:{control:"boolean",name:"OptionalConfigs.AllowMultipleSelection",description:"Lets the user select more than one option."},isDisabled:{control:"boolean",name:"OptionalConfigs.IsDisabled",description:"Renders the dropdown disabled."}},args:{allowMultipleSelection:!1,isDisabled:!1}},l={render:o=>{const n=u("dropdown");return m(b(n,"search"),(t,e)=>g(n,"search",{AllowMultipleSelection:o.allowMultipleSelection,IsDisabled:o.isDisabled},e))}},q=[{label:"Design",value:"design"},{label:"Engineering",value:"engineering"},{label:"Marketing",value:"marketing"},{label:"Sales",value:"sales"},{label:"Support",value:"support"}];function h(o){const n=u("dropdown");return m(b(n,"search"),(t,e)=>g(n,"search",{OptionsList:q,Prompt:"Assign to a team",...o},e))}const d={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Single selection with the default search box: open the control, type to filter the OptionsList, pick one option and the dropbox closes."}}},render:()=>h({})},p={tags:["docs-example"],name:"Multiple selection",parameters:{layout:"padded",docs:{description:{story:"OptionalConfigs.AllowMultipleSelection set to True: every option gets a checkbox, the dropbox stays open while the user picks, and the control summarises the count once more than one option is selected."}}},render:()=>h({AllowMultipleSelection:!0})},c={tags:["docs-example"],name:"Starting selection",parameters:{layout:"padded",docs:{description:{story:"StartingSelection pre-selects an option when the dropdown is built, so the control opens with a value instead of the Prompt."}}},render:()=>h({StartingSelection:[{label:"Engineering",value:"engineering"}]})},a={tags:["docs-example"],name:"Disabled state",parameters:{controls:{disable:!0},layout:"padded",docs:{description:{story:"OptionalConfigs.IsDisabled set to True renders the control greyed out and non-interactive, next to the default enabled one."}}},render:()=>{const o=[{label:"enabled",isDisabled:!1},{label:"disabled",isDisabled:!0}].map(t=>({...t,id:u("dropdown")})),n=R(o.map(({label:t,id:e})=>({label:t,html:`<div style="width:280px;">${b(e,"search")}</div>`})),{direction:"row",wrap:!0});return m(n.outerHTML,(t,e)=>{for(const{id:i,isDisabled:r}of o)g(i,"search",{IsDisabled:r},e)})}},s={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const n=[{label:"open",open:!0,configs:{}},{label:"one selected",open:!1,configs:{StartingSelection:[{label:"Banana",value:"banana"}]}},{label:"multiple options (open)",open:!0,configs:{AllowMultipleSelection:!0}},{label:"multiple selected",open:!1,configs:{AllowMultipleSelection:!0,StartingSelection:[{label:"Apple",value:"apple"},{label:"Cherry",value:"cherry"}]}}].map(e=>({...e,id:u("dropdown")})),t=R(n.map(({label:e,id:i,open:r})=>({label:e,html:`<div style="width:280px;${r?"height:260px;":""}">${b(i,"search")}</div>`})),{direction:"row",gap:24,wrap:!0});return m(t.outerHTML,(e,i)=>{for(const{id:r,open:U,configs:z}of n)g(r,"search",z,i),U&&N(r)})}},F=["Playground","BasicUsage","MultipleSelection","StartingSelection","States","SelectionStates"];var w,S,f;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: args => {
    const id = uid('dropdown');
    return renderPattern(dropdownMarkup(id, 'search'), (_root, register) => initDropdown(id, 'search', {
      AllowMultipleSelection: args.allowMultipleSelection,
      IsDisabled: args.isDisabled
    }, register));
  }
}`,...(f=(S=l.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var y,v,D;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Single selection with the default search box: open the control, type to filter the OptionsList, pick one option and the dropbox closes.'
      }
    }
  },
  render: () => docsDropdown({})
}`,...(D=(v=d.parameters)==null?void 0:v.docs)==null?void 0:D.source}}};var M,x,O;p.parameters={...p.parameters,docs:{...(M=p.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Multiple selection',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'OptionalConfigs.AllowMultipleSelection set to True: every option gets a checkbox, the dropbox stays open while the user picks, and the control summarises the count once more than one option is selected.'
      }
    }
  },
  render: () => docsDropdown({
    AllowMultipleSelection: true
  })
}`,...(O=(x=p.parameters)==null?void 0:x.docs)==null?void 0:O.source}}};var A,k,_;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Starting selection',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'StartingSelection pre-selects an option when the dropdown is built, so the control opens with a value instead of the Prompt.'
      }
    }
  },
  render: () => docsDropdown({
    StartingSelection: [{
      label: 'Engineering',
      value: 'engineering'
    }]
  })
}`,...(_=(k=c.parameters)==null?void 0:k.docs)==null?void 0:_.source}}};var P,T,B,I,C;a.parameters={...a.parameters,docs:{...(P=a.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Disabled state',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded',
    docs: {
      description: {
        story: 'OptionalConfigs.IsDisabled set to True renders the control greyed out and non-interactive, next to the default enabled one.'
      }
    }
  },
  render: () => {
    const entries = [{
      label: 'enabled',
      isDisabled: false
    }, {
      label: 'disabled',
      isDisabled: true
    }].map(v => ({
      ...v,
      id: uid('dropdown')
    }));
    const board = labeledBoard(entries.map(({
      label,
      id
    }) => ({
      label,
      html: \`<div style="width:280px;">\${dropdownMarkup(id, 'search')}</div>\`
    })), {
      direction: 'row',
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        isDisabled
      } of entries) {
        initDropdown(id, 'search', {
          IsDisabled: isDisabled
        }, register);
      }
    });
  }
}`,...(B=(T=a.parameters)==null?void 0:T.docs)==null?void 0:B.source},description:{story:"Enabled next to disabled (`IsDisabled: true`).",...(C=(I=a.parameters)==null?void 0:I.docs)==null?void 0:C.description}}};var L,E,$,H,j;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
      open: boolean;
      configs: Record<string, unknown>;
    }> = [{
      label: 'open',
      open: true,
      configs: {}
    }, {
      label: 'one selected',
      open: false,
      configs: {
        StartingSelection: [{
          label: 'Banana',
          value: 'banana'
        }]
      }
    }, {
      label: 'multiple options (open)',
      open: true,
      configs: {
        AllowMultipleSelection: true
      }
    }, {
      label: 'multiple selected',
      open: false,
      configs: {
        AllowMultipleSelection: true,
        StartingSelection: [{
          label: 'Apple',
          value: 'apple'
        }, {
          label: 'Cherry',
          value: 'cherry'
        }]
      }
    }];
    const entries = variants.map(v => ({
      ...v,
      id: uid('dropdown')
    }));
    const board = labeledBoard(entries.map(({
      label,
      id,
      open
    }) => ({
      label,
      html: \`<div style="width:280px;\${open ? 'height:260px;' : ''}">\${dropdownMarkup(id, 'search')}</div>\`
    })), {
      direction: 'row',
      gap: 24,
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        open,
        configs
      } of entries) {
        initDropdown(id, 'search', configs, register);
        if (open) {
          pinDropdownOpen(id);
        }
      }
    });
  }
}`,...($=(E=s.parameters)==null?void 0:E.docs)==null?void 0:$.source},description:{story:'The selection states: dropbox pinned open (single), one option selected,\r\nmulti-select open (checkboxes), and multi-select with several selected\r\n("2 options selected"). Open cells use VirtualSelect `keepAlwaysOpen` via\r\n`SetProviderConfigs` (see `pinDropdownOpen`).',...(j=(H=s.parameters)==null?void 0:H.docs)==null?void 0:j.description}}};const Q=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:d,MultipleSelection:p,Playground:l,SelectionStates:s,StartingSelection:c,States:a,__namedExportsOrder:F,default:V},Symbol.toStringTag,{value:"Module"}));export{d as B,Q as D,p as M,c as S,a};
