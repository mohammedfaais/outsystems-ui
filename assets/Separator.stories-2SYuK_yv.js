import{b as n}from"./iframe-C-L5kejL.js";import{e as N,C as R,S as V,c as i}from"./lowcode-DSD-55wB.js";import{l as c,S as A}from"./showcase-CMObrgjk.js";const F={title:"Patterns/Utilities/Separator",argTypes:{isVertical:{name:"IsVertical",control:"boolean",description:"Set the orientation of the Separator. When true it renders as a vertical rule."},space:{name:"Space",control:"select",options:V,description:"Space around the Separator — padding on the block axis when horizontal, on the inline axis when vertical."},color:{name:"Color",control:"select",options:R,description:"Color of the Separator. Empty falls back to the neutral border colour from the SCSS."},extendedClass:N},args:{isVertical:!1,space:"base",color:"",extendedClass:""}};function p(e,a){const l=i("separator","separator-horizontal",a&&`background-${a}`);return`
        <div style="width:220px;">
            <div>Above</div>
            <div class="${i(`padding-top-${e}`,`padding-bottom-${e}`)}"><div class="${l}"></div></div>
            <div>Below</div>
        </div>`}const s={render:({isVertical:e,space:a,color:l,extendedClass:I})=>{const h=i("separator",e?"separator-vertical":"separator-horizontal",l&&`background-${l}`,I);if(e){const M=i("separator-wrapper","full-height",`padding-right-${a}`,`padding-left-${a}`);return n(`
                <div style="display: flex; align-items: center; height: 64px; max-width: 420px;">
                    <span>Left content</span>
                    <div class="${M}">
                        <div class="${h}"></div>
                    </div>
                    <span>Right content</span>
                </div>`)}const E=i(`padding-top-${a}`,`padding-bottom-${a}`);return n(`
            <div style="max-width: 420px;">
                <p>Content above the separator.</p>
                <div class="${E}">
                    <div class="${h}"></div>
                </div>
                <p>Content below the separator.</p>
            </div>`)}},d={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"The defaults from Studio: horizontal (<code>IsVertical</code> False), <code>Space</code> Base above and below, <code>Color</code> Neutral4 → <code>.background-neutral-4</code> on the rule."}}},render:()=>n(`
            <div style="max-width: 420px;">
                <p>Content above the separator.</p>
                <div class="padding-top-base padding-bottom-base">
                    <div class="separator separator-horizontal background-neutral-4"></div>
                </div>
                <p>Content below the separator.</p>
            </div>`)},r={tags:["docs-example"],name:"Orientation",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>IsVertical</code> False renders <code>.separator-horizontal</code>; True renders <code>.separator-vertical</code> inside a <code>.separator-wrapper.full-height</code> that stretches to the flex row."}}},render:()=>n(c([{label:"horizontal",html:p("base","")},{label:"vertical",html:`
                            <div style="display:flex;align-items:center;height:64px;">
                                <span>Left</span>
                                <div class="separator-wrapper full-height padding-right-base padding-left-base">
                                    <div class="separator separator-vertical"></div>
                                </div>
                                <span>Right</span>
                            </div>`}],{direction:"row",gap:48}).outerHTML)},o={tags:["docs-example"],name:"Colors",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"Every <code>Color</code> record as a <code>background-*</code> class on the rule; the first cell has no class and shows the SCSS neutral border default."}}},render:()=>n(c(["",...A].map(e=>({label:e||"default",html:p("s",e)})),{direction:"row",wrap:!0}).outerHTML)},t={tags:["docs-example"],name:"Spaces",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>Space</code> from None to XXLarge as <code>padding-top-*</code> / <code>padding-bottom-*</code> on the wrapper around a horizontal rule."}}},render:()=>n(c(V.map(e=>({label:e,html:p(e,"")})),{direction:"row",gap:24,wrap:!0}).outerHTML)},X=["Playground","BasicUsage","Orientation","Colors","Spaces"];var u,m,g;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: ({
    isVertical,
    space,
    color,
    extendedClass
  }) => {
    const separator = cls('separator', isVertical ? 'separator-vertical' : 'separator-horizontal', color && \`background-\${color}\`, extendedClass);
    if (isVertical) {
      const wrapper = cls('separator-wrapper', 'full-height', \`padding-right-\${space}\`, \`padding-left-\${space}\`);
      return renderStatic(\`
                <div style="display: flex; align-items: center; height: 64px; max-width: 420px;">
                    <span>Left content</span>
                    <div class="\${wrapper}">
                        <div class="\${separator}"></div>
                    </div>
                    <span>Right content</span>
                </div>\`);
    }
    const wrapper = cls(\`padding-top-\${space}\`, \`padding-bottom-\${space}\`);
    return renderStatic(\`
            <div style="max-width: 420px;">
                <p>Content above the separator.</p>
                <div class="\${wrapper}">
                    <div class="\${separator}"></div>
                </div>
                <p>Content below the separator.</p>
            </div>\`);
  }
}`,...(g=(m=s.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};var v,b,S;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'The defaults from Studio: horizontal (<code>IsVertical</code> False), <code>Space</code> Base above and below, <code>Color</code> Neutral4 → <code>.background-neutral-4</code> on the rule.'
      }
    }
  },
  render: () => renderStatic(\`
            <div style="max-width: 420px;">
                <p>Content above the separator.</p>
                <div class="padding-top-base padding-bottom-base">
                    <div class="separator separator-horizontal background-neutral-4"></div>
                </div>
                <p>Content below the separator.</p>
            </div>\`)
}`,...(S=(b=d.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};var f,w,y,x,C;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Orientation',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>IsVertical</code> False renders <code>.separator-horizontal</code>; True renders <code>.separator-vertical</code> inside a <code>.separator-wrapper.full-height</code> that stretches to the flex row.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'horizontal',
    html: horizontalCell('base', '')
  }, {
    label: 'vertical',
    html: \`
                            <div style="display:flex;align-items:center;height:64px;">
                                <span>Left</span>
                                <div class="separator-wrapper full-height padding-right-base padding-left-base">
                                    <div class="separator separator-vertical"></div>
                                </div>
                                <span>Right</span>
                            </div>\`
  }], {
    direction: 'row',
    gap: 48
  }).outerHTML)
}`,...(y=(w=r.parameters)==null?void 0:w.docs)==null?void 0:y.source},description:{story:"Horizontal rule next to the vertical (wrapper + full-height) variant.",...(C=(x=r.parameters)==null?void 0:x.docs)==null?void 0:C.description}}};var $,z,O,T,L;o.parameters={...o.parameters,docs:{...($=o.parameters)==null?void 0:$.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Colors',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Every <code>Color</code> record as a <code>background-*</code> class on the rule; the first cell has no class and shows the SCSS neutral border default.'
      }
    }
  },
  render: () => renderStatic(labeledBoard(['', ...SWATCH_COLORS].map(color => ({
    label: color || 'default',
    html: horizontalCell('s', color)
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(O=(z=o.parameters)==null?void 0:z.docs)==null?void 0:O.source},description:{story:"Every Color swatch on the rule (empty = the SCSS neutral default).",...(L=(T=o.parameters)==null?void 0:T.docs)==null?void 0:L.description}}};var B,k,_,H,P;t.parameters={...t.parameters,docs:{...(B=t.parameters)==null?void 0:B.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Spaces',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Space</code> from None to XXLarge as <code>padding-top-*</code> / <code>padding-bottom-*</code> on the wrapper around a horizontal rule.'
      }
    }
  },
  render: () => renderStatic(labeledBoard(SPACE_OPTIONS.map(space => ({
    label: space,
    html: horizontalCell(space, '')
  })), {
    direction: 'row',
    gap: 24,
    wrap: true
  }).outerHTML)
}`,...(_=(k=t.parameters)==null?void 0:k.docs)==null?void 0:_.source},description:{story:"The Space scale: padding around the rule from none to xxl, side by side to avoid scrolling.",...(P=(H=t.parameters)==null?void 0:H.docs)==null?void 0:P.description}}};const q=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:d,Colors:o,Orientation:r,Playground:s,Spaces:t,__namedExportsOrder:X,default:F},Symbol.toStringTag,{value:"Module"}));export{d as B,o as C,r as O,q as S,t as a};
