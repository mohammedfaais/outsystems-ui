import{u as l,r as d,o as O,a as c}from"./iframe-C-L5kejL.js";const D=`
    <div class="icon-states">
        <div class="rating-item-filled"><i class="icon ph-fill ph-star"></i></div>
        <div class="rating-item-half"><i class="icon ph ph-star-half"></i></div>
        <div class="rating-item-empty"><i class="icon ph ph-star"></i></div>
    </div>`,$={title:"Patterns/Numbers/Rating",argTypes:{ratingValue:{control:{type:"number",min:0,max:5,step:.5},name:"RatingValue",description:"Current rating; a fractional part from 0.3 to 0.7 renders a half-filled item."},ratingScale:{control:{type:"number",min:1,max:10},name:"RatingScale",description:"Number of rating items."},isEdit:{control:"boolean",name:"IsEdit",description:"Lets the user change the rating; when False it is read-only."}},args:{ratingValue:3,ratingScale:5,isEdit:!0}};function p(e,t=""){const a=t?` data-pseudo="${t}"`:"";return`
        <div ${O(e)} class="rating"${a}>
            ${D}
            <fieldset></fieldset>
        </div>`}const m={render:e=>{const t=l("rating");return d(p(t),(a,i)=>c("RatingAPI",t,{RatingValue:e.ratingValue,RatingScale:e.ratingScale,IsEdit:e.isEdit,Size:""},i))}},g={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Read-only (<code>IsEdit</code> False) with <code>RatingValue</code> 3.5 on the default <code>RatingScale</code> of 5 — the fractional part renders the fourth star half-filled."}}},render:()=>{const e=l("rating");return d(p(e),(t,a)=>c("RatingAPI",e,{RatingValue:3.5,RatingScale:5,IsEdit:!1,Size:""},a))}},f={tags:["docs-example"],name:"Editable",parameters:{layout:"padded",docs:{description:{story:"<code>IsEdit</code> True — hover previews the score, a click or keyboard selection updates <code>RatingValue</code> and fires <code>OnSelect</code> with the new value."}}},render:()=>{const e=l("rating");return d(p(e),(t,a)=>c("RatingAPI",e,{RatingValue:4,RatingScale:5,IsEdit:!0,Size:""},a))}},s={tags:["docs-example"],name:"Sizes",parameters:{layout:"padded",controls:{disable:!0},docs:{description:{story:"<code>Size</code> Small (12px), empty (default, 16px) and Medium (24px) — the modifier becomes <code>.rating-small</code> / <code>.rating-medium</code> on the root."}}},render:()=>{const t=[{label:"Small",size:"small"},{label:"Default",size:""},{label:"Medium",size:"medium"}].map(i=>({...i,id:l("rating")})),a=document.createElement("div");a.style.cssText="align-items:flex-start;display:flex;flex-wrap:wrap;gap:32px 64px;";for(const i of t){const n=document.createElement("div"),r=document.createElement("div");r.textContent=i.label,r.style.cssText="color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;",n.append(r),n.insertAdjacentHTML("beforeend",p(i.id)),a.append(n)}return d(a.outerHTML,(i,n)=>{for(const r of t)c("RatingAPI",r.id,{RatingValue:3,RatingScale:5,IsEdit:!1,Size:r.size},n)})}},h={tags:["docs-example"],name:"Scale",parameters:{layout:"padded",docs:{description:{story:"<code>RatingScale</code> 10 with <code>RatingValue</code> 7 — one item per point, up to 100; a scale of 1 is always read-only."}}},render:()=>{const e=l("rating");return d(p(e),(t,a)=>c("RatingAPI",e,{RatingValue:7,RatingScale:10,IsEdit:!1,Size:""},a))}},o={parameters:{controls:{disable:!0},pseudo:{hover:['[data-pseudo="rating-hover"]','[data-pseudo="rating-hover"] input[value="4"]']}},render:()=>{const e=[{label:"Default",pseudo:""},{label:"Hovered",pseudo:"rating-hover"}],t=document.createElement("div");t.style.cssText="align-items:flex-start;display:flex;flex-wrap:wrap;gap:32px 64px;";const a=document.createElement("style");a.textContent=`
            [data-pseudo="rating-hover"].rating input + .rating-item .rating-item-filled {
                opacity: 1;
            }
            [data-pseudo="rating-hover"].rating input[value="4"] ~ .rating-item .rating-item-filled,
            [data-pseudo="rating-hover"].rating input[value="4"] ~ .rating-item .rating-item-half {
                opacity: 0;
            }
            [data-pseudo="rating-hover"].rating input[value="4"] ~ .rating-item .rating-item-empty {
                opacity: 1;
            }
            [data-pseudo="rating-hover"].rating input[value="4"] + .rating-item .rating-item-filled {
                opacity: 1;
            }`,t.append(a);const i=e.map(n=>({...n,id:l("rating")}));for(const n of i){const r=document.createElement("div"),u=document.createElement("div");u.textContent=n.label,u.style.cssText="color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;",r.append(u),r.insertAdjacentHTML("beforeend",p(n.id,n.pseudo)),t.append(r)}return d(t.outerHTML,(n,r)=>{for(const u of i)c("RatingAPI",u.id,{RatingValue:3,RatingScale:5,IsEdit:!0,Size:""},r)})}},F=["Playground","BasicUsage","Editable","Sizes","Scale","States"];var v,y,b;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: args => {
    const id = uid('rating');
    return renderPattern(ratingMarkup(id), (_root, register) => createAndInit('RatingAPI', id, {
      RatingValue: args.ratingValue,
      RatingScale: args.ratingScale,
      IsEdit: args.isEdit,
      Size: ''
    }, register));
  }
}`,...(b=(y=m.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};var S,x,R;g.parameters={...g.parameters,docs:{...(S=g.parameters)==null?void 0:S.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Read-only (<code>IsEdit</code> False) with <code>RatingValue</code> 3.5 on the default <code>RatingScale</code> of 5 — the fractional part renders the fourth star half-filled.'
      }
    }
  },
  render: () => {
    const id = uid('rating');
    return renderPattern(ratingMarkup(id), (_root, register) => createAndInit('RatingAPI', id, {
      RatingValue: 3.5,
      RatingScale: 5,
      IsEdit: false,
      Size: ''
    }, register));
  }
}`,...(R=(x=g.parameters)==null?void 0:x.docs)==null?void 0:R.source}}};var E,z,I;f.parameters={...f.parameters,docs:{...(E=f.parameters)==null?void 0:E.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Editable',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>IsEdit</code> True — hover previews the score, a click or keyboard selection updates <code>RatingValue</code> and fires <code>OnSelect</code> with the new value.'
      }
    }
  },
  render: () => {
    const id = uid('rating');
    return renderPattern(ratingMarkup(id), (_root, register) => createAndInit('RatingAPI', id, {
      RatingValue: 4,
      RatingScale: 5,
      IsEdit: true,
      Size: ''
    }, register));
  }
}`,...(I=(z=f.parameters)==null?void 0:z.docs)==null?void 0:I.source}}};var A,w,P,T,V;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Sizes',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: '<code>Size</code> Small (12px), empty (default, 16px) and Medium (24px) — the modifier becomes <code>.rating-small</code> / <code>.rating-medium</code> on the root.'
      }
    }
  },
  render: () => {
    const sizes = [{
      label: 'Small',
      size: 'small'
    }, {
      label: 'Default',
      size: ''
    }, {
      label: 'Medium',
      size: 'medium'
    }] as const;
    const cells = sizes.map(size => ({
      ...size,
      id: uid('rating')
    }));
    const board = document.createElement('div');
    board.style.cssText = 'align-items:flex-start;display:flex;flex-wrap:wrap;gap:32px 64px;';
    for (const cell of cells) {
      const item = document.createElement('div');
      const label = document.createElement('div');
      label.textContent = cell.label;
      label.style.cssText = 'color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;';
      item.append(label);
      item.insertAdjacentHTML('beforeend', ratingMarkup(cell.id));
      board.append(item);
    }
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of cells) {
        createAndInit('RatingAPI', cell.id, {
          RatingValue: 3,
          RatingScale: 5,
          IsEdit: false,
          Size: cell.size
        }, register);
      }
    });
  }
}`,...(P=(w=s.parameters)==null?void 0:w.docs)==null?void 0:P.source},description:{story:"Default (no size class, 16px), Small (`.rating-small`, 12px) and Medium\r\n(`.rating-medium`, 24px) at the same value, so the size difference is the only\r\nthing that changes. An empty Size leaves the default; otherwise the class is\r\n`rating-` plus `small` or `medium`.",...(V=(T=s.parameters)==null?void 0:T.docs)==null?void 0:V.description}}};var M,_,k;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Scale',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: '<code>RatingScale</code> 10 with <code>RatingValue</code> 7 — one item per point, up to 100; a scale of 1 is always read-only.'
      }
    }
  },
  render: () => {
    const id = uid('rating');
    return renderPattern(ratingMarkup(id), (_root, register) => createAndInit('RatingAPI', id, {
      RatingValue: 7,
      RatingScale: 10,
      IsEdit: false,
      Size: ''
    }, register));
  }
}`,...(k=(_=h.parameters)==null?void 0:_.docs)==null?void 0:k.source}}};var H,L,C,j,B;o.parameters={...o.parameters,docs:{...(H=o.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    pseudo: {
      hover: ['[data-pseudo="rating-hover"]', '[data-pseudo="rating-hover"] input[value="4"]']
    }
  },
  render: () => {
    const cells = [{
      label: 'Default',
      pseudo: ''
    }, {
      label: 'Hovered',
      pseudo: 'rating-hover'
    }] as const;
    const board = document.createElement('div');
    board.style.cssText = 'align-items:flex-start;display:flex;flex-wrap:wrap;gap:32px 64px;';
    const style = document.createElement('style');
    style.textContent = \`
            [data-pseudo="rating-hover"].rating input + .rating-item .rating-item-filled {
                opacity: 1;
            }
            [data-pseudo="rating-hover"].rating input[value="4"] ~ .rating-item .rating-item-filled,
            [data-pseudo="rating-hover"].rating input[value="4"] ~ .rating-item .rating-item-half {
                opacity: 0;
            }
            [data-pseudo="rating-hover"].rating input[value="4"] ~ .rating-item .rating-item-empty {
                opacity: 1;
            }
            [data-pseudo="rating-hover"].rating input[value="4"] + .rating-item .rating-item-filled {
                opacity: 1;
            }\`;
    board.append(style);
    const instances = cells.map(cell => ({
      ...cell,
      id: uid('rating')
    }));
    for (const cell of instances) {
      const item = document.createElement('div');
      const label = document.createElement('div');
      label.textContent = cell.label;
      label.style.cssText = 'color:var(--color-text-subtle);font-family:monospace;font-size:0.8125rem;margin-bottom:8px;';
      item.append(label);
      item.insertAdjacentHTML('beforeend', ratingMarkup(cell.id, cell.pseudo));
      board.append(item);
    }
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const cell of instances) {
        createAndInit('RatingAPI', cell.id, {
          RatingValue: 3,
          RatingScale: 5,
          IsEdit: true,
          Size: ''
        }, register);
      }
    });
  }
}`,...(C=(L=o.parameters)==null?void 0:L.docs)==null?void 0:C.source},description:{story:'Resting value, then the same rating with the fourth star hovered.\r\n\nHover is a preview: `.rating:hover` fills every star, then `input:hover` empties\r\nthe stars after the pointer. The gallery forces that on star 4 (value="4") with\r\nthe same opacity rules as `_rating.scss`, because a static canvas can\'t hold a\r\npointer. Both cells are editable so the hover styles are the interactive ones.',...(B=(j=o.parameters)==null?void 0:j.docs)==null?void 0:B.description}}};const U=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:g,Editable:f,Playground:m,Scale:h,Sizes:s,States:o,__namedExportsOrder:F,default:$},Symbol.toStringTag,{value:"Module"}));export{g as B,f as E,U as R,s as S,h as a};
