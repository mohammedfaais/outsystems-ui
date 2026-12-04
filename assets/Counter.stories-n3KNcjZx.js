import{b as i}from"./iframe-C-L5kejL.js";import{e as V,C as I,c as d}from"./lowcode-DSD-55wB.js";import{l,S as P}from"./showcase-CMObrgjk.js";const z={title:"Patterns/Numbers/Counter",parameters:{docs:{description:{component:"Counter — shipped: `.counter.card.background-{color}` > `.center-align.flex-direction-{row|column}` > value + label + icon.\r\n\nControls mirror the low-code input parameters of the `Counter` block:\r\n  BackgroundColor → `background-{value}` utility class on the root; the Counter picks a text color that suits the fill\r\n  IsVertical      → `flex-direction-column` (True) vs `flex-direction-row` (False) on `.center-align`\r\n  Height          → inline style `height:{n}px` on the root\r\n  ExtendedClass   → extra classes on the root\r\nClass mappings from src/scss/04-patterns/05-numbers/_counter.scss."}}}};function n({backgroundColor:e,isVertical:H,height:L,extendedClass:_}){return`
        <div class="${d("counter","card",e&&`background-${e}`,_)}" style="max-width:240px;height:${L}px;">
            <div class="${d("center-align",H?"flex-direction-column":"flex-direction-row")}" style="gap:12px;">
                <div class="font-size-display">26</div>
                <div>Completed requests</div>
                <div><i class="icon ph ph-check" style="font-size: 3em;"></i></div>
            </div>
        </div>`}const t={backgroundColor:"primary",isVertical:!1,height:150,extendedClass:""},a={args:{...t},argTypes:{backgroundColor:{name:"BackgroundColor",control:"select",options:I,description:"Background color of the Block. Maps to `background-{value}` utility class on the root."},isVertical:{name:"IsVertical",control:"boolean",description:"When True, content is displayed vertically (column). Maps to `flex-direction-column` on `.center-align`; False maps to `flex-direction-row`."},height:{name:"Height",control:{type:"number",min:50,step:10},description:"Height of the block in pixels. Applied as inline style `height:{n}px`."},extendedClass:V},render:e=>i(n(e))},s={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"A Primary tile, 150px tall, with the value, its label and an icon laid out in a row inside the Content placeholder."}}},render:()=>i(n({...t}))},r={tags:["docs-example"],name:"Orientation",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>IsVertical</code> False spreads the content in a row (<code>flex-direction-row</code>, space-between); True stacks it in a centred column."}}},render:()=>i(l([{label:"horizontal",html:n({...t})},{label:"vertical",html:n({...t,isVertical:!0})}],{direction:"row"}).outerHTML)},c={tags:["docs-example"],name:"Background colors",parameters:{layout:"padded",docs:{description:{story:"<code>BackgroundColor</code> picks the <code>background-*</code> utility on the root; the Counter picks a text color that suits the fill (<code>--osui-counter-color</code>)."}}},render:()=>i(l(["primary","green","orange"].map(e=>({label:e,html:n({...t,backgroundColor:e})})),{direction:"row",wrap:!0}).outerHTML)},o={parameters:{controls:{disable:!0}},render:()=>i(l(P.map(e=>({label:e,html:n({...t,backgroundColor:e})})),{direction:"row",wrap:!0}).outerHTML)},F=["Playground","BasicUsage","Orientation","BackgroundColors","Colors"];var u,p,m;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...baseArgs
  },
  argTypes: {
    backgroundColor: {
      name: 'BackgroundColor',
      control: 'select',
      options: COLOR_OPTIONS,
      description: 'Background color of the Block. Maps to \`background-{value}\` utility class on the root.'
    },
    isVertical: {
      name: 'IsVertical',
      control: 'boolean',
      description: 'When True, content is displayed vertically (column). Maps to \`flex-direction-column\` on \`.center-align\`; False maps to \`flex-direction-row\`.'
    },
    height: {
      name: 'Height',
      control: {
        type: 'number',
        min: 50,
        step: 10
      },
      description: 'Height of the block in pixels. Applied as inline style \`height:{n}px\`.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(counterMarkup(args))
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var g,h,b;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'A Primary tile, 150px tall, with the value, its label and an icon laid out in a row inside the Content placeholder.'
      }
    }
  },
  render: () => renderStatic(counterMarkup({
    ...baseArgs
  }))
}`,...(b=(h=s.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var y,k,C,x,f;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Orientation',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>IsVertical</code> False spreads the content in a row (<code>flex-direction-row</code>, space-between); True stacks it in a centred column.'
      }
    }
  },
  render: () => renderStatic(labeledBoard([{
    label: 'horizontal',
    html: counterMarkup({
      ...baseArgs
    })
  }, {
    label: 'vertical',
    html: counterMarkup({
      ...baseArgs,
      isVertical: true
    })
  }], {
    direction: 'row'
  }).outerHTML)
}`,...(C=(k=r.parameters)==null?void 0:k.docs)==null?void 0:C.source},description:{story:"Horizontal (row) next to vertical (column) content layout.",...(f=(x=r.parameters)==null?void 0:x.docs)==null?void 0:f.description}}};var w,v,B;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Background colors',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>BackgroundColor</code> picks the <code>background-*</code> utility on the root; the Counter picks a text color that suits the fill (<code>--osui-counter-color</code>).'
      }
    }
  },
  render: () => renderStatic(labeledBoard(['primary', 'green', 'orange'].map(color => ({
    label: color,
    html: counterMarkup({
      ...baseArgs,
      backgroundColor: color
    })
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(B=(v=c.parameters)==null?void 0:v.docs)==null?void 0:B.source}}};var S,O,T,M,A;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => renderStatic(labeledBoard(SWATCH_COLORS.map(color => ({
    label: color,
    html: counterMarkup({
      ...baseArgs,
      backgroundColor: color
    })
  })), {
    direction: 'row',
    wrap: true
  }).outerHTML)
}`,...(T=(O=o.parameters)==null?void 0:O.docs)==null?void 0:T.source},description:{story:"Every BackgroundColor swatch (solid; the Counter has no IsLight parameter).",...(A=(M=o.parameters)==null?void 0:M.docs)==null?void 0:A.description}}};const E=Object.freeze(Object.defineProperty({__proto__:null,BackgroundColors:c,BasicUsage:s,Colors:o,Orientation:r,Playground:a,__namedExportsOrder:F,default:z},Symbol.toStringTag,{value:"Module"}));export{s as B,E as C,r as O,c as a};
