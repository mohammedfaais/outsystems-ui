import{b as r}from"./iframe-C-L5kejL.js";import{e as k,u as b,c as a}from"./lowcode-DSD-55wB.js";const _={title:"Patterns/Content/Section",parameters:{docs:{description:{component:"Section (Group) — shipped: `.section-group` > `.section` (role=region) > `.section-title.dividers` + `.section-content`.\r\n\nControls mirror the low-code input parameters of the `Section` block:\r\n  UsePadding   → when False adds `padding-none` to `.section-content` (suppresses its top padding)\r\n  ExtendedClass → extra classes on `.section-group` root\r\nClass mappings from src/scss/04-patterns/02-content/_section.scss."}}}},n={args:{usePadding:!0,extendedClass:""},argTypes:{usePadding:b,extendedClass:k},render:({usePadding:e,extendedClass:t})=>r(`
            <div class="${a("section-group",t)}" style="max-width:480px;">
                <div class="section" role="region">
                    <div class="section-title dividers">Account settings</div>
                    <div class="${a("section-content",!e&&"padding-none")}">Grouped content sits under a section heading with a divider.</div>
                </div>
            </div>`)},f="display:flex;justify-content:center;width:100%;",o={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded"},render:()=>r(`<div style="${f}"><div class="section-group" style="max-width:480px;width:100%;">
                <div class="section" role="region">
                    <div class="section-title dividers">Account settings</div>
                    <div class="section-content">Grouped content sits under a section heading with a divider.</div>
                </div>
            </div></div>`)},d={tags:["docs-example"],name:"Sticky group",parameters:{layout:"padded"},render:()=>r(`<div style="${f}"><div style="max-width:480px;width:100%;height:280px;--section-top-position:0px;padding:0 16px;">
                <div class="section-group is--sticky">
                    ${i("Profile",6)}
                    ${i("Notifications",6)}
                    ${i("Privacy",6)}
                </div>
            </div></div>`)};function i(e,t){const C=Array.from({length:t},(T,A)=>`<p>${e} content line ${A+1}.</p>`).join("");return`
        <div class="section" role="region">
            <div class="section-title dividers">${e}</div>
            <div class="section-content">${C}</div>
        </div>`}const s={args:{isSticky:!0,extendedClass:""},argTypes:{isSticky:{name:"IsSticky",control:"boolean",description:"Section titles stick while their section scrolls."},extendedClass:k},render:({isSticky:e,extendedClass:t})=>r(`
            <div style="max-width:480px; height:280px; --section-top-position: 0px; padding: 0 16px;">
                <div class="${a("section-group",e&&"is--sticky",t)}">
                    ${i("Profile",6)}
                    ${i("Notifications",6)}
                    ${i("Privacy",6)}
                </div>
            </div>`)},G=["Playground","BasicUsage","StickyGroup","Group"];var c,p,l;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    usePadding: true,
    extendedClass: ''
  },
  argTypes: {
    usePadding: usePaddingArgType,
    extendedClass: extendedClassArgType
  },
  render: ({
    usePadding,
    extendedClass
  }) => renderStatic(\`
            <div class="\${cls('section-group', extendedClass)}" style="max-width:480px;">
                <div class="section" role="region">
                    <div class="section-title dividers">Account settings</div>
                    <div class="\${cls('section-content', !usePadding && 'padding-none')}">Grouped content sits under a section heading with a divider.</div>
                </div>
            </div>\`)
}`,...(l=(p=n.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var g,u,v;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="\${DEMO_WRAP}"><div class="section-group" style="max-width:480px;width:100%;">
                <div class="section" role="region">
                    <div class="section-title dividers">Account settings</div>
                    <div class="section-content">Grouped content sits under a section heading with a divider.</div>
                </div>
            </div></div>\`)
}`,...(v=(u=o.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var y,m,x;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Sticky group',
  parameters: {
    layout: 'padded'
  },
  render: () => renderStatic(\`<div style="\${DEMO_WRAP}"><div style="max-width:480px;width:100%;height:280px;--section-top-position:0px;padding:0 16px;">
                <div class="section-group is--sticky">
                    \${groupSection('Profile', 6)}
                    \${groupSection('Notifications', 6)}
                    \${groupSection('Privacy', 6)}
                </div>
            </div></div>\`)
}`,...(x=(m=d.parameters)==null?void 0:m.docs)==null?void 0:x.source}}};var h,S,$,P,w;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    isSticky: true,
    extendedClass: ''
  },
  argTypes: {
    isSticky: {
      name: 'IsSticky',
      control: 'boolean',
      description: 'Section titles stick while their section scrolls.'
    },
    extendedClass: extendedClassArgType
  },
  render: ({
    isSticky,
    extendedClass
  }) => renderStatic(\`
            <div style="max-width:480px; height:280px; --section-top-position: 0px; padding: 0 16px;">
                <div class="\${cls('section-group', isSticky && 'is--sticky', extendedClass)}">
                    \${groupSection('Profile', 6)}
                    \${groupSection('Notifications', 6)}
                    \${groupSection('Privacy', 6)}
                </div>
            </div>\`)
}`,...($=(S=s.parameters)==null?void 0:S.docs)==null?void 0:$.source},description:{story:"Section Group — several Sections in one `.section-group`. With `is--sticky`\r\neach `.section-title` sticks below `--section-top-position` while its\r\nsection scrolls (the var is set by the layout at runtime; the demo box pins\r\nit to 0). Scroll inside the box to see the titles take over.",...(w=(P=s.parameters)==null?void 0:P.docs)==null?void 0:w.description}}};const E=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:o,Group:s,Playground:n,StickyGroup:d,__namedExportsOrder:G,default:_},Symbol.toStringTag,{value:"Module"}));export{o as B,E as S,d as a};
