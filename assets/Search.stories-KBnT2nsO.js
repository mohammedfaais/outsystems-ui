import{u as A,b as B,r as H,a as O,o as R}from"./iframe-C-L5kejL.js";import{e as M}from"./lowcode-DSD-55wB.js";const z={title:"Patterns/Interaction/Search",parameters:{docs:{description:{component:"Search — a lightweight wrapper; its build() is a no-op stub, the markup is the search input itself.\r\n\nThe icon is painted by `.osui-search .osui-search__input > span::after` (ODC) and by a\r\nbackground image on `.osui-search__input input` (O11), so the Input widget has to sit in\r\nthat span. Hover is the input widget's `:hover` border (`--osui-input-hover-border-color`).\r\n\nControls mirror the low-code input parameters of the `Search` block:\r\n  ExtendedClass → extra classes on the `.osui-search` root (applied by the pattern at build)"}}}};function P(t,a="",e=""){const n=a?` value="${a}"`:"",r=e?` data-pseudo="${e}"`:"";return`
        <div ${R(t)} class="osui-search"${r} style="width:280px;">
            <div class="osui-search__input">
                <span class="input-text">
                    <input class="form-control" type="search" placeholder="Search…" data-input${n} />
                </span>
            </div>
        </div>`}function i(t="",a=""){const e=A("search");return H(P(e,t),(n,r)=>O("SearchAPI",e,{ExtendedClass:a},r))}const s={args:{extendedClass:""},argTypes:{extendedClass:M},render:({extendedClass:t})=>i("",t)},d={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"The Search block wraps an Input widget and paints the magnifying-glass icon inside it. Bind the Input to a text variable and filter on its OnChange."}}},render:()=>i()},c={tags:["docs-example"],name:"Pre-filled value",parameters:{layout:"padded",docs:{description:{story:"When the bound variable already holds a term, the Input renders it next to the icon — the pattern adds no state class of its own, so the filled look is the Input widget’s."}}},render:()=>i("Quarterly invoices")},l={tags:["docs-example"],name:"Round shape",parameters:{layout:"padded",docs:{description:{story:"Set ExtendedClass to `shape-round` to apply the round border-radius profile to the search field, the usual look for a header search."}}},render:()=>i("","shape-round")},o={parameters:{controls:{disable:!0},pseudo:{hover:['[data-pseudo="search-hover"] .form-control[data-input]'],focus:['[data-pseudo="search-active"] .form-control[data-input]']}},render:()=>{const t=[{label:"Default"},{label:"With text, unfocused",value:"Invoices"},{label:"Hovered",pseudo:"search-hover"},{label:"Active",pseudo:"search-active"}],a=document.createElement("style");a.textContent=`
            [data-pseudo="search-hover"] .form-control[data-input] {
                border-color: var(--osui-input-hover-border-color);
            }
            [data-pseudo="search-active"] .form-control[data-input] {
                border-color: var(--osui-input-focus-border-color);
                box-shadow: 0 0 0 var(--token-border-size-050, 2px) var(--osui-input-focus-ring-color);
                outline: none;
            }`;const e=document.createElement("div");e.style.cssText="align-items:flex-start;display:flex;flex-wrap:wrap;gap:32px 48px;",e.append(a);for(const n of t){const r=document.createElement("div"),p=document.createElement("div");p.textContent=n.label,p.style.cssText="color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;",r.append(p),r.insertAdjacentHTML("beforeend",P(A("search"),n.value??"",n.pseudo??"")),e.append(r)}return B(e.outerHTML)}},W=["Playground","BasicUsage","PrefilledValue","RoundShape","States"];var u,h,m;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    extendedClass: ''
  },
  argTypes: {
    extendedClass: extendedClassArgType
  },
  render: ({
    extendedClass
  }) => renderSearch('', extendedClass)
}`,...(m=(h=s.parameters)==null?void 0:h.docs)==null?void 0:m.source}}};var f,b,v;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The Search block wraps an Input widget and paints the magnifying-glass icon inside it. Bind the Input to a text variable and filter on its OnChange.'
      }
    }
  },
  render: () => renderSearch()
}`,...(v=(b=d.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var g,x,y;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Pre-filled value',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'When the bound variable already holds a term, the Input renders it next to the icon — the pattern adds no state class of its own, so the filled look is the Input widget’s.'
      }
    }
  },
  render: () => renderSearch('Quarterly invoices')
}`,...(y=(x=c.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var S,w,C;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Round shape',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Set ExtendedClass to \`shape-round\` to apply the round border-radius profile to the search field, the usual look for a header search.'
      }
    }
  },
  render: () => renderSearch('', 'shape-round')
}`,...(C=(w=l.parameters)==null?void 0:w.docs)==null?void 0:C.source}}};var T,k,I,E,_;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    pseudo: {
      hover: ['[data-pseudo="search-hover"] .form-control[data-input]'],
      focus: ['[data-pseudo="search-active"] .form-control[data-input]']
    }
  },
  render: () => {
    const cells: ReadonlyArray<{
      label: string;
      value?: string;
      pseudo?: string;
    }> = [{
      label: 'Default'
    }, {
      label: 'With text, unfocused',
      value: 'Invoices'
    }, {
      label: 'Hovered',
      pseudo: 'search-hover'
    }, {
      label: 'Active',
      pseudo: 'search-active'
    }];
    // Built in the DOM, not a template literal, so the docs skeleton stays the single field.
    const style = document.createElement('style');
    style.textContent = \`
            [data-pseudo="search-hover"] .form-control[data-input] {
                border-color: var(--osui-input-hover-border-color);
            }
            [data-pseudo="search-active"] .form-control[data-input] {
                border-color: var(--osui-input-focus-border-color);
                box-shadow: 0 0 0 var(--token-border-size-050, 2px) var(--osui-input-focus-ring-color);
                outline: none;
            }\`;
    const board = document.createElement('div');
    board.style.cssText = 'align-items:flex-start;display:flex;flex-wrap:wrap;gap:32px 48px;';
    board.append(style);
    for (const cell of cells) {
      const item = document.createElement('div');
      const label = document.createElement('div');
      label.textContent = cell.label;
      label.style.cssText = 'color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;';
      item.append(label);
      item.insertAdjacentHTML('beforeend', searchField(uid('search'), cell.value ?? '', cell.pseudo ?? ''));
      board.append(item);
    }
    return renderStatic(board.outerHTML);
  }
}`,...(I=(k=o.parameters)==null?void 0:k.docs)==null?void 0:I.source},description:{story:`Resting, filled-and-blurred, hovered, and clicked (focused), side by side.\r

Hover and the clicked focus ring are forced, because a static gallery can't hold a\r
pointer or a caret and Chromatic can't either. The pseudo-states addon rewrites\r
\`:hover\` / \`:focus\` in the compiled CSS, and the story also sets those looks from\r
the same \`--osui-input-*\` variables the input widget's rules read.\r
"With text, unfocused" is a value with no focus: Search adds no class of its own.`,...(_=(E=o.parameters)==null?void 0:E.docs)==null?void 0:_.description}}};const D=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:d,Playground:s,PrefilledValue:c,RoundShape:l,States:o,__namedExportsOrder:W,default:z},Symbol.toStringTag,{value:"Module"}));export{d as B,c as P,l as R,D as S};
