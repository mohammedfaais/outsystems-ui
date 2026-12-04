import{i as y,a as C}from"./card-markup-DhRHxmv-.js";import{b as n}from"./iframe-C-L5kejL.js";import{e as b,C as v,c as d}from"./lowcode-DSD-55wB.js";const x={title:"Patterns/Content/Card Background",parameters:{docs:{description:{component:"Card Background — hero tile with an image layer and a colour overlay. Controls mirror\r\nthe low-code input parameters of the `CardBackground` block (Color, MinHeight,\r\nExtendedClass); class mappings from src/scss/04-patterns/02-content/_card-background.scss."}}}},e={args:{color:"primary",minHeight:200,extendedClass:""},argTypes:{color:{name:"Color",control:"select",options:v,description:"Background color of the Block."},minHeight:{name:"MinHeight",control:{type:"number",min:0,step:10},description:"Minimum height of the Card, in pixels."},extendedClass:b},render:({color:o,minHeight:h,extendedClass:k})=>n(`
            <div class="${d("card-background",k)}" style="max-width:320px;min-height:${h}px;">
                <div class="card-background-content"><div style="text-align:center;"><span class="heading2 text-neutral-0">Take control with a plan made for you</span></div></div>
                <div class="card-background-image"><div style="width:100%;height:100%;background:linear-gradient(135deg,#3b5bdb,#1098ad);"></div></div>
                <div class="${d("card-background-color",o&&`background-${o}`)}"></div>
            </div>`)},a={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Card Background with composed content, a palette colour on the image layer, and a primary overlay."}}},render:()=>n(C())},r={tags:["docs-example"],name:"Background image",parameters:{layout:"padded",docs:{description:{story:"Card Background with a full-bleed concert photo and red colour overlay."}}},render:()=>n(y())},B=["Playground","BasicUsage","BackgroundImage"];var t,s,c;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    color: 'primary',
    minHeight: 200,
    extendedClass: ''
  },
  argTypes: {
    color: {
      name: 'Color',
      control: 'select',
      options: COLOR_OPTIONS,
      description: 'Background color of the Block.'
    },
    minHeight: {
      name: 'MinHeight',
      control: {
        type: 'number',
        min: 0,
        step: 10
      },
      description: 'Minimum height of the Card, in pixels.'
    },
    extendedClass: extendedClassArgType
  },
  render: ({
    color,
    minHeight,
    extendedClass
  }) => renderStatic(\`
            <div class="\${cls('card-background', extendedClass)}" style="max-width:320px;min-height:\${minHeight}px;">
                <div class="card-background-content"><div style="text-align:center;"><span class="heading2 text-neutral-0">Take control with a plan made for you</span></div></div>
                <div class="card-background-image"><div style="width:100%;height:100%;background:linear-gradient(135deg,#3b5bdb,#1098ad);"></div></div>
                <div class="\${cls('card-background-color', color && \`background-\${color}\`)}"></div>
            </div>\`)
}`,...(c=(s=e.parameters)==null?void 0:s.docs)==null?void 0:c.source}}};var i,l,g;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Card Background with composed content, a palette colour on the image layer, and a primary overlay.'
      }
    }
  },
  render: () => renderStatic(basicBackgroundCardMarkup())
}`,...(g=(l=a.parameters)==null?void 0:l.docs)==null?void 0:g.source}}};var p,m,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Background image',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Card Background with a full-bleed concert photo and red colour overlay.'
      }
    }
  },
  render: () => renderStatic(imageBackgroundCardMarkup())
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,BackgroundImage:r,BasicUsage:a,Playground:e,__namedExportsOrder:B,default:x},Symbol.toStringTag,{value:"Module"}));export{a as B,O as C,r as a};
