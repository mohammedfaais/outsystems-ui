import{u as d,r as w,o as D,P as U,c as y}from"./iframe-C-L5kejL.js";import{l as F}from"./showcase-CMObrgjk.js";const g="Choose a fruit",a=[{label:"Apple",value:"apple"},{label:"Banana",value:"banana"},{label:"Cherry",value:"cherry"}],K={title:"Patterns/Advanced/Dropdown Server Side",argTypes:{allowMultipleSelection:{control:"boolean",name:"AllowMultipleSelection",description:"Lets the user select more than one option."},isDisabled:{control:"boolean",name:"IsDisabled",description:"Renders the dropdown disabled."}},args:{allowMultipleSelection:!1,isDisabled:!1}};function Q(t){const s=t.closest(".osui-dropdown-serverside__balloon-content");return[...(s==null?void 0:s.children)??[]].filter(e=>e.classList.contains("osui-dropdown-serverside-item--is-selected")).map(e=>e.textContent.trim())}function G(t,s,e){t.querySelectorAll(".osui-dropdown-serverside-item").forEach(n=>n.addEventListener("click",()=>requestAnimationFrame(()=>{s.textContent=Q(n).join(", ")||e})))}function h(t,s){const e=a.map((n,r)=>`
            <div ${D(s[r])} class="osui-dropdown-serverside-item" tabindex="0">
                <div class="osui-dropdown-serverside-item__content">${n.label}</div>
            </div>`).join("");return`
        <div style="max-width: 280px; min-height: 320px;">
            <div ${D(t)} class="osui-dropdown-serverside">
                <div class="osui-dropdown-serverside__selected-values-wrapper" tabindex="0">
                    <div class="osui-dropdown-serverside__selected-values">
                        <span class="osui-dropdown-serverside__text">${g}</span>
                    </div>
                </div>
                <div class="osui-dropdown-serverside__balloon osui-balloon" data-uniqueid="${t}">
                    <div class="osui-dropdown-serverside__balloon-container">
                        <div class="osui-dropdown-serverside__balloon-search">
                            <input type="text" class="form-control" placeholder="Search…" />
                        </div>
                        <div class="osui-dropdown-serverside__balloon-content">${e}</div>
                        <div class="osui-dropdown-serverside__balloon-footer"></div>
                    </div>
                </div>
            </div>
        </div>`}function f(t,s,e,n,r=[]){const o=U();o.DropdownAPI.Create(t,"server-side","osui-components",y({AllowMultipleSelection:e.allowMultipleSelection,IsDisabled:e.isDisabled})),s.forEach((i,l)=>o.DropdownServerSideItemAPI.Create(i,y({ItemId:a[l].value,IsSelected:r.includes(a[l].value)}))),o.DropdownAPI.Initialize(t),s.forEach(i=>o.DropdownServerSideItemAPI.Initialize(i)),n(()=>{var i,l;s.forEach(c=>{var p,I;return(I=(p=o.DropdownServerSideItemAPI).Dispose)==null?void 0:I.call(p,c)}),(l=(i=o.DropdownAPI).Dispose)==null||l.call(i,t)})}const b={render:t=>{const s=d("dropdown-ss"),e=a.map(()=>d("dropdown-ss-item"));return w(h(s,e),(n,r)=>{f(s,e,t,r);const o=n.querySelector(".osui-dropdown-serverside__text");G(n,o,g)})}};function J(t){const s=d("dropdown-ss"),e=a.map(()=>d("dropdown-ss-item"));return w(h(s,e),(n,r)=>{f(s,e,t,r);const o=n.querySelector(".osui-dropdown-serverside__text");G(n,o,g)})}const S={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Single selection: the balloon holds a search input and one Dropdown Server Side Item per option; picking one fires its OnSelected event and closes the balloon."}}},render:()=>J({allowMultipleSelection:!1,isDisabled:!1})},v={tags:["docs-example"],name:"Multiple selection",parameters:{layout:"padded",docs:{description:{story:"AllowMultipleSelection set to True: the balloon stays open after each pick and every selected item keeps its highlight."}}},render:()=>J({allowMultipleSelection:!0,isDisabled:!1})},u={tags:["docs-example"],name:"Disabled state",parameters:{controls:{disable:!0},layout:"padded",docs:{description:{story:"IsDisabled set to True renders the trigger greyed out and the balloon never opens, next to the default enabled one."}}},render:()=>{const t=[{label:"enabled",isDisabled:!1},{label:"disabled",isDisabled:!0}].map(e=>({...e,id:d("dropdown-ss"),itemIds:a.map(()=>d("dropdown-ss-item"))})),s=F(t.map(({label:e,id:n,itemIds:r})=>({label:e,html:h(n,r)})),{direction:"row",wrap:!0});return w(s.outerHTML,(e,n)=>{for(const{id:r,itemIds:o,isDisabled:i}of t)f(r,o,{allowMultipleSelection:!1,isDisabled:i},n)})}},m={parameters:{controls:{disable:!0},chromatic:{delay:300}},render:()=>{const t=[{label:"single (one selected)",multiple:!1,selected:["banana"]},{label:"multiple (two selected)",multiple:!0,selected:["apple","cherry"]}].map(e=>({...e,id:d("dropdown-ss"),itemIds:a.map(()=>d("dropdown-ss-item"))})),s=F(t.map(({label:e,id:n,itemIds:r})=>({label:e,html:h(n,r)})),{direction:"row",wrap:!0});return w(s.outerHTML,(e,n)=>{const r=U();for(const{id:o,itemIds:i,multiple:l,selected:c}of t)f(o,i,{allowMultipleSelection:l,isDisabled:!1},n,c);for(const{id:o,selected:i}of t){const l=a.filter(p=>i.includes(p.value)).map(p=>p.label),c=e.querySelector(`[name="${o}"] .osui-dropdown-serverside__text`);c&&(c.textContent=l.join(", ")),r.DropdownAPI.Open(o)}})}},V=["Playground","BasicUsage","MultipleSelection","States","Selection"];var _,x,M;b.parameters={...b.parameters,docs:{...(_=b.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: args => {
    const id = uid('dropdown-ss');
    const itemIds = OPTIONS.map(() => uid('dropdown-ss-item'));
    return renderPattern(serverSideMarkup(id, itemIds), (root, register) => {
      initServerSide(id, itemIds, args, register);
      const textEl = root.querySelector('.osui-dropdown-serverside__text') as HTMLElement;
      mirrorSelectionToTrigger(root, textEl, PLACEHOLDER);
    });
  }
}`,...(M=(x=b.parameters)==null?void 0:x.docs)==null?void 0:M.source}}};var P,T,E;S.parameters={...S.parameters,docs:{...(P=S.parameters)==null?void 0:P.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Single selection: the balloon holds a search input and one Dropdown Server Side Item per option; picking one fires its OnSelected event and closes the balloon.'
      }
    }
  },
  render: () => docsServerSide({
    allowMultipleSelection: false,
    isDisabled: false
  })
}`,...(E=(T=S.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var O,A,L;v.parameters={...v.parameters,docs:{...(O=v.parameters)==null?void 0:O.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Multiple selection',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'AllowMultipleSelection set to True: the balloon stays open after each pick and every selected item keeps its highlight.'
      }
    }
  },
  render: () => docsServerSide({
    allowMultipleSelection: true,
    isDisabled: false
  })
}`,...(L=(A=v.parameters)==null?void 0:A.docs)==null?void 0:L.source}}};var k,C,B,q,H;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Disabled state',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded',
    docs: {
      description: {
        story: 'IsDisabled set to True renders the trigger greyed out and the balloon never opens, next to the default enabled one.'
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
      id: uid('dropdown-ss'),
      itemIds: OPTIONS.map(() => uid('dropdown-ss-item'))
    }));
    const board = labeledBoard(entries.map(({
      label,
      id,
      itemIds
    }) => ({
      label,
      html: serverSideMarkup(id, itemIds)
    })), {
      direction: 'row',
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        itemIds,
        isDisabled
      } of entries) {
        initServerSide(id, itemIds, {
          allowMultipleSelection: false,
          isDisabled
        }, register);
      }
    });
  }
}`,...(B=(C=u.parameters)==null?void 0:C.docs)==null?void 0:B.source},description:{story:"Enabled trigger next to the disabled (`IsDisabled: true`) one.",...(H=(q=u.parameters)==null?void 0:q.docs)==null?void 0:H.description}}};var $,j,N,R,z;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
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
      label: 'single (one selected)',
      multiple: false,
      selected: ['banana']
    }, {
      label: 'multiple (two selected)',
      multiple: true,
      selected: ['apple', 'cherry']
    }].map(v => ({
      ...v,
      id: uid('dropdown-ss'),
      itemIds: OPTIONS.map(() => uid('dropdown-ss-item'))
    }));
    const board = labeledBoard(entries.map(({
      label,
      id,
      itemIds
    }) => ({
      label,
      html: serverSideMarkup(id, itemIds)
    })), {
      direction: 'row',
      wrap: true
    });
    return renderPattern(board.outerHTML, (root, register) => {
      const P = Patterns();
      for (const {
        id,
        itemIds,
        multiple,
        selected
      } of entries) {
        initServerSide(id, itemIds, {
          allowMultipleSelection: multiple,
          isDisabled: false
        }, register, selected);
      }
      for (const {
        id,
        selected
      } of entries) {
        const labels = OPTIONS.filter(o => selected.includes(o.value)).map(o => o.label);
        const textEl = root.querySelector<HTMLElement>(\`[name="\${id}"] .osui-dropdown-serverside__text\`);
        if (textEl) textEl.textContent = labels.join(', ');
        P.DropdownAPI.Open(id);
      }
    });
  }
}`,...(N=(j=m.parameters)==null?void 0:j.docs)==null?void 0:N.source},description:{story:"Selection states: single mode with one option selected next to\r\n`AllowMultipleSelection` with two selected. The items are pre-selected via\r\ntheir `IsSelected` config, the trigger text mirrors the selection (the\r\nplatform's OnSelected action would do this), and the balloons are opened so\r\nthe `--is-selected` highlight is visible.",...(z=(R=m.parameters)==null?void 0:R.docs)==null?void 0:z.description}}};const Y=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:S,MultipleSelection:v,Playground:b,Selection:m,States:u,__namedExportsOrder:V,default:K},Symbol.toStringTag,{value:"Module"}));export{S as B,Y as D,v as M,u as S};
