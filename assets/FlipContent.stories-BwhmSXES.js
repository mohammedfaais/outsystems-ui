import{c as u}from"./lowcode-DSD-55wB.js";import{u as l,r as p,o as c,a as d}from"./iframe-C-L5kejL.js";import{l as $}from"./showcase-CMObrgjk.js";const B="display:flex;justify-content:center;width:100%;";function C(e){return`<div style="${B}"><div ${e} class="osui-flip-content" style="max-width:280px;width:100%;">
		<div class="osui-flip-content__container">
			<div class="osui-flip-content__container__front">
				<div class="${u("flip-content-demo-face","background-cyan-lightest","text-cyan-darker")}">Front — click to flip</div>
			</div>
			<div class="osui-flip-content__container__back">
				<div class="${u("flip-content-demo-face","background-teal-lighter","text-teal-darker")}">Back side</div>
			</div>
		</div>
	</div></div>`}const R={title:"Patterns/Content/Flip Content",argTypes:{flipSelf:{control:"boolean",name:"FlipOnClick",description:"Flips the content when it is clicked; otherwise flipping happens only through the API. Runtime config: `FlipSelf`."},isFlipped:{control:"boolean",name:"StartsFlipped",description:"Starts with the back face visible. Runtime config: `IsFlipped`."}},args:{flipSelf:!0,isFlipped:!1}};function A(e){const t="display:flex;align-items:center;justify-content:center;min-height:160px;border-radius:8px;";return`
        <div ${c(e)} class="osui-flip-content" style="max-width:280px;">
            <div class="osui-flip-content__container">
                <div class="osui-flip-content__container__front" style="${t}background:var(--color-neutral-2);">Front — click to flip</div>
                <div class="osui-flip-content__container__back" style="${t}background:var(--color-neutral-3);">Back side</div>
            </div>
        </div>`}const o={render:e=>{const t=l("flip");return p(A(t),(n,i)=>d("FlipContentAPI",t,{FlipSelf:e.flipSelf,IsFlipped:e.isFlipped},i))}},s={tags:["docs-example"],name:"Basic usage",parameters:{layout:"padded"},render:()=>{const e=l("flip");return p(C(c(e)),(t,n)=>d("FlipContentAPI",e,{FlipSelf:!0,IsFlipped:!1},n))}},a={tags:["docs-example"],name:"Starts flipped",parameters:{layout:"padded"},render:()=>{const e=l("flip");return p(C(c(e)),(t,n)=>d("FlipContentAPI",e,{FlipSelf:!0,IsFlipped:!0},n))}},r={parameters:{controls:{disable:!0},chromatic:{delay:600}},render:()=>{const e=[{label:"front",isFlipped:!1,id:l("flip")},{label:"flipped (IsFlipped)",isFlipped:!0,id:l("flip")}],t=$(e.map(({label:n,id:i})=>({label:n,html:`<div style="width:280px;">${A(i)}</div>`})),{direction:"row",wrap:!0});return p(t.outerHTML,(n,i)=>{for(const{id:w,isFlipped:M}of e)d("FlipContentAPI",w,{FlipSelf:!1,IsFlipped:M},i)})}},O=["Playground","BasicUsage","StartsFlipped","Faces"];var f,m,F;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: args => {
    const id = uid('flip');
    return renderPattern(flipContentMarkup(id), (_root, register) => createAndInit('FlipContentAPI', id, {
      FlipSelf: args.flipSelf,
      IsFlipped: args.isFlipped
    }, register));
  }
}`,...(F=(m=o.parameters)==null?void 0:m.docs)==null?void 0:F.source}}};var g,_,v;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Basic usage',
  parameters: {
    layout: 'padded'
  },
  render: () => {
    const id = uid('flip');
    return renderPattern(flipContentMarkupDoc(osuiRoot(id)), (_root, register) => createAndInit('FlipContentAPI', id, {
      FlipSelf: true,
      IsFlipped: false
    }, register));
  }
}`,...(v=(_=s.parameters)==null?void 0:_.docs)==null?void 0:v.source}}};var b,S,y;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  tags: ['docs-example'],
  name: 'Starts flipped',
  parameters: {
    layout: 'padded'
  },
  render: () => {
    const id = uid('flip');
    return renderPattern(flipContentMarkupDoc(osuiRoot(id)), (_root, register) => createAndInit('FlipContentAPI', id, {
      FlipSelf: true,
      IsFlipped: true
    }, register));
  }
}`,...(y=(S=a.parameters)==null?void 0:S.docs)==null?void 0:y.source}}};var I,h,k,x,P;r.parameters={...r.parameters,docs:{...(I=r.parameters)==null?void 0:I.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    chromatic: {
      delay: 600
    }
  },
  render: () => {
    const entries = [{
      label: 'front',
      isFlipped: false,
      id: uid('flip')
    }, {
      label: 'flipped (IsFlipped)',
      isFlipped: true,
      id: uid('flip')
    }];
    const board = labeledBoard(entries.map(({
      label,
      id
    }) => ({
      label,
      html: \`<div style="width:280px;">\${flipContentMarkup(id)}</div>\`
    })), {
      direction: 'row',
      wrap: true
    });
    return renderPattern(board.outerHTML, (_root, register) => {
      for (const {
        id,
        isFlipped
      } of entries) {
        createAndInit('FlipContentAPI', id, {
          FlipSelf: false,
          IsFlipped: isFlipped
        }, register);
      }
    });
  }
}`,...(k=(h=r.parameters)==null?void 0:h.docs)==null?void 0:k.source},description:{story:"Front face next to the flipped (`IsFlipped: true`) back face.",...(P=(x=r.parameters)==null?void 0:x.docs)==null?void 0:P.description}}};const E=Object.freeze(Object.defineProperty({__proto__:null,BasicUsage:s,Faces:r,Playground:o,StartsFlipped:a,__namedExportsOrder:O,default:R},Symbol.toStringTag,{value:"Module"}));export{s as B,E as F,a as S};
