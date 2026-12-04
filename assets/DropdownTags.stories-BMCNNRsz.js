import{u as p,r as c}from"./iframe-C-L5kejL.js";import{d as u,i as g,p as $}from"./dropdown-CXmfKHch.js";import{l as C}from"./showcase-CMObrgjk.js";const H={title:"Patterns/Interaction/Dropdown Tags",argTypes:{isDisabled:{control:"boolean",name:"OptionalConfigs.IsDisabled",description:"Renders the dropdown disabled."}},args:{isDisabled:!1}},N=[{label:"Apple",value:"apple"},{label:"Banana",value:"banana"}],d={render:n=>{const t=p("dropdown-tags");return c(u(t,"tags"),(o,e)=>g(t,"tags",{IsDisabled:n.isDisabled},e))}},U=[{label:"Accessibility",value:"a11y"},{label:"Design systems",value:"design-systems"},{label:"Prototyping",value:"prototyping"},{label:"User research",value:"user-research"},{label:"Visual design",value:"visual-design"}];function E(n){const t=p("dropdown-tags");return c(u(t,"tags"),(o,e)=>g(t,"tags",{OptionsList:U,Prompt:"Add skills",...n},e))}const i={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Always multi-select: tick options in the dropbox and each one becomes a chip in the control, removable from its own clear button."}}},render:()=>E({})},l={tags:["docs-example"],name:"Starting selection",parameters:{layout:"padded",docs:{description:{story:"StartingSelection pre-selects options when the dropdown is built, so the control opens with chips instead of the Prompt."}}},render:()=>E({StartingSelection:[{label:"Accessibility",value:"a11y"},{label:"Prototyping",value:"prototyping"}]})},s={tags:["docs-example"],name:"Disabled state",parameters:{controls:{disable:!0},layout:"padded",docs:{description:{story:"OptionalConfigs.IsDisabled set to True renders the control greyed out and non-interactive, next to the default enabled one."}}},render:()=>{const n=[{label:"enabled",isDisabled:!1},{label:"disabled",isDisabled:!0}].map(o=>({...o,id:p("dropdown-tags")})),t=C(n.map(({label:o,id:e})=>({label:o,html:`<div style="width:280px;">${u(e,"tags")}</div>`})),{direction:"row",wrap:!0});return c(t.outerHTML,(o,e)=>{for(const{id:r,isDisabled:b}of n)g(r,"tags",{IsDisabled:b},e)})}},a={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const n=[{label:"open (2 selected)",open:!0,id:p("dropdown-tags")},{label:"selected",open:!1,id:p("dropdown-tags")}],t=C(n.map(({label:o,id:e,open:r})=>({label:o,html:`<div style="width:280px;${r?"height:280px;":""}">${u(e,"tags")}</div>`})),{direction:"row",gap:24,wrap:!0});return c(t.outerHTML,(o,e)=>{for(const{id:r,open:b}of n)g(r,"tags",{StartingSelection:N},e),b&&$(r)})}},j=["Playground","BasicUsage","StartingSelection","States","OpenAndSelected"];var m,w,h;d.parameters={...d.parameters,docs:{...(m=d.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: args => {
    const id = uid('dropdown-tags');
    return renderPattern(dropdownMarkup(id, 'tags'), (_root, register) => initDropdown(id, 'tags', {
      IsDisabled: args.isDisabled
    }, register));
  }
}`,...(h=(w=d.parameters)==null?void 0:w.docs)==null?void 0:h.source}}};var y,S,D;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Always multi-select: tick options in the dropbox and each one becomes a chip in the control, removable from its own clear button.'
      }
    }
  },
  render: () => docsDropdownTags({})
}`,...(D=(S=i.parameters)==null?void 0:S.docs)==null?void 0:D.source}}};var f,v,x;l.parameters={...l.parameters,docs:{...(f=l.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Starting selection',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'StartingSelection pre-selects options when the dropdown is built, so the control opens with chips instead of the Prompt.'
      }
    }
  },
  render: () => docsDropdownTags({
    StartingSelection: [{
      label: 'Accessibility',
      value: 'a11y'
    }, {
      label: 'Prototyping',
      value: 'prototyping'
    }]
  })
}`,...(x=(v=l.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var T,O,P,_,I;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
      id: uid('dropdown-tags')
    }));
    const board = labeledBoard(entries.map(({
      label,
      id
    }) => ({
      label,
      html: \`<div style="width:280px;">\${dropdownMarkup(id, 'tags')}</div>\`
    })), {
      direction: 'row',
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        isDisabled
      } of entries) {
        initDropdown(id, 'tags', {
          IsDisabled: isDisabled
        }, register);
      }
    });
  }
}`,...(P=(O=s.parameters)==null?void 0:O.docs)==null?void 0:P.source},description:{story:"Enabled next to disabled (`IsDisabled: true`).",...(I=(_=s.parameters)==null?void 0:_.docs)==null?void 0:I.description}}};var A,k,B,L,M;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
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
      label: 'open (2 selected)',
      open: true,
      id: uid('dropdown-tags')
    }, {
      label: 'selected',
      open: false,
      id: uid('dropdown-tags')
    }];
    const board = labeledBoard(entries.map(({
      label,
      id,
      open
    }) => ({
      label,
      html: \`<div style="width:280px;\${open ? 'height:280px;' : ''}">\${dropdownMarkup(id, 'tags')}</div>\`
    })), {
      direction: 'row',
      gap: 24,
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        open
      } of entries) {
        initDropdown(id, 'tags', {
          StartingSelection: TAGS_SELECTION
        }, register);
        if (open) {
          pinDropdownOpen(id);
        }
      }
    });
  }
}`,...(B=(k=a.parameters)==null?void 0:k.docs)==null?void 0:B.source},description:{story:"Tags opened and tags selected: the dropbox pinned open with two options\r\nticked (chips + checked list), and the closed control showing the selection\r\nas chips. Open cell uses VirtualSelect `keepAlwaysOpen` via\r\n`SetProviderConfigs` (see `pinDropdownOpen`).",...(M=(L=a.parameters)==null?void 0:L.docs)==null?void 0:M.description}}};const K=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:i,OpenAndSelected:a,Playground:d,StartingSelection:l,States:s,__namedExportsOrder:j,default:H},Symbol.toStringTag,{value:"Module"}));export{i as B,K as D,l as S,s as a};
