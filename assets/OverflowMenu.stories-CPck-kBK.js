import{u,r as h,o as C,a as m,P as z}from"./iframe-C-L5kejL.js";import{l as L}from"./showcase-CMObrgjk.js";const N=[["Item 1","ph-eye"],["Item 2","ph-file-text"],["Item 3","ph-pencil-simple"],["Item 4","ph-user"]],U=[["View details","ph-eye"],["Duplicate","ph-copy"],["Rename","ph-pencil-simple"],["Delete","ph-trash"]];function g(e,o){return`
                    <a role="menuitem" href="#${e.toLowerCase().replace(/\s+/g,"-")}">
                        <i class="icon ph ${o}" aria-hidden="true" style="width: 16px;"></i><span class="margin-left-s">${e}</span>
                    </a>`}const H={title:"Patterns/Navigation/Overflow Menu",argTypes:{position:{control:"select",options:["auto","bottom","bottom-start","bottom-end","top"],name:"BalloonPosition",description:"Preferred placement of the menu relative to its trigger; auto picks the best fit."},shape:{control:{type:"inline-radio",labels:{soft:"SoftRounded",rounded:"Rounded",none:"Sharp"}},options:["soft","rounded","none"],name:"BalloonShape",description:"Corner shape of the menu: SoftRounded (default), Rounded or Sharp."},icon:{name:"Trigger (Icon)",control:"text",description:"Phosphor icon class for the Icon widget in the Trigger placeholder."}},args:{position:"bottom-start",shape:"soft",icon:"ph-dots-three-vertical"}};function f(e,o,t=N,l="Title"){const p=t.map(([n,r],a)=>a===t.length-1?`
                    <div class="padding-top-base padding-bottom-base">
                        <div class="separator separator-horizontal background-neutral-4"></div>
                    </div>${g(n,r)}`:g(n,r)).join("");return`
        <div ${C(e)} class="osui-overflow-menu">
            <button class="osui-overflow-menu__trigger btn" type="button" aria-label="More actions"><i class="icon ph ${o}"></i></button>
            <div class="osui-overflow-menu__balloon osui-balloon" id="${e}-balloon">
                <nav class="display-flex flex-direction-column">
                    <span class="text-uppercase text-neutral-7 font-semi-bold padding-x-base padding-top-base font-size-xs margin-bottom-s" aria-hidden="true">
                        ${l}
                    </span>${p}
                </nav>
            </div>
        </div>`}const c={render:e=>{const o=u("overflow-menu");return h(f(o,e.icon),(t,l)=>m("OverflowMenuAPI",o,{Position:e.position,Shape:e.shape},l))}},s={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded",docs:{description:{story:"Default <code>BalloonPosition</code> (Auto) and <code>BalloonShape</code> (SoftRounded) — click the trigger, or press ArrowDown on it, to open the menu."}}},render:()=>{const e=u("overflow-menu");return h(`<div style="min-height:240px;">${f(e,"ph-dots-three-vertical",U,"Actions")}</div>`,(o,t)=>m("OverflowMenuAPI",e,{Position:"auto",Shape:"soft"},t))}};function E(e,o){const t=e.map(n=>({...n,id:u("overflow-menu")})),l=L(t.map(({label:n,id:r,cellStyle:a})=>({label:n,html:`<div style="${a??"width:260px;height:300px;display:flex;align-items:flex-start;justify-content:flex-start;"}">${f(r,"ph-dots-three-vertical")}</div>`})),o??{direction:"row",wrap:!0}),p=(n,r)=>{for(const{id:a,configs:j}of t)m("OverflowMenuAPI",a,j,r),z().OverflowMenuAPI.Open(a)};return h(l.outerHTML,p)}const i={tags:["docs-example"],name:"Balloon shape",parameters:{layout:"padded",controls:{disable:!0},chromatic:{delay:300},docs:{description:{story:"The three <code>BalloonShape</code> values — SoftRounded (<code>soft</code>), Rounded (<code>rounded</code>) and Sharp (<code>none</code>) — each pinned open via <code>OverflowMenuAPI.Open</code>."}}},render:()=>E(["soft","rounded","none"].map(e=>({label:e,configs:{Position:"bottom-start",Shape:e}})))},d={tags:["docs-example"],name:"Balloon position",parameters:{layout:"padded",controls:{disable:!0},chromatic:{delay:300},docs:{description:{story:"Every <code>BalloonPosition</code> the control exposes, pinned open — <code>auto</code> picks the side with the most room; the others anchor the balloon as named."}}},render:()=>{const e=o=>`width:330px;height:250px;display:flex;align-items:${o};justify-content:center;`;return E(["auto","bottom","bottom-start","bottom-end","top"].map(o=>({label:o,configs:{Position:o,Shape:"soft"},cellStyle:e(o==="top"?"flex-end":"flex-start")})),{direction:"row",gap:24,wrap:!0})}},V=["Playground","BasicUsage","Shapes","Positions"];var v,b,w;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: args => {
    const id = uid('overflow-menu');
    return renderPattern(overflowMenuMarkup(id, args.icon), (_root, register) => createAndInit('OverflowMenuAPI', id, {
      Position: args.position,
      Shape: args.shape
    }, register));
  }
}`,...(w=(b=c.parameters)==null?void 0:b.docs)==null?void 0:w.source}}};var y,S,x,P,B;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Default <code>BalloonPosition</code> (Auto) and <code>BalloonShape</code> (SoftRounded) — click the trigger, or press ArrowDown on it, to open the menu.'
      }
    }
  },
  render: () => {
    const id = uid('overflow-menu');
    return renderPattern(\`<div style="min-height:240px;">\${overflowMenuMarkup(id, 'ph-dots-three-vertical', DOC_ITEMS, 'Actions')}</div>\`, (_root, register) => createAndInit('OverflowMenuAPI', id, {
      Position: 'auto',
      Shape: 'soft'
    }, register));
  }
}`,...(x=(S=s.parameters)==null?void 0:S.docs)==null?void 0:x.source},description:{story:"Block defaults: BalloonPosition left as NullIdentifier() resolves to `auto` in the runtime,\r\nBalloonShape SoftRounded → `soft`. The wrapper only reserves room below the trigger.",...(B=(P=s.parameters)==null?void 0:P.docs)==null?void 0:B.description}}};var M,I,O,A,_;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Balloon shape',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    },
    docs: {
      description: {
        story: 'The three <code>BalloonShape</code> values — SoftRounded (<code>soft</code>), Rounded (<code>rounded</code>) and Sharp (<code>none</code>) — each pinned open via <code>OverflowMenuAPI.Open</code>.'
      }
    }
  },
  render: () => openMenusBoard(['soft', 'rounded', 'none'].map(shape => ({
    label: shape,
    configs: {
      Position: 'bottom-start',
      Shape: shape
    }
  })))
}`,...(O=(I=i.parameters)==null?void 0:I.docs)==null?void 0:O.source},description:{story:"The three Shape values (SoftRounded / Rounded / Sharp) with the balloon open.",...(_=(A=i.parameters)==null?void 0:A.docs)==null?void 0:_.description}}};var R,$,T,k,D;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Balloon position',
  parameters: {
    layout: 'padded',
    controls: {
      disable: true
    },
    chromatic: {
      delay: 300
    },
    docs: {
      description: {
        story: 'Every <code>BalloonPosition</code> the control exposes, pinned open — <code>auto</code> picks the side with the most room; the others anchor the balloon as named.'
      }
    }
  },
  render: () => {
    const cell = (align: 'flex-start' | 'flex-end') => \`width:330px;height:250px;display:flex;align-items:\${align};justify-content:center;\`;
    return openMenusBoard(['auto', 'bottom', 'bottom-start', 'bottom-end', 'top'].map(position => ({
      label: position,
      configs: {
        Position: position,
        Shape: 'soft'
      },
      cellStyle: cell(position === 'top' ? 'flex-end' : 'flex-start')
    })), {
      direction: 'row',
      gap: 24,
      wrap: true
    });
  }
}`,...(T=($=d.parameters)==null?void 0:$.docs)==null?void 0:T.source},description:{story:`Every Position value with the balloon open. Cells are sized for the balloon\r
(~170x200) so neighbours never bleed into each other: wide enough for the\r
bottom-end leftward shift, tall enough for the full balloon below (or above —\r
the \`top\` cell bottom-aligns its trigger so the balloon opens upward in place).`,...(D=(k=d.parameters)==null?void 0:k.docs)==null?void 0:D.description}}};const G=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:s,Playground:c,Positions:d,Shapes:i,__namedExportsOrder:V,default:H},Symbol.toStringTag,{value:"Module"}));export{s as B,G as O,d as P,i as S};
