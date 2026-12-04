import{p as M,e as H,f as _}from"./card-markup-DhRHxmv-.js";import{b as s}from"./iframe-C-L5kejL.js";import{e as A,u as z,c as g}from"./lowcode-DSD-55wB.js";import{l as L}from"./showcase-CMObrgjk.js";const O={title:"Patterns/Content/Card Sectioned",parameters:{docs:{description:{component:`Card Sectioned — image, title, content and footer slots. Controls mirror the\r
low-code input parameters of the \`CardSectioned\` block (UsePadding, IsVertical,\r
ImagePadding, ExtendedClass); class mappings from\r
src/scss/04-patterns/02-content/_card-sectioned.scss.\r

Layout notes (confirmed against Figma + the live TaskSample_DEV_ROU12874/Cards sample,\r
and against ticket-owner decisions for this ticket's scope):\r
 • Vertical → image always renders last, after title/content/card-bottom; enforced by\r
   \`.flex-direction-column .card-image { order: 1; }\` in _card-sectioned.scss, so the\r
   DOM order here doesn't need to change.\r
 • Horizontal → image always renders first (Figma's "Last"/image-on-the-right variation\r
   is explicitly out of scope for this ticket — not exposed as a story control).\r
 • card-bottom is a real footer slot (confirmed, not superseded) — its content here is\r
   a text-link CTA ("Simulate Loan"), matching what's actually shown, not a button.\r
 • UsePadding=False removes all padding, including the image's, regardless of\r
   ImagePadding's own value — enforced by \`.card-sectioned.padding-none\` in the SCSS.`}}}},B="/outsystems-ui/assets/placeholder-card.svg";function k({usePadding:a,isVertical:i,imagePadding:o,extendedClass:l}){const c=`max-width:${i?320:480}px;`;return`
        <div class="${g("card","card-sectioned",i?"flex-direction-column":"flex-direction-row",!a&&"padding-none",l)}" style="${c}">
            <div class="${g("card-image",!o&&"padding-none")}"><img src="${B}" alt="Personal plan" /></div>
            <div class="card-sectioned-top flex-direction-column">
                <div class="card-title">Hire our personal plan</div>
                <div class="card-content">Take control with a plan made for you — manage everything in one place.</div>
                <div class="card-bottom"><a href="#">Simulate Loan</a></div>
            </div>
        </div>`}const n={args:{usePadding:!0,isVertical:!0,imagePadding:!0,extendedClass:""},argTypes:{usePadding:z,isVertical:{name:"IsVertical",control:"boolean",description:"Set the orientation."},imagePadding:{name:"ImagePadding",control:"boolean",description:"When true, image has 24px of padding. Has no effect while UsePadding is false."},extendedClass:A},render:a=>s(k(a))},r={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Property listing with UsePadding True and ImagePadding False — content uses the pattern padding, image stays full-bleed."}}},render:()=>s(M({usePadding:!0,isVertical:!0,imagePadding:!1}))},d={tags:["docs-example"],name:"With padding",parameters:{layout:"padded",docs:{description:{story:"Profile card with UsePadding and ImagePadding True — inset photo, name, bio, stats, and an OS UI Secondary button."}}},render:()=>s(_())},t={tags:["docs-example"],name:"Horizontal",parameters:{layout:"padded",docs:{description:{story:"Horizontal Card Sectioned with UsePadding True and ImagePadding False — full-bleed image beside title, separator, and author row."}}},render:()=>s(H())},e={parameters:{controls:{disable:!0}},render:()=>{const a={usePadding:!0,isVertical:!0,imagePadding:!0,extendedClass:""},o=L([{label:"default (vertical)",overrides:{}},{label:"IsVertical: false",overrides:{isVertical:!1}},{label:"UsePadding: false",overrides:{usePadding:!1}},{label:"ImagePadding: false",overrides:{imagePadding:!1}}].map(({label:l,overrides:c})=>({label:l,html:k({...a,...c})})),{direction:"row",gap:24,wrap:!0});return s(o.outerHTML)}},F=["Playground","BasicUsage","WithPadding","Horizontal","Variants"];var p,u,m;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    usePadding: true,
    isVertical: true,
    imagePadding: true,
    extendedClass: ''
  },
  argTypes: {
    usePadding: usePaddingArgType,
    isVertical: {
      name: 'IsVertical',
      control: 'boolean',
      description: 'Set the orientation.'
    },
    imagePadding: {
      name: 'ImagePadding',
      control: 'boolean',
      description: 'When true, image has 24px of padding. Has no effect while UsePadding is false.'
    },
    extendedClass: extendedClassArgType
  },
  render: args => renderStatic(sectionedCardMarkup(args))
}`,...(m=(u=n.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var f,P,h;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Property listing with UsePadding True and ImagePadding False — content uses the pattern padding, image stays full-bleed.'
      }
    }
  },
  render: () => renderStatic(propertySectionedCardMarkup({
    usePadding: true,
    isVertical: true,
    imagePadding: false
  }))
}`,...(h=(P=r.parameters)==null?void 0:P.docs)==null?void 0:h.source}}};var b,y,S;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'With padding',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Profile card with UsePadding and ImagePadding True — inset photo, name, bio, stats, and an OS UI Secondary button.'
      }
    }
  },
  render: () => renderStatic(profileSectionedCardMarkup())
}`,...(S=(y=d.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var v,C,x;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Horizontal',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Horizontal Card Sectioned with UsePadding True and ImagePadding False — full-bleed image beside title, separator, and author row.'
      }
    }
  },
  render: () => renderStatic(articleSectionedCardMarkup())
}`,...(x=(C=t.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var w,I,V,T,U;e.parameters={...e.parameters,docs:{...(w=e.parameters)==null?void 0:w.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const defaults: SectionedArgs = {
      usePadding: true,
      isVertical: true,
      imagePadding: true,
      extendedClass: ''
    };
    const variants: Array<{
      label: string;
      overrides: Partial<SectionedArgs>;
    }> = [{
      label: 'default (vertical)',
      overrides: {}
    }, {
      label: 'IsVertical: false',
      overrides: {
        isVertical: false
      }
    }, {
      label: 'UsePadding: false',
      overrides: {
        usePadding: false
      }
    }, {
      label: 'ImagePadding: false',
      overrides: {
        imagePadding: false
      }
    }];
    const board = labeledBoard(variants.map(({
      label,
      overrides
    }) => ({
      label,
      html: sectionedCardMarkup({
        ...defaults,
        ...overrides
      })
    })), {
      direction: 'row',
      gap: 24,
      wrap: true
    });
    return renderStatic(board.outerHTML);
  }
}`,...(V=(I=e.parameters)==null?void 0:I.docs)==null?void 0:V.source},description:{story:"One card per low-code control, each flipped from the defaults: the baseline\r\n(vertical, padded, padded image), `IsVertical: false`, `UsePadding: false`\r\n(removes ALL padding, including the image's), and `ImagePadding: false`.\r\nExtendedClass has no visual of its own.",...(U=(T=e.parameters)==null?void 0:T.docs)==null?void 0:U.description}}};const j=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:r,Horizontal:t,Playground:n,Variants:e,WithPadding:d,__namedExportsOrder:F,default:O},Symbol.toStringTag,{value:"Module"}));export{r as B,j as C,t as H,d as W};
