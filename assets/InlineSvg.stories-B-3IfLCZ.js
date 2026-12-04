import{u as a,r as c,o as l,P as f,c as w}from"./iframe-C-L5kejL.js";import{l as I}from"./showcase-CMObrgjk.js";const _='<svg viewBox="0 0 24 24" width="64" height="64"><path fill="currentColor" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z"/></svg>',T='<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8"/><path d="M12 12v9"/><path d="m8.5 15.5 3.5-3.5 3.5 3.5"/></svg>',b={title:"Patterns/Utilities/Inline SVG",argTypes:{svgCode:{control:"text",name:"SVGCode",description:"SVG markup code, that is going to be appended on the HTML."}},args:{svgCode:_}};function u(e,n,t){const o=f();o.InlineSvgAPI.Create(e,w({SVGCode:n})),o.InlineSvgAPI.Initialize(e),t(()=>{var s,g;return(g=(s=o.InlineSvgAPI).Dispose)==null?void 0:g.call(s,e)})}const r={render:e=>{const n=a("inline-svg"),t=`<div ${l(n)} class="osui-inline-svg" style="color:#f5a623;"></div>`;return c(t,(o,s)=>u(n,e.svgCode,s))}},i={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:'The <code>SVGCode</code> markup is injected inside <code>.osui-inline-svg</code>. Because the path uses <code>fill="currentColor"</code>, the icon takes the surrounding text colour.'}}},render:()=>{const e=a("inline-svg");return c(`<div ${l(e)} class="osui-inline-svg"></div>`,(n,t)=>u(e,_,t))}},d={tags:["docs-example"],name:"Themed with utility classes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"The same stroke icon recoloured with <code>text-*</code> utility classes passed through <code>ExtendedClass</code> — the SVG inherits <code>currentColor</code>, which an <code>&lt;img&gt;</code> never could."}}},render:()=>{const e=["text-primary","text-success","text-error","text-neutral-6"].map(t=>({extendedClass:t,id:a("inline-svg")})),n=I(e.map(({extendedClass:t,id:o})=>({label:t,html:`<div ${l(o)} class="osui-inline-svg ${t}"></div>`})),{direction:"row",gap:32,wrap:!0});return c(n.outerHTML,(t,o)=>{for(const{id:s}of e)u(s,T,o)})}},G=["Playground","BasicUsage","ThemedColors"];var p,m,v;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: args => {
    const id = uid('inline-svg');
    const template = \`<div \${osuiRoot(id)} class="osui-inline-svg" style="color:#f5a623;"></div>\`;
    return renderPattern(template, (_root, register) => initInlineSvg(id, args.svgCode, register));
  }
}`,...(v=(m=r.parameters)==null?void 0:m.docs)==null?void 0:v.source}}};var h,S,x;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The <code>SVGCode</code> markup is injected inside <code>.osui-inline-svg</code>. Because the path uses <code>fill="currentColor"</code>, the icon takes the surrounding text colour.'
      }
    }
  },
  render: () => {
    const id = uid('inline-svg');
    return renderPattern(\`<div \${osuiRoot(id)} class="osui-inline-svg"></div>\`, (_root, register) => initInlineSvg(id, SAMPLE_SVG, register));
  }
}`,...(x=(S=i.parameters)==null?void 0:S.docs)==null?void 0:x.source}}};var C,y,P;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Themed with utility classes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'The same stroke icon recoloured with <code>text-*</code> utility classes passed through <code>ExtendedClass</code> — the SVG inherits <code>currentColor</code>, which an <code>&lt;img&gt;</code> never could.'
      }
    }
  },
  render: () => {
    const entries = ['text-primary', 'text-success', 'text-error', 'text-neutral-6'].map(extendedClass => ({
      extendedClass,
      id: uid('inline-svg')
    }));
    const board = labeledBoard(entries.map(({
      extendedClass,
      id
    }) => ({
      label: extendedClass,
      html: \`<div \${osuiRoot(id)} class="osui-inline-svg \${extendedClass}"></div>\`
    })), {
      direction: 'row',
      gap: 32,
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id
      } of entries) {
        initInlineSvg(id, CLOUD_UPLOAD_SVG, register);
      }
    });
  }
}`,...(P=(y=d.parameters)==null?void 0:y.docs)==null?void 0:P.source}}};const B=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:i,Playground:r,ThemedColors:d,__namedExportsOrder:G,default:b},Symbol.toStringTag,{value:"Module"}));export{i as B,B as I,d as T};
